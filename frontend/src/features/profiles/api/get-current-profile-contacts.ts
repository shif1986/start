import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../../../lib/supabase/database.types";
import { getSupabaseClient } from "../../../lib/supabase/client";
import { isWebsiteFieldUnavailable } from "./profile-contact-compat";

export type ProfileContacts = { phone: string; publicEmail: string; postalAddress: string; websiteUrl: string };

export async function getCurrentProfileContacts(userId: string, client: SupabaseClient<Database> = getSupabaseClient()): Promise<ProfileContacts> {
  const result = await client.from("profile_contacts")
    .select("phone,public_email,postal_address,website_url")
    .eq("profile_id", userId)
    .maybeSingle();
  if (result.error && isWebsiteFieldUnavailable(result.error)) {
    const legacyResult = await client.from("profile_contacts")
      .select("phone,public_email,postal_address")
      .eq("profile_id", userId)
      .maybeSingle();
    if (legacyResult.error) throw new Error("Impossible de charger vos coordonnées.", { cause: legacyResult.error });
    return { phone: legacyResult.data?.phone ?? "", publicEmail: legacyResult.data?.public_email ?? "", postalAddress: legacyResult.data?.postal_address ?? "", websiteUrl: "" };
  }
  if (result.error) throw new Error("Impossible de charger vos coordonnées.", { cause: result.error });
  return { phone: result.data?.phone ?? "", publicEmail: result.data?.public_email ?? "", postalAddress: result.data?.postal_address ?? "", websiteUrl: result.data?.website_url ?? "" };
}
