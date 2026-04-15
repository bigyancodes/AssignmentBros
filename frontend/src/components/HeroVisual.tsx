"use client";

import dynamic from "next/dynamic";
import Spinner from "@/components/ui/Spinner";

const RiveAnimation = dynamic(() => import("@/components/RiveAnimation"), {
  ssr: false,
  loading: () => <Spinner className="w-full h-full min-h-[350px]" />,
});

export default function HeroVisual() {
  return (
    <div className="relative w-full aspect-square flex items-center justify-center">
      <div className="relative w-full h-full z-10">
        <RiveAnimation />
      </div>
    </div>
  );
}
