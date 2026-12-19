"use client";

import { useState, useRef, useEffect } from "react";

const techItems = [
  { name: "PHP", category: "languages", icon: "php" },
  { name: "Java", category: "languages", icon: "java" },
  { name: "Python", category: "languages", icon: "python" },
  { name: ".NET", category: "languages", icon: "dot-net" },
  { name: "JavaScript", category: "languages", icon: "javascript" },
  { name: "TypeScript", category: "languages", icon: "typescript" },
  { name: "C#", category: "languages", icon: "csharp" },
  { name: "React", category: "fullstack", icon: "react" },
  { name: "Node.js", category: "fullstack", icon: "nodejs" },
  { name: "Vue.js", category: "fullstack", icon: "vuejs" },
  { name: "Angular", category: "fullstack", icon: "angular" },
  { name: "Flutter", category: "mobile", icon: "flutter" },
  { name: "React Native", category: "mobile", icon: "react" },
  { name: "Kotlin", category: "mobile", icon: "kotlin" },
  { name: "Swift", category: "mobile", icon: "swift" },
  { name: "WordPress", category: "cms", icon: "wordpress" },
  { name: "Shopify", category: "cms", icon: "shopify" },
  { name: "WooCommerce", category: "cms", icon: "woocommerce" },
  { name: "Magento", category: "cms", icon: "magento" },
  { name: "AWS", category: "infra", icon: "amazonwebservices" },
  { name: "Azure", category: "infra", icon: "azure" },
  { name: "Docker", category: "infra", icon: "docker" },
  { name: "Kubernetes", category: "infra", icon: "kubernetes" },
  { name: "Terraform", category: "infra", icon: "terraform" },
  { name: "GraphQL", category: "infra", icon: "graphql" },
  { name: "MongoDB", category: "infra", icon: "mongodb" },
  { name: "PostgreSQL", category: "infra", icon: "postgresql" },
  { name: "Cyber Security", category: "security", icon: "linux" },
  { name: "Network Security", category: "security", icon: "bash" },
];

const categoryColors: Record<string, string> = {
  languages: "#065cc2",
  fullstack: "#7c3aed",
  mobile: "#0d9488",
  cms: "#f59e0b",
  infra: "#ec4899",
  security: "#ef4444",
};

const tabs = [
  { label: "Languages", filter: "languages" },
  { label: "Full-Stack", filter: "fullstack" },
  { label: "Mobile", filter: "mobile" },
  { label: "E-commerce & CMS", filter: "cms" },
  { label: "Infrastructure", filter: "infra" },
  { label: "Security", filter: "security" },
];

export default function TechStack() {
  const [activeTab, setActiveTab] = useState("languages");
  const [hovered, setHovered] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const filtered = techItems.filter((t) => t.category === activeTab);
  const activeColor = categoryColors[activeTab] || "#065cc2";

  return (
    <section id="tech" className="py-24 bg-[#111118] section-spacer">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <div className={`text-center mb-12 ${visible ? "animate-fade-in-up" : "opacity-0"}`}>
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ background: `rgba(6, 92, 194, 0.1)`, color: "#2b7de0" }}
          >
            Technologies
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight mb-4">Our Tech Stack</h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
            We work with a wide range of cutting-edge technologies to deliver the best solutions for
            your needs.
          </p>
        </div>

        <div className="relative z-10 flex gap-2.5 justify-center mb-10 flex-wrap">
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab.filter}
              onClick={() => setActiveTab(tab.filter)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all focus-visible ${
                activeTab === tab.filter
                  ? "text-white shadow-lg"
                  : "bg-[#1a1a2e] border border-white/5 text-[var(--text-muted)] hover:border-current hover:text-white"
              }`}
              style={
                activeTab === tab.filter
                  ? {
                      background: `linear-gradient(135deg, ${categoryColors[tab.filter]}, ${categoryColors[tab.filter]}dd)`,
                      boxShadow: `0 8px 24px ${categoryColors[tab.filter]}40`,
                    }
                  : {}
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filtered.map((tech, i) => {
            const isLoaded = loadedImages.has(tech.name);
            return (
              <div
                key={tech.name}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="rounded-xl p-4 text-center cursor-pointer transition-all duration-500 group focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-[#111118]"
                style={{
                  background:
                    hovered === i
                      ? "rgba(20, 20, 30, 0.7)"
                      : "rgba(20, 20, 30, 0.4)",
                  backdropFilter: "blur(12px)",
                  border:
                    hovered === i
                      ? `1px solid ${activeColor}40`
                      : "1px solid rgba(255, 255, 255, 0.05)",
                  transform:
                    hovered === i ? "translateY(-8px)" : "translateY(0)",
                  boxShadow:
                    hovered === i
                      ? `0 25px 50px ${activeColor}20, 0 0 0 1px ${activeColor}30, inset 0 1px 0 rgba(255, 255, 255, 0.05)`
                      : "0 4px 16px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.03)",
                }}
                tabIndex={0}
              >
                <div
                  className="w-9 h-9 mx-auto mb-2 flex items-center justify-center rounded-lg transition-all duration-500 relative"
                  style={{
                    background: isLoaded
                      ? `rgba(255, 255, 255, 0.05)`
                      : "rgba(255, 255, 255, 0.05)",
                    transform: hovered === i ? "scale(1.15)" : "scale(1)",
                    borderColor: hovered === i ? `${activeColor}40` : "transparent",
                    borderWidth: hovered === i ? "1px" : "0",
                    borderStyle: "solid",
                  }}
                >
                  {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center skeleton">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="animate-spin" style={{ color: activeColor }}>
                        <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                        <path d="M12 2a10 10 0 0 1 10 10" strokeOpacity="1" />
                      </svg>
                    </div>
                  )}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${tech.icon}/${tech.icon}-original.svg`}
                    alt={tech.name}
                    className={`w-4.5 h-4.5 transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"}`}
                    loading="lazy"
                    onLoad={() => setLoadedImages((prev) => new Set(prev).add(tech.name))}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      setLoadedImages((prev) => new Set(prev).add(tech.name));
                    }}
                  />
                </div>
                <span className="text-xs font-semibold transition-colors duration-300" style={{
                  color: hovered === i ? activeColor : "white",
                }}>
                  {tech.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
