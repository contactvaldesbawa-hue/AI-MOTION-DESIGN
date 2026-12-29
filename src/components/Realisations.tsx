import { useEffect, useRef, useState } from "react";
import { appItems, clientVideos, landscapeVideos, portraitVideos, socialShots } from "../data/site";
import { Embed, Lightbox, Reveal, VideoCard, Words } from "./ui";

const TABS = [
  { id: "r-clients", label: "Réalisations des clients" },
  { id: "r-vertical", label: "Vidéos 9:16" },
  { id: "r-paysage", label: "Vidéos 16:9" },
  { id: "r-apps", label: "Apps & SaaS" },
  { id: "r-social", label: "TikTok & YouTube" },
];

export function Realisations() {
  const [active, setActive] = useState(TABS[0].id);
  const [zoom, setZoom] = useState<{ src: string; label: string } | null>(null);
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      let cur = TABS[0].id;
      for (const t of TABS) {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) cur = t.id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const slide = (d: number) => strip.current?.scrollBy({ left: d * 420, behavior: "smooth" });

  return (
    <section className="sec" id="realisations">
      <div className="guides" />
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="chip">Portfolio</span>
          <Words a="Découvre" b="les réalisations." />
          <p className="lead">
            Réalisations de nos clients et apprenants, puis nos propres créations. Chaque vidéo est présentée dans son
            vrai format : verticale quand elle est verticale, horizontale quand elle est horizontale. Lance-la
            directement, avec le son.
          </p>
        </Reveal>

        <nav className="tabs" aria-label="Rubriques du portfolio">
          {TABS.map((t) => (
            <a key={t.id} href={`#${t.id}`} className={active === t.id ? "on" : ""}>
              {t.label}
            </a>
          ))}
        </nav>

        <div className="subhead first" id="r-clients">
          <span className="subnum">01</span>
          <div>
            <h3>Réalisations des clients</h3>
            <p>
              Des vidéos réalisées par nos clients et apprenants avec la méthode AI Motion Design : leurs vraies pubs,
              dans leur format d’origine.
            </p>
          </div>
        </div>
        <div className="vgrid v">
          {clientVideos.map((v, i) => (
            <Reveal key={v.id} delay={(i % 3) * 90}>
              <VideoCard v={v} />
            </Reveal>
          ))}
        </div>

        <div className="subhead" id="r-vertical">
          <span className="subnum">02</span>
          <div>
            <h3>Reels, TikTok & stories</h3>
            <p>Format vertical 9:16 : des pubs pensées pour le téléphone, à lire directement ici.</p>
          </div>
        </div>
        <div className="vgrid v">
          {portraitVideos.map((v, i) => (
            <Reveal key={v.id} delay={i * 90}>
              <VideoCard v={v} />
            </Reveal>
          ))}
        </div>

        <div className="subhead" id="r-paysage">
          <span className="subnum">03</span>
          <div>
            <h3>Pubs & vidéos en paysage</h3>
            <p>Format horizontal 16:9 : pubs de marques, présentations d’entreprises, avant / après et commerces locaux.</p>
          </div>
        </div>
        <div className="vgrid h">
          {landscapeVideos.map((v, i) => (
            <Reveal key={v.id} delay={(i % 2) * 90}>
              <VideoCard v={v} />
            </Reveal>
          ))}
        </div>

        <div className="subhead" id="r-apps">
          <span className="subnum">04</span>
          <div>
            <h3>Applications & SaaS</h3>
            <p>Jeux d’aventure, outils numériques et applications métier conçus avec l’IA.</p>
          </div>
        </div>
        <div className="apps">
          {appItems.map((a, i) => (
            <Reveal key={a.title} className="app" delay={(i % 2) * 90}>
              <div className="chrome">
                <i />
                <i />
                <i />
                <span>{a.title}</span>
              </div>
              {a.video && <Embed v={a.video} />}
              {a.image && (
                <div
                  className="media"
                  style={{ aspectRatio: `${a.image.w} / ${a.image.h}`, cursor: "zoom-in" }}
                  onClick={() => setZoom({ src: a.image!.src, label: a.title })}
                >
                  <img src={a.image.src} alt={`Aperçu : ${a.title}`} loading="lazy" />
                </div>
              )}
              <div className="app-body">
                <small className="k">{a.kind}</small>
                <h4>{a.title}</h4>
                <p>{a.desc}</p>
                {a.link && (
                  <a className="btn btn-dark" href={a.link.href} target="_blank" rel="noopener">
                    {a.link.label} ↗
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <div className="subhead" id="r-social">
          <span className="subnum">05</span>
          <div>
            <h3>TikTok & YouTube</h3>
            <p>10 exemples : un nouveau compte YouTube et des captures de TikTok et de monétisation. Chaque visuel s’affiche en entier.</p>
          </div>
        </div>
        <div className="strip-wrap">
          <div className="strip-nav">
            <button onClick={() => slide(-1)} aria-label="Précédent">←</button>
            <button onClick={() => slide(1)} aria-label="Suivant">→</button>
          </div>
          <div className="strip" ref={strip}>
            {socialShots.map((s) => (
              <button
                key={s.src}
                className="shot"
                style={{ aspectRatio: `${s.w} / ${s.h}` }}
                onClick={() => setZoom({ src: s.src, label: s.label })}
                aria-label={`Agrandir : ${s.label}`}
              >
                <img src={s.src} alt={s.label} loading="lazy" width={s.w} height={s.h} />
                <span className="lbl">{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        <a className="cta-band" href="#offres">
          <div>
            <h3>Ta marque, la prochaine ?</h3>
            <p>Apprends à faire ces vidéos toi-même, ou demande-moi de les réaliser.</p>
          </div>
          <span className="circ">↗</span>
        </a>
      </div>
      <Lightbox item={zoom} onClose={() => setZoom(null)} />
    </section>
  );
}
