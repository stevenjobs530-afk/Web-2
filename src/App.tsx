import { useEffect, useLayoutEffect, useState } from "react";
import { flushSync } from "react-dom";
import { content, type Lang } from "./data/content";
import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { IdCard } from "./sections/IdCard";
import { Education } from "./sections/Education";
import { Honours } from "./sections/Honours";
import { Projects } from "./sections/Projects";
import { AiWorkflow } from "./sections/AiWorkflow";
import { Byd } from "./sections/Byd";
import { DingFang } from "./sections/DingFang";
import { Method } from "./sections/Method";
import { Experience } from "./sections/Experience";
import { Hubs } from "./sections/Hubs";
import { Contact } from "./sections/Contact";

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (fromUrl === "zh" || fromUrl === "en") return fromUrl;
  try {
    const saved = localStorage.getItem("web2-lang");
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // Storage can be unavailable (private mode); fall back to English.
  }
  return "en";
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t.meta.title.replace(/[\u200b\u2060]/g, "");
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
    try {
      localStorage.setItem("web2-lang", lang);
    } catch {
      // Ignore storage failures.
    }
  }, [lang, t]);

  // Returning from a detail page lands on its card (e.g. #project-uk-retail).
  // Scroll before the first paint, so the page never shows the top and then jumps;
  // keep it there while late content settles.
  useLayoutEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const land = () => {
      const target = document.getElementById(id);
      if (!target) return null;
      // Scroll-film cards (and the Apple film) only show their copy part-way through the scene:
      // land where the copy is fully open, not on an empty frame.
      const extra =
        id === "project-apple-app-store"
          ? target.offsetHeight - window.innerHeight
          : target.classList.contains("cinema")
            ? target.offsetHeight * 0.72 - window.innerHeight
            : -96;
      const top = target.getBoundingClientRect().top + window.scrollY + extra;
      window.scrollTo({ top, behavior: "auto" });
      return top;
    };
    if (land() === null) return;
    // Drop the #fragment so the browser does not run its own anchor scroll on top of ours.
    history.replaceState(history.state, "", location.pathname + location.search);
    // Late fonts and images can resize content above the card (and the browser's scroll
    // anchoring then shifts the page). Until the visitor touches anything, re-land in the
    // same frame (ResizeObserver runs before paint), so the card does not visibly move.
    let touched = false;
    const onTouch = () => {
      touched = true;
    };
    const inputs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    inputs.forEach((type) => window.addEventListener(type, onTouch, { passive: true, once: true }));
    const observer = new ResizeObserver(() => {
      if (!touched) land();
    });
    // Watch each section and its children: one block can shrink while another grows.
    document.querySelectorAll("main > *, main > * > *").forEach((el) => observer.observe(el));
    const stop = window.setTimeout(() => observer.disconnect(), 2500);
    return () => {
      observer.disconnect();
      window.clearTimeout(stop);
      inputs.forEach((type) => window.removeEventListener(type, onTouch));
    };
  }, []);

  // Language switch: a short crossfade of the page instead of an instant text swap.
  const toggleLanguage = () => {
    const next = lang === "en" ? "zh" : "en";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (arg: { update: () => void; types?: string[] } | (() => void)) => unknown;
    };
    if (!doc.startViewTransition) {
      setLang(next);
      return;
    }
    const update = () => flushSync(() => setLang(next));
    try {
      doc.startViewTransition({ update, types: [reduce ? "reduce" : "lang"] });
    } catch {
      // Older engines take only a callback.
      doc.startViewTransition(update);
    }
  };

  return (
    <>
      <a className="skip-link" href="#education">
        {lang === "zh" ? "跳到主要内容" : "Skip to content"}
      </a>
      <Nav t={t} onToggleLanguage={toggleLanguage} />
      <main className={lang === "zh" ? "lang-zh" : undefined}>
        <Hero t={t} />
        <IdCard t={t} />
        <Education t={t} />
        <Honours t={t} lang={lang} />
        <Projects t={t} lang={lang} />
        <AiWorkflow t={t} lang={lang} />
        <Byd t={t} lang={lang} />
        <DingFang t={t} lang={lang} />
        <Method t={t} />
        <Experience t={t} />
        <Hubs t={t} />
        <Contact t={t} />
      </main>
    </>
  );
}
