"use client";
import { useState } from "react";
import { timeline, dataList } from "@/lib/data";

export function DataSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="border-t pt-8">
      <h2 className="text-2xl font-serif font-semibold mb-4">Data & Timeline</h2>
      <div className="mb-6">
        <h3 className="text-lg font-medium mb-2">Timeline</h3>
        <ul className="space-y-2">
          {timeline.map((item, idx) => (
            <li key={idx} className="flex gap-4">
              <span className="font-mono text-sm text-gray-500 w-24 shrink-0">{item.date}</span>
              <span>{item.event}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-lg font-medium mb-2">
          Attacks in numbers
          <button
            className="ml-2 text-sm text-blue-600 underline"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        </h3>
        {expanded && (
          <ul className="space-y-1">
            {dataList.map((item, idx) => (
              <li key={idx} className="flex gap-2">
                <span className="font-medium">{item.label}:</span>
                <span>{item.value}</span>
              </li>
            ))}
          </ul>
        )}
        {!expanded && (
          <div className="h-4 bg-gray-200 rounded w-full max-w-sm" />
        )}
      </div>
    </section>
  );
}
