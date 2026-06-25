"use client";
import { Hero } from "@/lib/components/Hero";
import { Narrative } from "@/lib/components/Narrative";
import { DataSection } from "@/lib/components/DataSection";
import "@/app/styles.css";

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-3 py-8">
      <Hero />
      <Narrative />
      <DataSection />
    </main>
  );
}
// works
