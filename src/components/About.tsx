"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 bg-[#111118] section-spacer">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-14 items-center ${
            visible ? "animate-fade-in-up" : ""
          }`}
        >
          <div>
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
              style={{ background: "rgba(6, 92, 194, 0.1)", color: "#2b7de0" }}
            >
              About Us
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight mb-5">
              At The Dime Technology, we are driven by a passion for digital excellence.
            </h2>
            <p className="text-[var(--text-primary)] leading-relaxed mb-5">
              Our team is dedicated to creating innovative digital solutions that propel businesses
              forward and set new standards in quality and performance. We believe in delivering
              outstanding experiences through continuous improvement, creativity, and cutting-edge
              technology.
            </p>
            <p className="text-[var(--text-primary)] leading-relaxed mb-8">
              With every project, our goal is to exceed expectations by combining strategic
              thinking, user-centered design, and technical expertise. We embrace new ideas and adapt
              quickly to the evolving digital landscape, ensuring our clients stay ahead of their
              competition.
            </p>
            <div className="grid grid-cols-2 gap-5">
              {[
                {
                  title: "Innovation",
                  desc: "Innovation and creativity at every turn",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 18h6M10 21h4" />
                      <path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.6 1 2.5h6c0-.9.2-1.7 1-2.5A6 6 0 0 0 12 3z" />
                    </svg>
                  ),
                  color: "#065cc2",
                },
                {
                  title: "Quality",
                  desc: "Relentless pursuit of quality and improvement",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <circle cx="12" cy="12" r="5" />
                      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
                    </svg>
                  ),
                  color: "#0d9488",
                },
                {
                  title: "Strategy",
                  desc: "Strategic solutions tailored to each client",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <path d="m14.8 9.2-1.9 4.3-4.3 1.9 1.9-4.3z" />
                    </svg>
                  ),
                  color: "#7c3aed",
                },
                {
                  title: "Reliability",
                  desc: "Reliable support and transparent communication",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  ),
                  color: "#f59e0b",
                },
              ].map((v) => (
                <div key={v.title} className="flex gap-3.5 items-start group">
                  <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-500 group-hover:scale-110" style={{
                    borderColor: `${v.color}40`,
                    background: `${v.color}15`,
                    color: v.color,
                    boxShadow: `0 0 20px ${v.color}33`,
                  }}>
                    {v.icon}
                  </span>
                  <div>
                    <strong className="block text-sm mb-1">{v.title}</strong>
                    <p className="text-[var(--text-muted)] text-xs leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              className="relative rounded-2xl p-[1.5px]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(6,92,194,0.75), rgba(255,255,255,0.12) 35%, rgba(10,138,238,0.55) 70%, rgba(43,125,224,0.7))",
              }}
            >
              <div className="relative overflow-hidden rounded-[14px] aspect-[4/3]">
                <Image
                  src="/assets/about-2.jpg"
                  alt="The Dime Technology - Digital Excellence"
                  fill
                  priority={false}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-opacity duration-500"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdAB//Z"
                />
              </div>
            </div>
            <div className="flex gap-6 mt-6 p-6 bg-[#1a1a2e] border border-white/5 rounded-2xl">
              <div className="text-center flex-1">
                <span className="block text-2xl font-extrabold gradient-text">50+</span>
                <span className="text-xs text-[var(--text-muted)]">Projects</span>
              </div>
              <div className="text-center flex-1">
                <span className="block text-2xl font-extrabold gradient-text">98%</span>
                <span className="text-xs text-[var(--text-muted)]">Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
