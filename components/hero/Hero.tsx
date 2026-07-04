"use client";

import { Background } from "@/components/shared/Background";
import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <Background />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-20 px-8 py-16 lg:grid-cols-2">
        <HeroLeft />

        <HeroRight />
      </div>
    </section>
  );
}
