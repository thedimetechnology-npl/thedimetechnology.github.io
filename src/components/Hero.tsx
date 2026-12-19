"use client";

import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const [counters, setCounters] = useState({ projects: 0, satisfaction: 0, years: 0, professionals: 0 });
  const [countersStarted, setCountersStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || countersStarted) return;
        observer.disconnect();
        setCountersStarted(true);

        const targets = [
          { key: "projects" as const, target: 50 },
          { key: "satisfaction" as const, target: 98 },
          { key: "years" as const, target: 10 },
          { key: "professionals" as const, target: 15 },
        ];

        targets.forEach(({ key, target }) => {
          let current = 0;
          const increment = target / 80; // Slower, smoother animation
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCounters((prev) => ({ ...prev, [key]: target }));
              clearInterval(timer);
            } else {
              setCounters((prev) => ({ ...prev, [key]: Math.floor(current) }));
            }
          }, 25);
          // Stagger start times
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px 100px 0px" }
    );

    if (ref.current) observer.observe(ref.current);

    const fallback = setTimeout(() => {
      setCounters({ projects: 50, satisfaction: 98, years: 10, professionals: 15 });
      setCountersStarted(true);
    }, 3000);

    return () => {
      observer.disconnect();
      clearTimeout(fallback);
    };
  }, [countersStarted]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--mx", `${(x * 20).toFixed(1)}px`);
    el.style.setProperty("--my", `${(y * 15).toFixed(1)}px`);
  };

  const formatCounter = (value: number, suffix: string) => {
    if (suffix === "%") return `${value}${suffix}`;
    if (suffix === "+") return `${value}${suffix}`;
    return value.toString();
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        sectionRef.current?.style.setProperty("--mx", "0px");
        sectionRef.current?.style.setProperty("--my", "0px");
      }}
      className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden pt-40 pb-16"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 45% at 50% -15%, rgba(6, 92, 194, 0.12) 0%, transparent 60%), radial-gradient(ellipse 50% 35% at 80% 100%, rgba(13, 148, 136, 0.08) 0%, transparent 50%)",
          }}
        />
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute inset-0 hero-parallax">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div
          className="inline-block px-5 py-2 rounded-full text-xs font-semibold mb-6 animate-hero-reveal"
          style={{
            background: "rgba(6, 92, 194, 0.12)",
            border: "1px solid rgba(6, 92, 194, 0.25)",
            color: "#2b7de0",
            animationDelay: "0.05s",
          }}
        >
          Your Freelance Tech Partner
        </div>

        <h1
          className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tighter mb-6 animate-hero-reveal"
          style={{ animationDelay: "0.15s" }}
        >
          Turn Your Project Into <span className="shimmer-text">Reality</span>
          <br />
          <span className="text-[var(--text-primary)]">with The Dime Technology</span>
        </h1>

        <p
          className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed mb-10 max-w-3xl mx-auto animate-hero-reveal"
          style={{ animationDelay: "0.25s" }}
        >
          From concept to completion, we bring the technical expertise and project experience needed
          to build successful digital solutions. Our team works closely with you to understand your
          goals, choose the right technology, and deliver a solution that is scalable, reliable, and
          built for your business.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-14 animate-hero-reveal"
          style={{ animationDelay: "0.35s" }}
        >
          <a
            href="https://business.thedimetechnology.com.np/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-glow px-10 py-4 text-base"
          >
            Start a Project
          </a>
          <a
            href="https://www.truelancer.com/freelancer/shahidalam7"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary px-10 py-4 text-base"
          >
            Hire Me
          </a>
        </div>

        <div
          ref={ref}
          className="inline-flex justify-center items-center animate-hero-reveal px-8 py-5 rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
          style={{ animationDelay: "0.45s" }}
        >
          {[
            { value: counters.projects, suffix: "+", label: "Projects Delivered" },
            { value: counters.satisfaction, suffix: "%", label: "Satisfaction Rate" },
            { value: counters.years, suffix: "+", label: "Years Experience" },
            { value: counters.professionals, suffix: "+", label: "IT Professionals" },
          ].map((stat, i) => (
            <div key={i} className="flex items-center">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl md:text-4xl font-extrabold tabular-nums">{formatCounter(stat.value, stat.suffix)}</span>
                <span className="text-xs text-[var(--text-muted)] font-medium ml-1 self-end pb-1">{stat.label}</span>
              </div>
              {i < 3 && <div className="w-px h-10 bg-white/10 mx-6 hidden lg:block" />}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2.5">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--text-muted)]">Scroll</span>
        <span className="w-px h-10 bg-gradient-to-b from-[#065cc2] to-transparent scroll-line" />
      </div>
    </section>
  );
}
