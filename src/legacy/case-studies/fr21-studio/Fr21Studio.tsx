import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import PortfolioBackLink from "../../components/portfolio-back-link";
import { still, story, type Language } from "./story";
import Workflow from "./Workflow";
import StudioDemo from "./StudioDemo";
import "./studio.scss";

export default function Fr21Studio({ initialLanguage }: { initialLanguage: Language }) {
  const [lang, setLang] = useState(initialLanguage);
  const t = story[lang];
  const back = `${import.meta.env.BASE_URL}?lang=${lang}#project-fr21-studio`;

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.description);
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(history.state, "", url);
  }, [lang, t]);

  return (
    <main className="fr21" lang={lang === "zh" ? "zh-CN" : "en"}>
      <PortfolioBackLink language={lang} ariaLabel={t.back} href={back} />
      <nav aria-label={t.nav}>
        {["workflow", "demo", "delivery"].map((id, i) => <a key={id} href={`#${id}`}>{t.links[i]}</a>)}
        <button onClick={() => setLang(lang === "zh" ? "en" : "zh")} aria-label={t.switch}>
          {lang === "zh" ? "EN" : "中文"}
        </button>
      </nav>
      <header className="fr-hero">
        <img src={still("vials-hero")} alt={t.heroAlt} fetchPriority="high" />
        <div className="fr-wrap">
          <h1>Fr21 <em>Studio</em></h1>
          <p>{t.intro}</p>
          <div className="fr-links">
            <a className="fr-primary" href="#demo">{t.tryDemo} <ArrowDown /></a>
            <a href="#workflow">{t.process} <ArrowDown /></a>
          </div>
          <div className="fr-meta"><span>{t.role}</span><span>{t.dates}</span></div>
        </div>
      </header>
      <section className="fr-wrap fr-section fr-split">
        <header><p className="fr-label">{t.context}</p><h2>{t.heading}</h2></header>
        <div className="fr-prose"><p>{t.client}</p><p>{t.problem}</p><p>{t.decision}</p></div>
      </section>
      <Workflow lang={lang} />
      <section className="fr-wrap fr-section" id="demo">
        <header className="fr-split">
          <div><p className="fr-label">{t.demo}</p><h2>{t.demoTitle}</h2></div>
          <p className="fr-prose">{t.guide}</p>
        </header>
        <StudioDemo lang={lang} />
      </section>
      <section className="fr-delivery" id="delivery">
        <div className="fr-wrap fr-section fr-split">
          <header><p className="fr-label">{t.delivery}</p><h2>{t.deliveryTitle}</h2></header>
          <div className="fr-prose">
            <p>{t.constraint}</p><p>{t.move}</p>
            <dl>{t.layers.map(([name, before, after]) => (
              <div key={name}><dt>{name}</dt><dd>{before}</dd><ArrowRight aria-hidden="true" /><dd>{after}</dd></div>
            ))}</dl>
          </div>
        </div>
      </section>
      <section className="fr-wrap fr-section fr-split">
        <header>
          <p className="fr-label">{t.build}</p><h2>{t.buildTitle}</h2>
          <p className="fr-prose">{t.ownership}</p>
        </header>
        <ol className="fr-timeline">
          {t.timeline.map(([date, text]) => <li key={date}><strong>{date}</strong><span>{text}</span></li>)}
        </ol>
      </section>
      <footer className="fr-wrap fr-links">
        <a href={back}><ArrowLeft />{t.back}</a><a href="#demo">{t.tryDemo}<ArrowRight /></a>
      </footer>
    </main>
  );
}
