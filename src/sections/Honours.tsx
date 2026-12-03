import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { honours, type Content, type Lang } from "../data/content";
import { Reveal, SectionHead, asset, cx, ease, easeExpand } from "../components/primitives";

export function Honours({ t, lang }: { t: Content; lang: Lang }) {
  const h = t.honours;
  const items = honours[lang];
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const openedFrom = useRef<Element | null>(null);
  const figureRef = useRef<HTMLElement | null>(null);
  const swapped = useRef(false);
  const reduceMotion = useReducedMotion();

  const frameOf = (index: number) =>
    trackRef.current?.querySelectorAll(".honour-wrap")[index]?.querySelector(".honour__frame") ?? null;

  const openAt = (index: number) => {
    openedFrom.current = frameOf(index);
    swapped.current = false;
    setOpen(index);
  };

  // Close: shrink back into the card of the picture now shown, then let the backdrop fade.
  const close = useCallback(() => {
    const figure = figureRef.current;
    const flip = !reduceMotion && open !== null ? flipFrom(frameOf(open), figure) : null;
    if (figure) {
      const caption = figure.querySelector("figcaption");
      if (caption) void animate(caption, { opacity: 0 }, { duration: 0.12 });
      void animate(
        figure,
        flip ? { x: flip.x, y: flip.y, scale: flip.scale, opacity: 0.6 } : { opacity: 0, scale: 0.96 },
        { duration: flip ? 0.45 : 0.25, ease: easeExpand },
      );
    }
    (openedFrom.current as HTMLElement | null)?.closest("button")?.focus({ preventScroll: true });
    setOpen(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, reduceMotion]);

  const [current, setCurrent] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });

  const centreOn = useCallback((index: number, behavior: ScrollBehavior = "smooth") => {
    const track = trackRef.current;
    const card = track?.querySelectorAll<HTMLElement>(".honour-wrap")[index];
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft + card.offsetWidth / 2 - track.clientWidth / 2, behavior });
  }, []);

  // Open centred on the middle of the shelf so both sides carry weight.
  useEffect(() => {
    const middle = Math.floor((items.length - 1) / 2);
    const frame = requestAnimationFrame(() => centreOn(middle, "auto"));
    return () => cancelAnimationFrame(frame);
  }, [centreOn, items.length]);

  const syncCurrent = () => {
    const track = trackRef.current;
    if (!track) return;
    const centre = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    track.querySelectorAll<HTMLElement>(".honour-wrap").forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft + card.offsetWidth / 2 - centre);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    setCurrent(best);
  };

  // Mouse drag to scroll; touch devices already swipe natively.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !trackRef.current) return;
    drag.current = { active: true, startX: event.clientX, startScroll: trackRef.current.scrollLeft, moved: 0 };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!drag.current.active || !track) return;
    const delta = event.clientX - drag.current.startX;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(delta));
    if (drag.current.moved > 6 && !dragging) setDragging(true);
    track.scrollLeft = drag.current.startScroll - delta;
  };
  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    if (dragging) {
      setDragging(false);
      syncCurrent();
      requestAnimationFrame(() => {
        const track = trackRef.current;
        if (!track) return;
        const cards = track.querySelectorAll<HTMLElement>(".honour-wrap");
        const centre = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        cards.forEach((card, index) => {
          if (Math.abs(card.offsetLeft + card.offsetWidth / 2 - centre) < Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - centre)) best = index;
        });
        centreOn(best);
      });
    }
  };

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") {
        swapped.current = true;
        setOpen((i) => (i === null ? i : (i + 1) % items.length));
      }
      if (event.key === "ArrowLeft") {
        swapped.current = true;
        setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length, close]);

  const shown = open === null ? null : items[open];

  return (
    <section id="honours" className="section section--band">
      <div className="shell">
        <SectionHead number={h.number} label={h.label} title={h.title} italic={h.italic} summary={h.summary} align="center" />
      </div>

      <div className="shelf">
        <div
          ref={trackRef}
          className={cx("honours-track", dragging && "is-dragging")}
          aria-label={h.title}
          onScroll={syncCurrent}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
        >
          {items.map((item, index) => (
            <Reveal key={item.image} delay={index * 0.05} className="honour-wrap">
              <button
                type="button"
                className={cx("honour", index === current && "is-current")}
                onClick={() => (index === current ? openAt(index) : centreOn(index))}
                onPointerEnter={() => {
                  if (index === current) new Image().src = asset(`achievements/${item.image}.webp`);
                }}
                aria-label={`${index === current ? h.open : h.goTo}: ${item.title}`}
              >
                <span className="honour__frame">
                  <img src={asset(`achievements/thumbs/${item.image}.webp`)} alt="" loading="lazy" draggable={false} />
                </span>
                <span className="mono-label mt-5 block">{item.label}</span>
                <span className="honour__title">{item.title}</span>
                <span className="honour__detail">{item.detail}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="shelf__controls">
        <button type="button" className="round-btn" onClick={() => centreOn(Math.max(0, current - 1))} aria-label={h.prev} disabled={current === 0}>
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <div className="shelf__dots">
          {items.map((item, index) => (
            <button
              key={item.image}
              type="button"
              className={cx("shelf__dot", index === current && "is-current")}
              onClick={() => centreOn(index)}
              aria-label={`${h.goTo} ${index + 1}`}
              aria-current={index === current ? "true" : undefined}
            />
          ))}
        </div>
        <button type="button" className="round-btn" onClick={() => centreOn(Math.min(items.length - 1, current + 1))} aria-label={h.next} disabled={current === items.length - 1}>
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
      <p className="shelf__hint">{h.hint}</p>

      <AnimatePresence>
        {shown ? (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={shown.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.1 } }}
            transition={{ duration: 0.3 }}
            onClick={close}
          >
            <LightboxFigure card={openedFrom.current} figureRef={figureRef} onClick={(event) => event.stopPropagation()}>
              <motion.img
                key={shown.image}
                src={asset(`achievements/${shown.image}.webp`)}
                alt={shown.title}
                initial={swapped.current ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease }}
              />
              <figcaption>
                <span className="font-semibold text-white">{shown.title}</span>
                <span className="text-white/60"> · {shown.detail}</span>
              </figcaption>
            </LightboxFigure>
            <button type="button" className="lightbox__close" onClick={close} aria-label={h.close}>
              <X className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              aria-label={h.prev}
              onClick={(event) => {
                event.stopPropagation();
                swapped.current = true;
                setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
              }}
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              aria-label={h.next}
              onClick={(event) => {
                event.stopPropagation();
                swapped.current = true;
                setOpen((i) => (i === null ? i : (i + 1) % items.length));
              }}
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

type Flip = { x: number; y: number; scale: number };

/** Where the card's picture sits relative to the open figure, as a transform (FLIP). */
function flipFrom(card: Element | null | undefined, figure: HTMLElement | null): Flip | null {
  if (!card || !figure) return null;
  const from = card.getBoundingClientRect();
  const to = (figure.querySelector("img") ?? figure).getBoundingClientRect();
  const visible = from.right > 0 && from.left < window.innerWidth && from.bottom > 0 && from.top < window.innerHeight;
  if (!visible || to.width < 40 || from.width < 10) return null;
  const figureBox = figure.getBoundingClientRect();
  const scale = from.width / to.width;
  // Scale is about the figure's centre; move so the image centre lands on the card centre.
  const imgCx = to.left + to.width / 2 - (figureBox.left + figureBox.width / 2);
  const imgCy = to.top + to.height / 2 - (figureBox.top + figureBox.height / 2);
  return {
    x: from.left + from.width / 2 - (figureBox.left + figureBox.width / 2) - imgCx * scale,
    y: from.top + from.height / 2 - (figureBox.top + figureBox.height / 2) - imgCy * scale,
    scale,
  };
}

/** The open honour: grows out of its card on open; arrows swap pictures with a short fade. */
function LightboxFigure({
  card,
  figureRef,
  children,
  onClick,
}: {
  card: Element | null;
  figureRef: React.RefObject<HTMLElement | null>;
  children: ReactNode;
  onClick: (event: React.MouseEvent) => void;
}) {
  const reduce = useReducedMotion();
  useLayoutEffect(() => {
    const el = figureRef.current;
    if (!el || reduce) return;
    const img = el.querySelector("img");
    const caption = el.querySelector("figcaption");
    let cancelled = false;
    // Hold the figure invisible until the picture has a size, so the open path is measured right.
    el.style.opacity = "0";
    const ready = img && !img.complete ? Promise.race([img.decode().catch(() => undefined), new Promise((r) => setTimeout(r, 250))]) : Promise.resolve();
    void ready.then(() => {
      if (cancelled) return;
      const flip = flipFrom(card, el);
      // Put the first frame in place synchronously; the animation loop starts on the next frame.
      el.style.transform = flip ? `translate(${flip.x}px, ${flip.y}px) scale(${flip.scale})` : "translateY(12px) scale(0.96)";
      el.style.opacity = flip ? "0.4" : "0";
      if (caption && flip) caption.style.opacity = "0";
      if (!flip) {
        void animate(el, { opacity: [0, 1], scale: [0.96, 1], y: [12, 0] }, { duration: 0.4, ease: easeExpand });
        return;
      }
      void animate(el, { x: [flip.x, 0], y: [flip.y, 0], scale: [flip.scale, 1], opacity: [0.4, 1] }, { duration: 0.55, ease: easeExpand });
      // Caption belongs only to the open state: it appears once the picture is mostly open.
      if (caption) void animate(caption, { opacity: [0, 1] }, { duration: 0.25, delay: 0.3 });
    });
    return () => {
      cancelled = true;
    };
    // Run once per open; picture changes inside the lightbox use the keyed fade below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <motion.figure ref={figureRef as React.RefObject<HTMLElement>} className="lightbox__figure" onClick={onClick}>
      {children}
    </motion.figure>
  );
}
