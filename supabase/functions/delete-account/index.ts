import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

/** Deletes the signed-in user. The user comes from their login, never from the request. */
export default {
  fetch: withSupabase({ auth: "user" }, async (_req, ctx) => {
    const userId = ctx.userClaims?.id;
    const secretKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });
    if (!secretKey) return Response.json({ error: "Missing configuration" }, { status: 500 });

    try {
      const { data: profile, error } = await ctx.supabaseAdmin
        .from("profiles").select("stripe_customer_id").eq("id", userId).maybeSingle();
      if (error) throw new Error(error.message);

      // Stripe first, so nobody is charged after their account is gone. This also cancels the website plan.
      if (profile?.stripe_customer_id) {
        const response = await fetch(`https://api.stripe.com/v1/customers/${profile.stripe_customer_id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${secretKey}` },
        });
        // 404 means an earlier try already deleted it.
        if (!response.ok && response.status !== 404) throw new Error(`Stripe answered ${response.status}`);
      }

      await cancelGooglePlay(userId);

      // The database deletes the profile, pools, water tests, problems and chats together with the login.
      const { error: deleteError } = await ctx.supabaseAdmin.auth.admin.deleteUser(userId);
      if (deleteError) throw new Error(deleteError.message);

      console.log("delete-account: done");
      return Response.json({ deleted: true });
    } catch (error) {
      console.log("delete-account: failed", error instanceof Error ? error.message : String(error));
      return Response.json({ error: "Could not delete account" }, { status: 500 });
    }
  }),
};

/** Stops Google Play plans from renewing. Apple has no way to do this, so the app warns the user first. */
async function cancelGooglePlay(userId: string) {
  const url = `https://api.revenuecat.com/v1/subscribers/${userId}`;
  const headers = { Authorization: `Bearer ${Deno.env.get("REVENUECAT_SECRET_KEY")}` };
  try {
    const response = await fetch(url, { headers });
    if (!response.ok) throw new Error(`RevenueCat answered ${response.status}`);
    const { subscriber } = await response.json();
    const plans = Object.values(subscriber.subscriptions) as StorePlan[];
    for (const plan of plans.filter((item) => item.store === "play_store" && !item.unsubscribe_detected_at)) {
      const cancel = await fetch(`${url}/subscriptions/${plan.store_transaction_id}/cancel`, { method: "POST", headers });
      console.log("delete-account: Google Play cancel", cancel.status);
    }
  } catch (error) {
    // Don't stop the delete: the app already told the user to cancel in the store.
    console.log("delete-account: Google Play not checked", error instanceof Error ? error.message : String(error));
  }
}

type StorePlan = { store: string; store_transaction_id: string; unsubscribe_detected_at: string | null };
