"use client";

import { useRef, useState, type ReactNode } from "react";

type WidgetHostProps<Options extends object> = {
  widget: (props: Options & { container: HTMLDivElement }) => void;
  options: Options;
  readySelector: string;
  onReady?: (container: HTMLDivElement) => void;
  children: ReactNode;
};

// These packages create a separate React root. Keep the server content visible
// until the widget has rendered its UI, including inside an open shadow root.
export default function WidgetHost<Options extends object>({
  widget, options, readySelector, onReady, children,
}: WidgetHostProps<Options>) {
  const mounted = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  function attach(container: HTMLDivElement | null) {
    if (!container || ready) return;
    if (mounted.current !== container) {
      if (new URLSearchParams(window.location.search).get("reactedge_mount") === "0") return;
      mounted.current = container;
      try {
        widget({ ...options, container });
      } catch (error) {
        console.error("Failed to mount ReactEdge widget", error);
        return;
      }
    }

    const host = container;
    const root = host.shadowRoot ?? host;
    const observer = new MutationObserver(checkReady);
    function checkReady() {
      if (root.querySelector(readySelector)) {
        observer.disconnect();
        setReady(true);
        onReady?.(host);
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
