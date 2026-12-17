declare module "@reactedge/categoryfaq" {
  export function Widget(options: {
    container: HTMLElement;
    contract: { data: { faqs: unknown[] }; settings: { colour: string } };
    bootstrap: { question: string; answer: string }[];
  }): void;
}

declare module "@reactedge/vocabularytrainer" {
  export function Widget(options: {
    container: HTMLElement;
    contract: {
      data?: { title?: string; description?: string };
      game: { cardsPerGame: number; revealAfterSeconds: number | null; version?: string };
      integration: { requires: string[] };
    };
    runtime: { integrations: { vocabularytrainerApi: { baseUrl: string } } };
  }): void;
}

declare module "@reactedge/megamenu" {
  import type { ComponentType } from "react";

  export interface MenuItem {
    id: string;
    label: string;
    url: string;
    image: string | null;
    children: MenuItem[];
  }

  interface MenuProps {
    contract: { data: { items: MenuItem[] }; settings: { theme: { urlSuffix: string } } };
    bootstrap: MenuItem[];
  }

  export const WidgetComponent: ComponentType<MenuProps>;
  export function Widget(options: MenuProps & { container: HTMLElement }): void;
}

declare module "@reactedge/sellerfinder" {
  export function Widget(options: {
    container: HTMLElement;
    contract: typeof import("../../../reactedge/frenchtutor/contracts/sellerfinder/default.json");
    runtime: { integrations: { googleMaps: { apiKey: string } } };
  }): void;
}

declare module "@reactedge/contactus" {
  export function Widget(options: {
    container: HTMLElement;
    contract: typeof import("../../../reactedge/frenchtutor/contracts/contactus/default.json");
    runtime: { integrations: { cloudflare: { siteKey: string } } };
  }): void;
}
