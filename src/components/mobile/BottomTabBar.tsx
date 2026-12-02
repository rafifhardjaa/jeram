"use client";

import { BookOpen, House, Images, Layers, Map, ScrollText } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "beranda", label: "Beranda", icon: House },
  { id: "kawasan", label: "Kawasan", icon: Layers },
  { id: "cerita", label: "Cerita", icon: ScrollText },
  { id: "galeri", label: "Galeri", icon: Images },
  { id: "peta", label: "Peta", icon: Map },
  { id: "kamus", label: "Kamus", icon: BookOpen },
];

export function BottomTabBar() {
  const [activeId, setActiveId] = useState("beranda");

  useEffect(() => {
    const elements = TABS.map((tab) => document.getElementById(tab.id)).filter(
      (element): element is HTMLElement => element !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Navigasi utama mobile"
      className="mobile-tabbar fixed left-1/2 z-50 flex w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 items-center gap-0.5 rounded-full border border-clay bg-paper p-1.5 shadow-float"
    >
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const active = activeId === tab.id;

        return (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            onClick={() => setActiveId(tab.id)}
            aria-current={active ? "location" : undefined}
            className={cn(
              "flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1.5 text-[9px] font-semibold transition",
              active ? "bg-ink text-paper" : "text-umber hover:bg-canvas",
            )}
          >
            <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
            <span>{tab.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
