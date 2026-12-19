"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    num: "01",
    title: "Discovery & Planning",
    desc: "We start by understanding your vision, goals, and requirements through in-depth consultations.",
    color: "#065cc2",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Design & Architecture",
    desc: "Our team creates detailed designs and technical architecture that align with your business objectives.",
    color: "#7c3aed",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Development & Testing",
    desc: "We build your solution using best practices, with rigorous testing at every stage.",
    color: "#0d9488",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 18 2 12 8 6" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Launch & Support",
    desc: "We deploy your solution and provide ongoing support to ensure continued success.",
    color: "#f59e0b",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="process" className="py-24 bg-[#0a0a0f] section-spacer">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <div className="text-center mb-16">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ background: "rgba(6, 92, 194, 0.1)", color: "#2b7de0" }}
          >
            How We Work
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight mb-4">Simple. Structured. Fast.</h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            A streamlined approach to delivering exceptional results, every time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div
            className="hidden lg:block absolute top-10 left-20 right-20 h-0.5 opacity-30"
            style={{ background: "linear-gradient(90deg, #065cc2, #7c3aed, #0d9488, #f59e0b)" }}
          />
          {steps.map((step, i) => (
            <div
              key={i}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`text-center relative z-10 group ${
                visible ? "animate-fade-in-up" : ""
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="relative">
                <div
                  className="w-18 h-18 rounded-full flex items-center justify-center text-xl font-extrabold mx-auto mb-5 shadow-lg transition-all duration-500 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${step.color}, ${step.color}dd)`,
                    width: 72,
                    height: 72,
                    boxShadow: `0 10px 30px ${step.color}40`,
                    transform: hoveredIndex === i ? "scale(1.15)" : "scale(1)",
                  }}
                >
                  {step.icon}
                </div>
                <div
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold text-white transition-all duration-500"
                  style={{
                    background: step.color,
                    opacity: hoveredIndex === i ? 1 : 0,
                    transform: hoveredIndex === i ? "scale(1)" : "scale(0.5)",
                  }}
                >
                  {step.num}
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 transition-colors duration-300" style={{
                color: hoveredIndex === i ? step.color : "white",
              }}>
                {step.title}
              </h3>
              <p className="text-[var(--text-muted)] text-sm leading-relaxed transition-colors duration-300" style={{
                color: hoveredIndex === i ? step.color + "CC" : "var(--text-muted)",
              }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
