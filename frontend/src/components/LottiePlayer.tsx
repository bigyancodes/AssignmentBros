"use client";

import { useEffect, useState, type ComponentType, type CSSProperties } from "react";
import type { LottieComponentProps } from "lottie-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type LottieComponent = ComponentType<LottieComponentProps>;

interface LottiePlayerProps {
  /** Path to a Lottie JSON file inside /public. */
  src: string;
  /** Classes applied to the wrapper around the animation. */
  className?: string;
  /** Classes applied to the placeholder shown while loading. */
  placeholderClassName?: string;
  preserveAspectRatio?: string;
  style?: CSSProperties;
}

/**
 * Lazily loads lottie-react and the animation JSON on the client,
 * rendering with the SVG renderer so it stays crisp at any size.
 */
export default function LottiePlayer({
  src,
  className = "w-full",
  placeholderClassName = "w-full min-h-[400px]",
  preserveAspectRatio = "xMidYMid meet",
  style,
}: LottiePlayerProps) {
  const [Lottie, setLottie] = useState<LottieComponent | null>(null);
  const [animationData, setAnimationData] = useState<unknown>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;

    import("lottie-react")
      .then((mod) => {
        if (!cancelled) setLottie(() => mod.default as LottieComponent);
      })
      .catch((err) => console.error("Failed to load Lottie", err));

    fetch(src)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setAnimationData(data);
      })
      .catch((err) => console.error(`Failed to load animation data from ${src}`, err));

    return () => {
      cancelled = true;
    };
  }, [src]);

  if (!Lottie || !animationData) {
    return <div className={`${placeholderClassName} rounded-3xl bg-gray-50/60 animate-pulse`} aria-hidden="true" />;
  }

  return (
    <div className={className} aria-hidden="true">
      <Lottie
        animationData={animationData}
        loop={!reducedMotion}
        autoplay={!reducedMotion}
        style={{ width: "100%", height: "auto", ...style }}
        rendererSettings={{ preserveAspectRatio }}
      />
    </div>
  );
}
