"use client";
import { headline, subtitle, lede, heroCounter } from "@/lib/data";

export function Hero() {
  return (
    <section className="mb-12">
      <h1 className="text-5xl font-serif font-bold leading-tight mb-2">{headline}</h1>
      <p className="text-xl text-gray-600 italic mb-6">{subtitle}</p>
      <div className="flex items-baseline gap-4 mb-4">
        <span className="text-7xl font-black text-red-700">{heroCounter.value}</span>
        <span className="text-lg text-gray-500 uppercase tracking-wide">{heroCounter.label}</span>
      </div>
      <p className="text-lg leading-relaxed max-w-prose">{lede}</p>
    </section>
  );
}
