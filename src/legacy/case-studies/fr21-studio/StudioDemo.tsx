import { useRef, useState } from "react";
import { ArrowLeft, Check, ChevronRight, Columns2, LockKeyhole, RotateCcw } from "lucide-react";
import { dateLabel, labels, samples, type Sample } from "./samples";
import { photo, type Language } from "./story";
import "./demo.scss";

type Part = "images" | "copy";
type Decision = "review" | "approved" | "revise";
type Review = { version: number; decision: Decision };
type Note = { part: Part; version: number } & (
  | { sample: "first" | "manual" | "design" | "shorter" }
  | { text: string }
);
type PostState = Record<Part, Review> & { notes: Note[] };

function initialPosts(): PostState[] {
  return samples.map(post => ({
    images: { version: 2, decision: post.id === 4 ? "approved" : "review" },
    // The first post opens mid-revision. Only the vendor can see its new draft.
    copy: post.id === 1 ? { version: 1, decision: "revise" } : { version: 2, decision: "review" },
    notes: [{ part: "copy", version: 1, sample: "first" }],
  }));
}

function status({ images, copy }: PostState): Decision {
  if (images.decision === "approved" && copy.decision === "approved") return "approved";
  if (images.decision === "revise" || (copy.version > 1 && copy.decision === "revise")) return "revise";
  return "review";
}

function Version({ post, part, lang, version }: { post: Sample; part: Part; lang: Language; version: number }) {
  const product = post[lang];
  return part === "copy" ? (
    <p className="fd-caption">{product.copy[version - 1]}</p>
  ) : (
    <figure className={`fd-poster fd-v${version}`}>
      <img src={photo(post.id)} alt={product.alt} />
      {version > 1 && <figcaption><small>{labels[lang].caption}</small>{product.name}</figcaption>}
    </figure>
  );
}

type ReviewProps = {
  lang: Language;
  post: Sample;
  state: PostState;
  update: (next: PostState) => void;
  close: () => void;
};

function PostReview({ lang, post, state, update, close }: ReviewProps) {
  const t = labels[lang];
  const [part, setPart] = useState<Part>("images");
  const [vendor, setVendor] = useState(false);
  const [compare, setCompare] = useState(false);
  const [suggest, setSuggest] = useState(false);
  const [comment, setComment] = useState("");
  const review = state[part];
  const requested = review.decision === "revise";
  const nextReady = requested && review.version < 3;
  const pending = nextReady && part === "copy";
  const visibleVersion = review.version + (vendor && pending ? 1 : 0);
  const feedback = review.version === 3 ? "manual" : part === "images" ? "design" : "shorter";
  const [date, channel] = dateLabel(post, lang);

  function select(next: Part, desk = false) {
    setPart(next);
    setVendor(desk);
    setCompare(false);
    setSuggest(false);
    setComment("");
  }

  function decide(decision: Decision, version = review.version) {
    const notes: Note[] = decision === "revise"
      ? [...state.notes, { part, version, sample: feedback }]
      : state.notes;
    update({ ...state, [part]: { version, decision }, notes });
    setSuggest(false);
  }

  function release() {
    decide("review", review.version + 1);
    setVendor(false);
    setCompare(true);
  }

  return (
    <>
      <div className="fd-bar">
        <button className="fd-link" onClick={close}><ArrowLeft />{t.calendar}</button>
        <span>{date} · {channel}</span>
      </div>
      <div className="fd-heading">
        <h3>{post[lang].name}</h3>
        <div className="fd-toggle">
          <button aria-pressed={!vendor} onClick={() => select(part)}>{t.client}</button>
          <button aria-pressed={vendor} onClick={() => select("copy", true)}>{t.vendor}</button>
        </div>
      </div>
      <div className="fd-workspace">
        <div className="fd-editor">
          {!vendor && <div className="fd-tabs">
            {(["images", "copy"] as const).map(key => (
              <button key={key} aria-pressed={key === part} onClick={() => select(key)}>
                {t[key]} {state[key].decision === "approved" && <Check aria-label={t.approved} />}
                {key === "copy" && state.copy.decision === "revise" && state.copy.version < 3 && <LockKeyhole aria-label={t.pending} />}
              </button>
            ))}
          </div>}
          <div className="fd-bar">
            <strong>
              {vendor && pending ? t.ai : t[part]} · v{visibleVersion}
            </strong>
            {visibleVersion > 1 && <button className="fd-link" aria-pressed={compare} onClick={() => setCompare(!compare)}>
              <Columns2 />{compare ? t.hide : t.compare}
            </button>}
          </div>
          <div className="fd-versions">
            {(compare ? [1, visibleVersion] : [visibleVersion]).map(v => (
              <div key={v}>
                {compare && <small>v{v} · {v === 1 ? t.original : t.latest}</small>}
                <Version post={post} part={part} lang={lang} version={v} />
              </div>
            ))}
          </div>
          <div className="fd-actions" aria-live="polite">
            {pending ? (
              <>
                <strong><LockKeyhole />{t.ai} · {t.pending}</strong>
                <p>{t.hidden}</p>
                <button className="fd-solid" onClick={vendor ? release : () => select("copy", true)}>
                  {vendor ? t.confirm : t.open}<ChevronRight />
                </button>
              </>
            ) : nextReady ? (
              <><p>{t.wait}</p><button className="fd-solid" onClick={release}>{t.show}<ChevronRight /></button></>
            ) : requested ? <p>{t.sent}</p> : vendor ? <p>{t.confirmed} · v{review.version}</p> : suggest ? (
              <>
                <strong>{t.sample}</strong><p>{t[feedback]}</p>
                <button className="fd-solid" onClick={() => decide("revise")}>{t.apply}</button>
                <button onClick={() => setSuggest(false)}>{t.cancel}</button>
              </>
            ) : (
              <>
                <p>{part === "copy" && t.confirmed + " · "}{t[review.decision]} · v{review.version}</p>
                <button className="fd-solid" disabled={review.decision === "approved"} onClick={() => decide("approved")}>
                  <Check />{review.decision === "approved" ? t.approved : t.approve}
                </button>
                <button onClick={() => setSuggest(true)}>{t.changes}</button>
              </>
            )}
          </div>
        </div>
        <aside>
          <h4>{t.board} · {channel}</h4>
          <div className="fd-notes" aria-live="polite">
            {state.notes.map((note, i) => (
              <div key={i}>
                <small>{t.client} · {t[note.part]} v{note.version}</small>
                <p>{"sample" in note ? t[note.sample] : note.text}</p>
              </div>
            ))}
          </div>
          {!vendor && <form onSubmit={event => {
            event.preventDefault();
            if (!comment.trim()) return;
            update({ ...state, notes: [...state.notes, { part, version: review.version, text: comment.trim() }] });
            setComment("");
          }}>
            <input aria-label={t.add} placeholder={t.add} value={comment} maxLength={240} onChange={e => setComment(e.target.value)} />
            <button className="fd-solid" disabled={!comment.trim()}>{t.save}</button>
          </form>}
        </aside>
      </div>
    </>
  );
}

export default function StudioDemo({ lang }: { lang: Language }) {
  const t = labels[lang];
  const [posts, setPosts] = useState(initialPosts);
  const [selected, setSelected] = useState<number | null>(null);
  const frame = useRef<HTMLDivElement>(null);

  function open(index: number | null) {
    setSelected(index);
    frame.current?.focus({ preventScroll: true });
    frame.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }

  return (
    <div className="fr-demo" role="region" aria-label={t.demo} tabIndex={-1} ref={frame}>
      <div className="fd-top">
        <strong>Fr21 <i>Studio</i></strong>
        <span>{t.demo}</span>
        <button className="fd-link" onClick={() => { setPosts(initialPosts()); open(null); }}><RotateCcw />{t.reset}</button>
      </div>
      {selected === null ? (
        <>
          <div className="fd-heading"><h3>{t.calendar}</h3><span>{t.month}</span></div>
          <p>{t.start}</p>
          <div className="fd-calendar">
            {samples.map((post, i) => {
              const decision = status(posts[i]);
              const [date, channel] = dateLabel(post, lang);
              return (
                <button key={post.id} onClick={() => open(i)}>
                  <img src={photo(post.id)} alt="" loading="lazy" />
                  <span className="fd-date">{date}</span>
                  <span className="fd-channel">{channel}</span>
                  <strong>{post[lang].name}</strong>
                  <span className="fd-status" data-approved={decision === "approved"}>{t[decision]}</span>
                  <ChevronRight />
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <PostReview lang={lang} post={samples[selected]} state={posts[selected]} close={() => open(null)}
          update={next => setPosts(posts.map((prev, i) => i === selected ? next : prev))} />
      )}
      <p className="fd-foot">{t.local}</p>
    </div>
  );
}
