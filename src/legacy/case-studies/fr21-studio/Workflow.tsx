import { useEffect, useRef, useState } from "react";
import { Check, Inbox, PenTool, ScanEye } from "lucide-react";
import { photo, story, type Language } from "./story";

const icons = [Inbox, PenTool, ScanEye, Check];

export default function Workflow({ lang }: { lang: Language }) {
  const t = story[lang];
  const track = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const section = track.current!;
    const surface = canvas.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let bottle: ReturnType<typeof import("./bottle").createBottle> | undefined;
    let frame = 0;
    let near = false;
    let disposed = false;
    let loading = false;
    let failed = false;

    function fallback() {
      cancelAnimationFrame(frame);
      frame = 0;
      bottle?.dispose();
      bottle = undefined;
      setActive(null);
    }

    function draw() {
      frame = 0;
      if (!bottle || !near) return;
      const steps = section.querySelectorAll("li");
      const first = steps[0].getBoundingClientRect();
      const last = steps[steps.length - 1].getBoundingClientRect();
      const start = first.top + first.height / 2;
      const distance = last.top + last.height / 2 - start;
      const mobile = window.matchMedia("(max-width: 760px)").matches;
      const centre = window.innerHeight * (mobile ? .72 : .5);
      const progress = Math.min(1, Math.max(0, (centre - start) / Math.max(1, distance)));
      // The two columns of cards move in opposite arcs around the bottle.
      section.style.setProperty("--rise", `${Math.sin(progress * Math.PI * 2) * 5}%`);
      section.style.setProperty("--drift", `${(1 - Math.cos(progress * Math.PI * 2)) * 3}%`);
      section.style.setProperty("--tilt", `${Math.sin(progress * Math.PI * 2) * 16}deg`);
      setActive(Math.round(progress * (steps.length - 1)));
      bottle.draw(progress);
    }

    function requestDraw() {
      if (near && bottle && !frame) frame = requestAnimationFrame(draw);
    }

    async function prepare() {
      if (motion.matches) return fallback();
      if (bottle) return requestDraw();
      if (loading || !near || failed) return;
      const context = surface.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
      if (!context) return;
      loading = true;
      try {
        const { createBottle } = await import("./bottle");
        if (disposed || motion.matches || failed) return;
        bottle = createBottle(surface, context);
        draw();
      } catch {
        lost();
      } finally {
        loading = false;
      }
    }

    function lost() {
      failed = true;
      fallback();
    }

    const observer = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near) void prepare();
    }, { rootMargin: "400px" });
    observer.observe(section);
    const resize = new ResizeObserver(requestDraw);
    resize.observe(section);
    resize.observe(surface);
    surface.addEventListener("webglcontextlost", lost);
    motion.addEventListener("change", prepare);
    window.addEventListener("scroll", requestDraw, { passive: true });
    window.addEventListener("resize", requestDraw);
    return () => {
      disposed = true;
      observer.disconnect();
      resize.disconnect();
      surface.removeEventListener("webglcontextlost", lost);
      motion.removeEventListener("change", prepare);
      window.removeEventListener("scroll", requestDraw);
      window.removeEventListener("resize", requestDraw);
      cancelAnimationFrame(frame);
      bottle?.dispose();
    };
  }, []);

  return (
    <section className="fr-flow" id="workflow" aria-label={t.workflow}>
      <div className="fr-wrap">
        <h2 className="fr-label">{t.workflow}</h2>
        <article ref={track}>
          <div className="fr-scene" aria-hidden="true">
            <div className="fr-stage">
              {active === null && <img loading="lazy" src={photo(1)} alt="" />}
              <canvas ref={canvas} style={{ visibility: active === null ? "hidden" : "visible" }} />
              {t.stages.map(([name], index) => {
                const Icon = icons[index];
                return (
                  <div className="fr-ticket" key={index} data-active={active === index}>
                    <Icon /><span>0{index + 1}</span>{name}
                  </div>
                );
              })}
            </div>
          </div>
          <ol>
            {t.stages.map(([name, description], index) => (
              <li key={index}>
                <span className="fr-label">0{index + 1} / 04</span>
                <h3>{name}</h3>
                <p className="fr-prose">{description}</p>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}
