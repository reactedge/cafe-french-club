import { hasAnalyticsConsent } from "@/components/AnalyticsConsent";
import { useEffect, useRef, useState, type SyntheticEvent } from "react";

type JourneyEvent = "revealed" | "started" | "level_changed" | "story_changed" | "submitted"
  | "paused" | "resumed" | "exited_unplayed" | "exited_before_submission" | "exited_after_submission";

function createJourney() {
  const correlationId = hasAnalyticsConsent() ? crypto.randomUUID?.() : undefined;
  let sequence = 0;
  let started = false;
  let submitted = false;

  function record(event: JourneyEvent) {
    if (!correlationId || !hasAnalyticsConsent()) return;
    // Send only named milestones. Network failures must never block the game.
    void fetch("/api/v1/listenintent/journey", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correlationId, event, sequence: ++sequence }),
      keepalive: true,
    }).catch(() => {});
  }

  record("revealed");
  return {
    correlationId,
    record,
    progress(event?: "level_changed" | "story_changed" | "submitted") {
      if (!started) record("started");
      started = true;
      if (event === "submitted") submitted = true;
      if (event) record(event);
    },
    hasStarted: () => started,
    exit() {
      if (!started) return record("exited_unplayed");
      record(submitted ? "exited_after_submission" : "exited_before_submission");
    },
  };
}

export function useJourney() {
  const game = useRef<HTMLDivElement>(null);
  const [journey, setJourney] = useState<ReturnType<typeof createJourney> | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (playing) game.current?.focus();
  }, [playing, journey]);

  function end() {
    journey?.exit();
    setJourney(null);
    setPlaying(false);
  }

  function flip() {
    if (!journey) setJourney(createJourney());
    else if (!playing) journey.record("resumed");
    else if (journey.hasStarted()) journey.record("paused");
    else return end();
    setPlaying(!playing);
  }

  function observe({ target, type }: SyntheticEvent) {
    if (!playing || !(target instanceof Element)) return;
    if (type === "submit" && target.matches("form.exercise")) journey?.progress("submitted");
    if (type === "click" && target.closest(".exercise .story button")) journey?.progress("story_changed");
    if (type === "input" && target.matches(".exercise input[name=level]")) journey?.progress("level_changed");
    if (type === "input" && target.matches(".exercise .answer :is(input,textarea)")) journey?.progress();
  }

  return { game, playing, journey, flip, end, observe };
}
