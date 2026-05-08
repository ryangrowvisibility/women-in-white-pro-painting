"use client";

import { useState } from "react";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#services", label: "Services" },
    { href: "#testimonials", label: "Reviews" },
    { href: "#process", label: "Process" },
    { href: "#faq", label: "FAQ" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        backgroundColor: "oklch(97% 0.006 70)",
        borderColor: "oklch(88% 0.008 70)",
      }}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#"
          className="text-sm font-800 tracking-tight"
          style={{
            color: "oklch(14% 0.015 35)",
            fontFamily: "var(--font-nunito), sans-serif",
            letterSpacing: "-0.02em",
          }}
          aria-label="Women In White Pro Painting home"
        >
          Women In White
          <span
            style={{ color: "oklch(52% 0.09 15)" }}
          > Pro Painting</span>
        </a>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm transition-colors duration-200"
              style={{
                color: "oklch(48% 0.02 35)",
                fontFamily: "var(--font-dm), sans-serif",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(14% 0.015 35)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(48% 0.02 35)")
              }
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:2899371437"
            className="text-sm font-600 px-5 py-2 rounded transition-all duration-200 active:scale-98"
            style={{
              backgroundColor: "oklch(14% 0.015 35)",
              color: "oklch(97% 0.006 70)",
              fontFamily: "var(--font-dm), sans-serif",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.backgroundColor = "oklch(25% 0.015 35)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.backgroundColor = "oklch(14% 0.015 35)")
            }
          >
            (289) 937-1437
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2"
          aria-label="Toggle navigation"
          aria-expanded={open}
          style={{ color: "oklch(14% 0.015 35)" }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            {open ? (
              <>
                <line x1="17" y1="5" x2="5" y2="17" />
                <line x1="5" y1="5" x2="17" y2="17" />
              </>
            ) : (
              <>
                <line x1="3" y1="7" x2="19" y2="7" />
                <line x1="3" y1="15" x2="19" y2="15" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div
          className="md:hidden border-t px-6 py-5 flex flex-col gap-5"
          style={{
            backgroundColor: "oklch(97% 0.006 70)",
            borderColor: "oklch(88% 0.008 70)",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-base font-500"
              style={{
                color: "oklch(30% 0.02 35)",
                fontFamily: "var(--font-dm), sans-serif",
              }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:2899371437"
            className="mt-1 text-center py-3 text-sm font-600 rounded"
            style={{
              backgroundColor: "oklch(14% 0.015 35)",
              color: "oklch(97% 0.006 70)",
              fontFamily: "var(--font-dm), sans-serif",
            }}
          >
            Call (289) 937-1437
          </a>
        </div>
      )}
    </header>
  );
}
