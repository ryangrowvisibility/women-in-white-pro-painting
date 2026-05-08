"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What areas do you serve?",
    a: "Women In White Pro Painting serves southern Ontario — including Hamilton, Burlington, Oakville, Mississauga, Brampton, and the surrounding GTA. Call (289) 937-1437 if you're unsure whether we cover your area.",
  },
  {
    q: "Do you do drywall repair before painting?",
    a: "Yes, and it's a core part of what makes Julia's work stand out. Most painters paint over existing damage — Julia repairs it first, so the final result looks truly seamless. If your walls have old patches, scuffs, holes, or a previous poor repair, that gets fixed before a drop of paint goes on.",
  },
  {
    q: "Do you work on a single room or do you need a whole house?",
    a: "Both. Julia regularly starts with a single bathroom or feature wall, and clients frequently expand the scope after seeing the results. There is no minimum project size. Your space gets the same care whether it's one wall or an entire home.",
  },
  {
    q: "How long does interior painting take?",
    a: "A single room typically takes one day. Bathroom painting, including any drywall repair, is usually completed in one day as well. Larger multi-room projects are quoted with a specific timeline during the estimate.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Women In White Pro Painting carries liability insurance, and you can request confirmation before any work begins. We're happy to walk you through coverage before the estimate.",
  },
  {
    q: "What kind of prep work do you do before painting?",
    a: "Furniture is moved or covered. Floors and trim are protected with drop cloths and tape. Any drywall damage is patched, sanded, and primed. Julia doesn't start painting until the surface is properly prepared — it's the part that most painters rush, and it's where the quality difference shows.",
  },
  {
    q: "How do I get a quote?",
    a: "Call or text (289) 937-1437. Julia will schedule a visit to see the space, discuss what you're hoping to achieve, and give you a clear quote before any work is scheduled. The estimate is free.",
  },
];

export default function FAQStrip() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="max-w-3xl mx-auto">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="border-b"
          style={{ borderColor: "oklch(88% 0.008 70)" }}
        >
          <button
            className="w-full flex items-center justify-between gap-6 py-6 text-left transition-colors duration-150"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span
              className="text-base font-600"
              style={{
                color: "oklch(14% 0.015 35)",
                fontFamily: "var(--font-dm), sans-serif",
              }}
            >
              {faq.q}
            </span>
            <span
              className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-lg font-300 transition-transform duration-200"
              style={{
                color: "oklch(52% 0.09 15)",
                transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
              }}
              aria-hidden="true"
            >
              +
            </span>
          </button>
          {open === i && (
            <div
              className="pb-6 text-base leading-relaxed"
              style={{
                color: "oklch(38% 0.02 35)",
                fontFamily: "var(--font-dm), sans-serif",
              }}
            >
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
