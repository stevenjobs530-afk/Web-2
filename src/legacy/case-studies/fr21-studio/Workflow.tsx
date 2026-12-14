import { useEffect, useRef, useState } from "react";
import { Check, Inbox, PenTool, ScanEye } from "lucide-react";
import { still, story, type Language } from "./story";

const icons = [Inbox, PenTool, ScanEye, Check];

export default function Workflow({ lang }: { lang: Language }) {
  const t = story[lang];
  const track = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = track.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    function draw() {
      frame = 0;
      const steps = section.querySelectorAll("li");
      const first = steps[0].getBoundingClientRect();
      const last = steps[steps.length - 1].getBoundingClientRect();
      const start = first.top + first.height / 2;
      const distance = last.top + last.height / 2 - start;
      const mobile = matchMedia("(max-width: 760px)").matches;
      const centre = innerHeight * (mobile ? .72 : .5);
      const progress = Math.min(1, Math.max(0, (centre - start) / Math.max(1, distance)));
      setActive(Math.round(progress * (steps.length - 1)));
      if (motion.matches) return;
      // The cards drift in opposite arcs; the photo eases in slowly, like a camera move.
      section.style.setProperty("--rise", `${Math.sin(progress * Math.PI * 2) * 5}%`);
      section.style.setProperty("--drift", `${(1 - Math.cos(progress * Math.PI * 2)) * 3}%`);
      section.style.setProperty("--tilt", `${Math.sin(progress * Math.PI * 2) * 16}deg`);
      section.style.setProperty("--zoom", `${1.02 + progress * .07}`);
      section.style.setProperty("--pan", `${(progress - .5) * -3}%`);
    }

    function request() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    draw();
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
    };
  }, []);

  return (
    <section className="fr-flow" id="workflow" aria-label={t.workflow}>
      <div className="fr-wrap">
        <h2 className="fr-label">{t.workflow}</h2>
        <article ref={track}>
          <div className="fr-scene">
            <div className="fr-stage">
              <figure><img loading="lazy" src={still("vials-group")} alt={t.flowAlt} /></figure>
              {t.stages.map(([name], index) => {
                const Icon = icons[index];
                return (
                  <div className="fr-ticket" key={index} data-active={active === index} aria-hidden="true">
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
