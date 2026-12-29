"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { RotateCcw, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import "@/styles/intent-listener.css";

const ListenIntent = dynamic(() => import("@/app/reactedge/widgets/ListenIntent"), {
  loading: () => <p role="status" className="p-4">Loading the game…</p>,
});

export default function FlipCard({ children }: { children: ReactNode }) {
  const [view, setView] = useState<"initial" | "game" | "intro">("initial");
  const playing = view === "game";
  const exitGame = useRef<() => void>(null);
  const game = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (playing) game.current?.focus();
  }, [playing]);

  return (
    <section aria-label="Intent Listener" className="flex flex-col self-stretch p-[clamp(10px,1.5vw,18px)]">
      <Card className="flex-1 perspective-[1100px]">
        <div className="intent-faces" data-flipped={playing}>
          <div className="intent-intro" inert={playing}>{children}</div>
          <div id="intent-game" role="region" aria-label="Intent Listener game" ref={game} tabIndex={-1} inert={!playing}>
            {view !== "initial" && <ListenIntent visible={playing} exitRef={exitGame} />}
          </div>
        </div>
        <Button type="button" className="mx-4" aria-controls="intent-game" aria-expanded={playing}
          onClick={() => setView(playing ? "intro" : "game")}>
          {playing ? <RotateCcw aria-hidden /> : <Play aria-hidden />}
          {playing ? "Back to introduction" : view === "initial" ? "Play Intent Listener" : "Resume game"}
        </Button>
        {view !== "initial" && (
          <Button type="button" className="mx-4" variant="outline" onClick={() => {
            exitGame.current?.();
            setView("initial");
          }}>
            Exit game
          </Button>
        )}
        <noscript>Enable JavaScript to play Intent Listener.</noscript>
      </Card>
    </section>
  );
}
