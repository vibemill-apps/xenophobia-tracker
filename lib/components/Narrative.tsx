"use client";
import { useState } from "react";
import { narrativeParagraphs } from "@/lib/data";

export function Narrative() {
  const [highlightedRef, setHighlightedRef] = useState<string | null>(null);
  const [showCitation, setShowCitation] = useState<{ label: string; value: string } | null>(null);

  const handleDataRefClick = (ref: { label: string; value: string }) => {
    setHighlightedRef(ref.value);
    setShowCitation(ref);
    setTimeout(() => setHighlightedRef(null), 2000);
  };

  return (
    <div className="prose prose-lg prose-serif max-w-none mb-12">
      {narrativeParagraphs.map((para, idx) => (
        <p key={idx} className="mb-6 leading-relaxed">
          {para.text.split(/(\d+[.,]?\d*)/g).map((part, i) => {
            if (/^\d+/.test(part) && para.dataRef && part === para.dataRef.value) {
              return (
                <span
                  key={i}
                  className={`cursor-pointer text-red-600 underline decoration-dotted ${
                    highlightedRef === part ? "bg-yellow-200" : ""
                  }`}
                  onClick={() => handleDataRefClick(para.dataRef!)}
                >
                  {part}
                </span>
              );
            }
            return part;
          })}
        </p>
      ))}
      {showCitation && (
        <div className="fixed bottom-4 right-4 bg-white border shadow-lg p-4 rounded max-w-xs">
          <p className="text-sm font-bold">{showCitation.label}: {showCitation.value}</p>
          <p className="text-xs text-gray-500 mt-1">Source: NPR article</p>
          <button
            className="mt-2 text-xs text-blue-600 underline"
            onClick={() => setShowCitation(null)}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
