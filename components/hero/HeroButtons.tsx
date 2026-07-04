"use client";

export default function HeroButtons() {
  return (
    <div className="mt-10 flex flex-wrap gap-5">
      <a
        href="#projects"
        className="rounded-full bg-cyan-400 px-8 py-4 font-semibold text-slate-900 transition hover:scale-105"
      >
        Explore Projects
      </a>

      <a
        href="/resume.pdf"
        className="rounded-full border border-cyan-400/40 px-8 py-4 font-semibold text-cyan-300 transition hover:bg-cyan-400/10"
      >
        Download Resume
      </a>
    </div>
  );
}
