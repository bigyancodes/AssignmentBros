"use client";

import dynamic from "next/dynamic";
import Spinner from "@/components/ui/Spinner";

const RiveAnimation = dynamic(() => import("@/components/RiveAnimation"), {
  ssr: false,
  loading: () => <Spinner className="w-full h-full min-h-[260px] sm:min-h-[340px]" />,
});

export default function HeroVisual() {
  return (
    <div className="relative w-full max-w-[300px] sm:max-w-[400px] lg:max-w-none mx-auto aspect-square flex items-center justify-center">
      <div className="relative w-full h-full z-10">
        <RiveAnimation />
      </div>
    </div>
  );
}
