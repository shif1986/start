import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../../../lib/supabase/database.types";
import { getSupabaseClient } from "../../../lib/supabase/client";
import type { Listing } from "../model/listing.types";
import { mapDetailListing, parseListingImages } from "./listing-mapper";
import { signListingImages } from "./sign-listing-images";
import { isWebsiteFieldUnavailable } from "../../profiles/api/profile-contact-compat";

export async function getListingDetail(slug: string, client: SupabaseClient<Database> = getSupabaseClient()): Promise<Listing | null> {
  const { data, error } = await client.rpc("get_listing_detail", { listing_slug: slug });
  if (error) throw new Error("Impossible de charger cette annonce.", { cause: error });

  const row = data[0];
  if (!row) return null;

  const images = parseListingImages(row.images);
  const signedImages = await signListingImages(images.map((image) => image.storage_path), client);
  const listing = mapDetailListing(row, images.flatMap((image) => {
    const signedImage = signedImages.get(image.storage_path);
    return signedImage ? [signedImage] : [];
  }));

  // Keep the website visible if the RPC function is older than the profile schema.
  const supportsProfileContactLookup = typeof (client as SupabaseClient<Database> & { from?: unknown }).from === "function";
  if (listing.professional && !listing.professional.websiteUrl && supportsProfileContactLookup) {
    const contactResult = await client.from("profile_contacts")
      .select("website_url")
      .eq("profile_id", row.owner_id)
      .maybeSingle();
    if (!contactResult.error && contactResult.data?.website_url) listing.professional.websiteUrl = contactResult.data.website_url;
    if (contactResult.error && !isWebsiteFieldUnavailable(contactResult.error)) {
      // Contact visibility is enforced by RLS; a denied lookup should not hide the listing itself.
      listing.professional.websiteUrl = null;
    }
  }

  return listing;
}
