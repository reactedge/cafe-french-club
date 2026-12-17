declare module "@reactedge/contactus" {
  export function Widget(options: {
    container: HTMLElement;
    contract: typeof import("../../../reactedge/frenchtutor/contracts/contactus/default.json");
    runtime: { integrations: { cloudflare: { siteKey: string } } };
  }): void;
}
