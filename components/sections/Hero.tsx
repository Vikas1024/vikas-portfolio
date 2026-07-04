"use client";

import { motion } from "framer-motion";
import { Background } from "@/components/shared/Background";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Background />

      <div className="mx-auto max-w-5xl px-6 text-center">

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="mb-6 text-blue-400 tracking-[0.3em] uppercase"
        >
          Engineering Quality For The AI Era
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .2 }}
          className="text-6xl font-black md:text-8xl"
        >
          {profile.name}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .5 }}
          className="mt-6 text-2xl text-slate-300 md:text-4xl"
        >
          {profile.role}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .8 }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-400"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          <button className="rounded-xl bg-blue-600 px-8 py-4 font-semibold transition hover:scale-105 hover:bg-blue-500">
            Explore My Work
          </button>

          <button className="rounded-xl border border-slate-700 px-8 py-4 transition hover:bg-slate-900">
            Download Resume
          </button>
        </motion.div>

      </div>
    </section>
  );
}