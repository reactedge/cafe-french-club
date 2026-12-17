// Keep public environment references static for Next.js build-time substitution.
// Each widget receives only the integrations used by its contract.
const siteKey = process.env.NEXT_PUBLIC_CLOUDFLARE_KEY ?? "";
const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;
const baseUrl = process.env.NEXT_PUBLIC_VOCABULARY_URL;

export const contactRuntime = { integrations: { cloudflare: { siteKey } } };
export const mapRuntime = apiKey ? { integrations: { googleMaps: { apiKey } } } : undefined;
export const vocabularyRuntime = baseUrl
  ? { integrations: { vocabularytrainerApi: { baseUrl } } }
  : undefined;
