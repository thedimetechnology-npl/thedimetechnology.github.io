"use client";

import dynamic from "next/dynamic";

const Testimonials = dynamic(() => import("@/components/Testimonials"), {
  ssr: false,
  loading: () => (
    <section id="testimonials" className="py-24 bg-[#111118]">
      <div className="max-w-screen-2xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
              style={{ background: "rgba(6, 92, 194, 0.1)", color: "#2b7de0" }}
            >
              Testimonials
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight mb-4">What Our Clients Say</h2>
            <p className="text-[#9898b0] text-lg max-w-xl">
              We value the trust our clients place in us and are proud to have contributed to their
              success.
            </p>
          </div>
        </div>
        <div className="flex gap-5 animate-marquee-slow">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex-shrink-0 w-80 bg-[#1a1a2e] border border-white/5 rounded-2xl p-6 skeleton">
              <div className="text-[#fbbf24] text-sm tracking-widest mb-3">
                ★★★★★
              </div>
              <div className="h-24 skeleton" style={{ background: "rgba(255,255,255,0.05)" }} />
              <div className="flex items-center gap-3.5 mt-5">
                <div className="w-11 h-11 rounded-full skeleton" style={{ background: "rgba(255,255,255,0.05)" }} />
                <div className="space-y-1">
                  <div className="h-4 w-32 skeleton" style={{ background: "rgba(255,255,255,0.05)" }} />
                  <div className="h-3 w-24 skeleton" style={{ background: "rgba(255,255,255,0.05)" }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  ),
});

const FAQ = dynamic(() => import("@/components/FAQ"), {
  ssr: false,
  loading: () => (
    <section id="faq" className="py-24 bg-[#0a0a0f] section-spacer">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ background: "rgba(6, 92, 194, 0.12)", color: "#2b7de0" }}
          >
            Frequently Asked
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight mb-4">Questions</h2>
        </div>
        <div className="space-y-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-[#1a1a2e] border border-white/5 rounded-xl p-6 skeleton">
              <div className="h-6 w-3/4 skeleton mb-3" style={{ background: "rgba(255,255,255,0.05)" }} />
              <div className="h-4 w-full skeleton" style={{ background: "rgba(255,255,255,0.05)" }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  ),
});

const Contact = dynamic(() => import("@/components/Contact"), {
  ssr: false,
  loading: () => (
    <section id="contact" className="py-24 bg-[#111118] section-spacer">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ background: "rgba(6, 92, 194, 0.12)", color: "#2b7de0" }}
          >
            Get In Touch
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight mb-4">Start a Conversation</h2>
          <p className="text-[var(--text-secondary)] text-lg">Have a project in mind? We&apos;d love to hear about it.</p>
        </div>
        <form className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-12 skeleton" style={{ background: "rgba(255,255,255,0.05)", borderRadius: "8px" }} />
          ))}
          <div className="h-24 skeleton" style={{ background: "rgba(255,255,255,0.05)", borderRadius: "8px" }} />
          <div className="h-12 skeleton" style={{ background: "rgba(6, 92, 194, 0.1)", borderRadius: "8px" }} />
        </form>
      </div>
    </section>
  ),
});

const Footer = dynamic(() => import("@/components/Footer"), {
  ssr: false,
  loading: () => (
    <footer className="bg-[#0a0a0f] border-t border-white/5 py-12 section-spacer">
      <div className="max-w-screen-2xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="h-8 w-40 skeleton" style={{ background: "rgba(255,255,255,0.05)", borderRadius: "4px" }} />
          <div className="flex gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-8 w-48 skeleton" style={{ background: "rgba(255,255,255,0.05)", borderRadius: "4px" }} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  ),
});

export function BelowFoldSections() {
  return (
    <>
      <Testimonials />
      <div className="section-divider" aria-hidden="true" />
      <FAQ />
      <div className="section-divider" aria-hidden="true" />
      <Contact />
      <div className="section-divider" aria-hidden="true" />
      <Footer />
    </>
  );
}