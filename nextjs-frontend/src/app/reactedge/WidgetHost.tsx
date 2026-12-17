"use client";

import { useRef, useState, type ReactNode } from "react";

type WidgetHostProps = {
  mount: (container: HTMLDivElement) => void;
  readySelector: string;
  children: ReactNode;
};

// These packages create a separate React root. Keep the server content visible
// until the widget has rendered its UI, including inside an open shadow root.
export default function WidgetHost({ mount, readySelector, children }: WidgetHostProps) {
  const mounted = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  function attach(container: HTMLDivElement | null) {
    if (!container || ready) return;
    if (mounted.current !== container) {
      mounted.current = container;
      mount(container);
    }

    const root = container.shadowRoot ?? container;
    const observer = new MutationObserver(checkReady);
    function checkReady() {
      if (root.querySelector(readySelector)) {
        observer.disconnect();
        setReady(true);
      }
    }

    observer.observe(root, { childList: true, subtree: true });
    checkReady();
    return () => observer.disconnect();
  }

  return (
    <>
      {!ready && children}
      <div hidden={!ready} ref={attach} />
    </>
  );
}
