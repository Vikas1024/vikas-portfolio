"use client";

import Link from "next/link";
import { navigation } from "@/data/navigation";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500 font-bold text-slate-950 shadow-lg shadow-cyan-500/30">
            VB
          </div>

          <div className="hidden sm:block">
            <h3 className="font-semibold tracking-wide text-white">Vikas Bhat</h3>

            <p className="text-xs text-slate-400">QA Architect</p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-slate-300 transition-all duration-300 after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all after:duration-300 hover:text-cyan-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Resume */}
        <Button className="rounded-full bg-cyan-400 px-6 py-6 font-semibold text-slate-900 transition-all duration-300 hover:scale-105 hover:bg-cyan-300">
          Resume
        </Button>
      </div>
    </header>
  );
}
