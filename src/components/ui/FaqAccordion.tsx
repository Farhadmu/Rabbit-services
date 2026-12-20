"use client";

import { useState } from "react";
import type { LocalizedText } from "@/types/booking";
import { useI18n } from "@/lib/i18n/context";

export interface FaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const { pick } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-prm mx-auto w-full max-w-4xl">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className={`faq-prm-item ${isOpen ? "is-open" : ""}`}>
            <h3 className="m-0 p-0">
              <button
                type="button"
                className="faq-prm-q"
                id={`faq-q-${idx}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${idx}`}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <span className="faq-prm-num" aria-hidden="true" />
                <span className="faq-prm-text">{pick(item.q)}</span>
                <span className="faq-prm-icon" aria-hidden="true" />
              </button>
            </h3>
            <div
              className="faq-prm-a"
              id={`faq-a-${idx}`}
              role="region"
              aria-labelledby={`faq-q-${idx}`}
            >
              <div className="faq-prm-a-clip">
                <div className="faq-prm-a-inner">
                  {pick(item.a)
                    .split("\n")
                    .map((line, lineIdx) => (
                      <p key={lineIdx} className="faq-prm-a-line">
                        {line}
                      </p>
                    ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
