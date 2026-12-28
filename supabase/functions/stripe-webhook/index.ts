// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";
import Stripe from "stripe";

// Best first, because a customer can also have old canceled subscriptions.
const statusPriority = ["active", "trialing", "past_due", "unpaid", "paused", "incomplete", "canceled", "incomplete_expired"];
// past_due stays premium while Stripe retries the payment.
const premiumStatuses = ["active", "trialing", "past_due"];

const cryptoProvider = Stripe.createSubtleCryptoProvider();

export default {
  // Stripe has no Supabase login, so its signature is the authentication.
  fetch: withSupabase({ auth: "none" }, async (req, ctx) => {
    const secretKey = Deno.env.get("STRIPE_SECRET_KEY");
    const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SIGNING_SECRET");
    // The same prices create-checkout-session sells. If one is missing, stop: nobody's plan may change by mistake.
    const monthlyPriceId = Deno.env.get("STRIPE_PRICE_MONTHLY");
    const yearlyPriceId = Deno.env.get("STRIPE_PRICE_YEARLY");
    const premiumPriceId = Deno.env.get("STRIPE_PRICE_PRO_YEARLY");
    if (!secretKey || !webhookSecret || !monthlyPriceId || !yearlyPriceId || !premiumPriceId) {
      console.log("stripe-webhook: stopped, missing configuration");
      return Response.json({ error: "Missing configuration" }, { status: 500 });
    }

    const planPrices: PlanPrices = { plus: [monthlyPriceId, yearlyPriceId], premium: [premiumPriceId] };

    const stripe = new Stripe(secretKey);
    let event: Stripe.Event;
    try {
      const signature = req.headers.get("stripe-signature") ?? "";
      event = await stripe.webhooks.constructEventAsync(await req.text(), signature, webhookSecret, undefined, cryptoProvider);
    } catch {
      console.log("stripe-webhook: stopped, invalid signature");
      return Response.json({ error: "Invalid signature" }, { status: 400 });
    }

    const profiles = () => ctx.supabaseAdmin.from("profiles");

    try {
      if (event.type === "customer.deleted") {
        const { error } = await profiles()
          .update({ stripe_customer_id: null, subscription_status: "canceled", membership_tier: "free" })
          .eq("stripe_customer_id", event.data.object.id);
        if (error) throw new Error(error.message);
        return Response.json({ received: true });
      }

      const customerId = getCustomerId(event);
      if (!customerId) return Response.json({ received: true });

      // Events can arrive late or out of order, so save what Stripe says now.
      let billing = await getBilling(stripe, customerId, planPrices);
      for (let attempt = 0; attempt < 3; attempt++) {
        const { data, error } = await profiles()
          .update({ subscription_status: billing.status, membership_tier: billing.tier })
          .eq("stripe_customer_id", customerId)
          .select("id")
          .maybeSingle();
        if (error) throw new Error(error.message);
        if (!data) {
          console.log("stripe-webhook: no profile for customer");
          return Response.json({ received: true });
        }

        // Two events can run at the same time, so write again only if Stripe changed meanwhile.
        const latest = await getBilling(stripe, customerId, planPrices);
        if (latest.status === billing.status && latest.tier === billing.tier) {
          console.log("stripe-webhook: saved", { type: event.type, ...billing });
          return Response.json({ received: true });
        }
        billing = latest;
      }
      throw new Error("Status kept changing");
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.log("stripe-webhook: failed, Stripe will retry", event.type, message);
      return Response.json({ error: "Update failed" }, { status: 500 });
    }
  }),
};

function getCustomerId(event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed":
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted":
    case "customer.subscription.paused":
    case "customer.subscription.resumed": {
      const customer = event.data.object.customer;
      return typeof customer === "string" ? customer : customer?.id;
    }
    default:
      return null;
  }
}

type PlanPrices = { plus: string[]; premium: string[] };

export async function getBilling(stripe: Stripe, customerId: string, prices: PlanPrices) {
  const { data } = await stripe.subscriptions.list({ customer: customerId, status: "all", limit: 100 });
  const has = (item: Stripe.Subscription, ids: string[]) => item.items.data.some((line) => ids.includes(line.price.id));

  // Only our own plan prices count. Anything else (an add-on, a test product) never gives a plan.
  const plans = data.filter((item) => has(item, [...prices.plus, ...prices.premium]));
  if (data.some((item) => premiumStatuses.includes(item.status) && !plans.includes(item))) {
    console.log("stripe-webhook: ignored an active subscription with an unknown price");
  }

  const status = statusPriority.find((status) => plans.some((item) => item.status === status)) ?? "inactive";
  // Every paid plan counts, and the best one wins: active Plus with trialing Premium is Premium.
  const paid = plans.filter((item) => premiumStatuses.includes(item.status));
  if (paid.length === 0) return { status, tier: "free" };
  return { status, tier: paid.some((item) => has(item, prices.premium)) ? "premium" : "plus" };
}
