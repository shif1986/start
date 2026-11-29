export function isWebsiteFieldUnavailable(error: unknown) {
  if (!error || typeof error !== "object") return false;
  const details = error as { code?: unknown; message?: unknown; hint?: unknown };
  const text = `${String(details.message ?? "")} ${String(details.hint ?? "")}`.toLowerCase();
  return (
    (details.code === "PGRST204" || details.code === "42703" || details.code === "PGRST202")
    && (text.includes("website_url") || text.includes("p_website_url") || text.includes("update_my_profile"))
  );
}
