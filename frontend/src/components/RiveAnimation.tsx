"use client";

import { useEffect } from "react";
import { useRive, Layout, Fit, Alignment } from "@rive-app/react-canvas";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function RiveAnimation() {
  const reducedMotion = useReducedMotion();

  const { RiveComponent, rive } = useRive({
    src: "/animations/hard-at-work.riv",
    stateMachines: "State Machine 1",
    autoplay: !reducedMotion,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center,
    }),
  });

  useEffect(() => {
    if (!rive) return;
    if (reducedMotion) {
      rive.pause();
    } else {
      rive.play();
    }
  }, [reducedMotion, rive]);

  return (
    <div
      aria-hidden="true"
      style={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      <RiveComponent style={{ width: "100%", height: "100%" }} />
    </div>
  );
}
