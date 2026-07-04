"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import HeroButtons from "./HeroButtons";
import TechStack from "./TechStack";

export default function HeroLeft() {
  return (
    <div className="flex flex-col">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-6 inline-flex w-fit rounded-full border border-cyan-400/20 bg-cyan-400/10 px-5 py-2 text-xs font-bold tracking-[0.28em] text-cyan-300 uppercase"
      >
        {profile.badge}
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-6xl leading-none font-black tracking-tight text-white md:text-8xl xl:text-8xl"
      >
        {profile.name}
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-4 text-3xl font-semibold tracking-tight text-cyan-300 md:text-4xl"
      >
        {profile.role}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 max-w-xl space-y-5"
      >
        <p className="text-lg leading-8 text-slate-300 md:text-xl">{profile.intro}</p>

        <p className="text-lg leading-8 text-slate-400">{profile.specialization}</p>
      </motion.div>

      <HeroButtons />

      <TechStack />
    </div>
  );
}
