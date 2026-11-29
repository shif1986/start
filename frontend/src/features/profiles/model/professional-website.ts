const publicEmailProviders = new Set([
  "gmail.com",
  "googlemail.com",
  "outlook.com",
  "hotmail.com",
  "yahoo.com",
  "icloud.com",
  "proton.me",
  "protonmail.com",
]);

export function websiteUrlFromProfessionalEmail(email: string | null | undefined) {
  const domain = email?.split("@")[1]?.trim().toLowerCase();
  if (!domain || !domain.includes(".") || publicEmailProviders.has(domain)) return null;
  return `https://${domain}`;
}
