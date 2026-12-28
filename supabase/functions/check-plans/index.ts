// Setup type definitions for built-in Supabase Runtime APIs
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";
import Stripe from "stripe";
import { hasExtraPool } from "../revenuecat-webhook/index.ts";
import { getBilling } from "../stripe-webhook/index.ts";

type Profile = {
  id: string;
  updated_at: string;
  stripe_customer_id: string | null;
  subscription_status: string;
  membership_tier: string;
  extra_pools: number;
};

/** Runs once a day (Supabase timer). Corrects a saved plan when a message from Stripe or RevenueCat got lost. */
export default {
  // The timer has no Supabase login, so the secret in its Authorization header is the authentication.
  fetch: withSupabase({ auth: "none" }, async (req, ctx) => {
    const secret = Deno.env.get("CHECK_PLANS_SECRET");
    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    const revenueCatKey = Deno.env.get("REVENUECAT_SECRET_KEY");
    const monthly = Deno.env.get("STRIPE_PRICE_MONTHLY");
    const yearly = Deno.env.get("STRIPE_PRICE_YEARLY");
    const premium = Deno.env.get("STRIPE_PRICE_PRO_YEARLY");
    if (!secret || !stripeKey || !revenueCatKey || !monthly || !yearly || !premium) {
      console.log("check-plans: stopped, missing configuration");
      return Response.json({ error: "Missing configuration" }, { status: 500 });
    }
    if (req.headers.get("authorization") !== secret) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const stripe = new Stripe(stripeKey);
    const profiles = () => ctx.supabaseAdmin.from("profiles");
    const result = { checked: 0, fixed: 0, failed: 0 };

    const check = async (saved: Profile) => {
      result.checked++;
      try {
        let { subscription_status, membership_tier, extra_pools } = saved;
        if (saved.stripe_customer_id) {
          const billing = await getBilling(stripe, saved.stripe_customer_id, { plus: [monthly, yearly], premium: [premium] });
          // Stripe knows none of our plans here (e.g. after new prices), so don't take a paid plan away.
          if (billing.status === "inactive" && membership_tier !== "free") throw new Error("paid plan not found in Stripe");
          subscription_status = billing.status;
          membership_tier = billing.tier;
        }
        if (extra_pools > 0 && !(await hasExtraPool(saved.id, revenueCatKey))) extra_pools = 0;

        const now = { subscription_status, membership_tier, extra_pools };
        if (Object.entries(now).every(([key, value]) => saved[key as keyof Profile] === value)) return;

        // updated_at: if a webhook saved something meanwhile, that is newer, so leave it.
        const { data, error } = await profiles().update(now).match({ id: saved.id, updated_at: saved.updated_at }).select("id");
        if (error) throw new Error(error.message);
        result.fixed += data.length;
      } catch (error) {
        // The plan stays as it is, and tomorrow's run tries again.
        result.failed++;
        console.log("check-plans: one failed", error instanceof Error ? error.message : String(error));
      }
    };

    // 10 people at a time, only those who opened a website checkout or have an extra pool.
    for (let lastId = "00000000-0000-0000-0000-000000000000"; ; ) {
      const { data, error } = await profiles()
        .select("id, updated_at, stripe_customer_id, subscription_status, membership_tier, extra_pools")
        .or("stripe_customer_id.not.is.null,extra_pools.gt.0")
        .gt("id", lastId)
        .order("id")
        .limit(10);
      if (error) {
        console.log("check-plans: stopped", error.message, result);
        return Response.json({ error: "Read failed" }, { status: 500 });
      }
      if (data.length === 0) break;
      await Promise.all(data.map(check));
      lastId = data[data.length - 1].id;
    }

    console.log("check-plans: done", result);
    return Response.json(result);
  }),
};
