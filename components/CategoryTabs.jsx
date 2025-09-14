// components/CategoryTabs.jsx
"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";

const tabs = [
  { key: "ai", label: "AI", icon: "🤖" },
  { key: "marketing", label: "MARKETING", icon: "📊" },
  { key: "quantri", label: "QUẢN TRỊ", icon: "⚙️" },
  { key: "seo", label: "SEO", icon: "🔍" },
  { key: "media", label: "MEDIA", icon: "🎬" },
];

export default function CategoryTabs({ activeTab, setActiveTab }) {
  const tabsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tab-btn",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: "back.out(1.7)" }
      );
    }, tabsRef);

    return () => ctx.revert();
  }, []);

  const handleTabClick = (tabKey) => {
    setActiveTab(tabKey);

    // Add click animation
    gsap.to(`.tab-btn[data-key="${tabKey}"]`, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut",
    });
  };

  return (
    <div ref={tabsRef} className="tabs-strip">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          data-key={tab.key}
          className={`tab-btn ${activeTab === tab.key ? "active" : ""} ${
            tab.key === "media" ? "media" : ""
          }`}
          onClick={() => handleTabClick(tab.key)}
        >
          <span className="icon">{tab.icon}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
