"use client";

import { useState } from "react";

type Props = {
  items: { q: string; a: string }[];
};

/** Client-side FAQ accordion (the only other interactive part of the product
 * detail page). */
export default function FaqAccordion({ items }: Props) {
  const [showFaq, setShowFaq] = useState<number | null>(null);

  return (
    <div className="faq-container">
      {items.map((item, idx) => (
        <div key={idx} className="faq-item">
          <button onClick={() => setShowFaq(showFaq === idx ? null : idx)} className="faq-question">
            <span>{item.q}</span>
            <span style={{ fontSize: "20px", transition: "transform 0.3s", transform: showFaq === idx ? "rotate(45deg)" : "rotate(0)" }}>+</span>
          </button>
          <div className="faq-answer" style={{ maxHeight: showFaq === idx ? "500px" : "0", padding: showFaq === idx ? "0 30px 25px" : "0 30px" }}>
            <p style={{ color: "#64748b", lineHeight: 1.6, margin: 0, fontSize: "15px" }}>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
