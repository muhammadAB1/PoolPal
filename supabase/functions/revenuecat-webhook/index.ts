// Setup type definitions for built-in Supabase Runtime APIs
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

// Our users log in to RevenueCat with their Supabase user id, which is a UUID.
const uuid = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/** Saves the extra pool bought in the app. Plans (Plus, Premium) are not saved here yet. */
export default {
  // RevenueCat has no Supabase login, so the secret in its Authorization header is the authentication.
  fetch: withSupabase({ auth: "none" }, async (req, ctx) => {
    const apiKey = Deno.env.get("REVENUECAT_SECRET_KEY");
    const webhookSecret = Deno.env.get("REVENUECAT_WEBHOOK_SECRET");
    if (!apiKey || !webhookSecret) {
      console.log("revenuecat-webhook: stopped, missing configuration");
      return Response.json({ error: "Missing configuration" }, { status: 500 });
    }
    if (req.headers.get("authorization") !== webhookSecret) {
      console.log("revenuecat-webhook: stopped, wrong secret");
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { event } = await req.json().catch(() => ({}));
    // A TRANSFER moves a purchase between accounts, so both sides are updated.
    const ids: unknown[] = [event?.app_user_id, ...(event?.transferred_from ?? []), ...(event?.transferred_to ?? [])];
    const userIds = ids.filter((id): id is string => typeof id === "string" && uuid.test(id));

    try {
      for (const userId of userIds) {
        // Events can arrive late or out of order, so save what RevenueCat says now.
        const extraPools = (await hasExtraPool(userId, apiKey)) ? 1 : 0;
        const { error } = await ctx.supabaseAdmin.from("profiles").update({ extra_pools: extraPools }).eq("id", userId);
        if (error) throw new Error(error.message);
        console.log("revenuecat-webhook: saved", { type: event.type, extraPools });
      }
      return Response.json({ received: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.log("revenuecat-webhook: failed, RevenueCat will retry", event?.type, message);
      return Response.json({ error: "Update failed" }, { status: 500 });
    }
  }),
};

export async function hasExtraPool(userId: string, apiKey: string) {
  const response = await fetch(`https://api.revenuecat.com/v1/subscribers/${userId}`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!response.ok) throw new Error(`RevenueCat answered ${response.status}`);

  const { subscriber } = await response.json();
  const extraPool = subscriber.entitlements.extra_pool;
  if (!extraPool) return false;
  // Expired ones are in the list too. In the grace period the store is still retrying the payment.
  const endDates = [extraPool.expires_date, extraPool.grace_period_expires_date].filter(Boolean);
  return endDates.length === 0 || endDates.some((date) => new Date(date).getTime() > Date.now());
}
