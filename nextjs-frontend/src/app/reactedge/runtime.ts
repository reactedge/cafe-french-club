// Keep public environment references static for Next.js build-time substitution.
// Each widget receives only the integrations used by its contract.
const siteKey = process.env.NEXT_PUBLIC_CLOUDFLARE_KEY ?? "";
const sellerFinderUrl = process.env.NEXT_PUBLIC_SELLERFINDER_URL?.trim();
const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY?.trim();

export const contactRuntime = { integrations: { cloudflare: { siteKey } } };
export const mapRuntime = apiKey && sellerFinderUrl
  ? { integrations: { googleMaps: { apiKey }, directoryApi: { url: sellerFinderUrl } } }
  : undefined;

// Called only when a widget mounts in the browser.
export function widgetApiUrl() {
  return `${window.location.origin}/api`;
}

export function listenIntentRuntime() {
  const root = `${widgetApiUrl()}/v1/listenintent`;
  const listenintentApi = {
    evaluateUrl: `${root}/evaluate`,
    journeyUrl: `${root}/journey`,
  };
  return { integrations: { listenintentApi } };
}
