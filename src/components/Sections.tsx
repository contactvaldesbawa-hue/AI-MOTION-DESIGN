import { useEffect, useState } from "react";
import {
  CHECKOUT,
  OLD_PRICE,
  PHOTO,
  PRICE,
  STATS,
  faq,
  payMethods,
  program,
  proofShots,
  services,
  testimonialVideo,
  trainingVertical,
  trainingVideo,
  waLink,
} from "../data/site";
import { Arrow, Counter, Lightbox, Reveal, VideoCard, Words } from "./ui";

/* ------------------------------ HERO ------------------------------ */
export function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="dots" />
      <span className="eyebrow">Formation AI Motion Design · Freelance IA</span>
      <h1>
        Des vidéos qui arrêtent le scroll.
        <span className="l2">
          Créées avec l’IA pour{" "}
          <span className="circled">
            vendre.
            <svg viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true">
              <path d="M40 20 C110 -6 270 0 292 46 C306 84 210 108 120 102 C40 96 4 76 10 50 C16 26 60 12 150 10" />
            </svg>
          </span>
        </span>
      </h1>
      <p className="sub">
        Apprends à créer des vidéos motion, des motion flyers et des sites animés avec ton téléphone, ou laisse-moi
        réaliser ta vidéo en freelance IA. Deux façons d’avancer : tu choisis la tienne.
      </p>
      <div className="ctas">
        <a className="btn btn-dark btn-lg" href={CHECKOUT} target="_blank" rel="noopener">
          Je veux la formation · {PRICE} <Arrow />
        </a>
        <a className="btn btn-ghost btn-lg" href="#contact">
          Commander ma vidéo (freelance IA)
        </a>
      </div>
      <p className="note">Paiement unique · sans abonnement · formation accessible sur téléphone</p>
      <div className="giant" aria-hidden="true">
        MOTION
      </div>
      <div className="hero-fade" />
    </section>
  );
}

/* ----------------------------- CHIFFRES ----------------------------- */
export function Stats() {
  return (
    <section className="sec" id="chiffres">
      <div className="guides" />
      <div className="wrap">
        <Reveal className="sec-head">
          <Words a="AI Motion Design" b="en quelques chiffres." />
          <p className="lead">
            Des vidéos faites avec l’IA, depuis un téléphone, une approche soignée et une attention portée à chaque
            détail.
          </p>
        </Reveal>
        <div className="bento">
          <Reveal className="b b-big">
            <div className="glow" />
            <h3>Ce que tu vas créer</h3>
            <p className="sub">Des vidéos motion, des affiches animées et des sites, avec l’IA.</p>
            <span className="pill p1" style={{ left: "8%", top: "34%", ["--r" as string]: "-6deg", animationDelay: "-1s" }}>Pubs motion</span>
            <span className="pill p2" style={{ left: "46%", top: "44%", ["--r" as string]: "5deg", animationDelay: "-3s" }}>Motion flyers</span>
            <span className="pill p3" style={{ left: "14%", top: "58%", ["--r" as string]: "4deg", animationDelay: "-2s" }}>Reels & TikTok</span>
            <span className="pill p5" style={{ left: "50%", top: "68%", ["--r" as string]: "-5deg", animationDelay: "-4s" }}>Sites animés</span>
            <span className="pill p4" style={{ left: "10%", top: "80%", ["--r" as string]: "-3deg", animationDelay: "-5s" }}>Apps & SaaS</span>
            <span className="pill p2" style={{ left: "52%", top: "86%", ["--r" as string]: "3deg", animationDelay: "-2.5s" }}>Voix off & sons</span>
          </Reveal>
          <Reveal className="b b-num b-acc" delay={80}>
            <div className="n"><Counter to={21} suffix="+" /></div>
            <div className="lbl">commandes clients</div>
          </Reveal>
          <Reveal className="b b-num" delay={160}>
            <div className="spark">✦</div>
            <div className="ringd" />
            <div className="n"><Counter to={150} /></div>
            <div className="lbl">vidéos réalisées cette semaine</div>
          </Reveal>
          <Reveal className="b b-num" delay={240}>
            <div className="ringd" />
            <div className="n"><Counter to={34} suffix="+" /></div>
            <div className="lbl">apprenants en une seule journée</div>
          </Reveal>
          <Reveal className="b b-num b-dark" delay={320}>
            <div className="n" style={{ fontSize: "clamp(32px,3.4vw,46px)" }}>
              <Counter to={STATS.dayRevenue} />
              <small> F</small>
            </div>
            <div className="lbl">FCFA réalisés uniquement cette semaine</div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- SERVICES ----------------------------- */
export function Services() {
  const desc = (i: number) => (
    <div className="cell desc">
      <p>{services[i].d}</p>
      <a className="circ-btn" href="#contact" aria-label={`Demander : ${services[i].t}`}>
        ↗
      </a>
    </div>
  );
  const arch = (i: number, down = false, dark = false) => (
    <div className={`cell arch ${down ? "down" : ""} ${dark ? "dark" : ""}`}>
      <span className="ico">{services[i].i}</span>
      <h3>{services[i].t}</h3>
    </div>
  );
  return (
    <section id="services" style={{ paddingBottom: 130 }}>
      <div className="svc-box">
        <div className="dots" />
        <Reveal className="sec-head">
          <Words a="Des vidéos" b="adaptées à tes objectifs." />
          <p className="lead" style={{ color: "#554c78" }}>
            Du contenu qui allie esthétique, clarté et efficacité, pour que chaque seconde travaille pour ta marque.
          </p>
        </Reveal>
        <Reveal className="svc-grid">
          {arch(0)}
          {desc(1)}
          {arch(1, false, true)}
          {desc(2)}
          {desc(0)}
          {arch(2, true)}
          {desc(3)}
          {arch(3, true)}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ OFFRES ------------------------------ */
export function Offers() {
  return (
    <section className="sec" id="offres" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="chip">Deux offres</span>
          <Words a="Apprends à le faire," b="ou fais-le faire." />
          <p className="lead">
            Tu veux devenir autonome et gagner avec la vidéo IA, ou tu as juste besoin d’une vidéo prête à publier ?
            Choisis ton chemin.
          </p>
        </Reveal>
        <div className="offers">
          <Reveal className="offer learn">
            <span className="tag">Formation</span>
            <h3>AI Motion Design : crée et gagne avec l’IA</h3>
            <div className="price">
              {PRICE}
              <small>paiement unique</small>
            </div>
            <ul>
              <li><i>✓</i>Vidéos motion, motion flyers et sites animés, depuis ton téléphone</li>
              <li><i>✓</i>Bibliothèque de templates et plus de {STATS.resourcesLabel} ressources</li>
              <li><i>✓</i>Prospection, portfolio, premiers clients + aide sur WhatsApp</li>
            </ul>
            <div className="foot">
              <a className="btn btn-white btn-lg" href={CHECKOUT} target="_blank" rel="noopener">
                Payer et rejoindre <Arrow />
              </a>
              <a className="btn btn-line btn-lg" href="#formation">
                Voir le programme
              </a>
            </div>
          </Reveal>
          <Reveal className="offer free" delay={120}>
            <span className="tag">Service freelance IA</span>
            <h3>Je réalise ta vidéo pour toi</h3>
            <div className="price">
              Sur devis
              <small>tarif accessible</small>
            </div>
            <ul>
              <li><i>✓</i>Pub motion, reel, flyer animé ou page de vente</li>
              <li><i>✓</i>Format vertical 9:16 et horizontal 16:9</li>
              <li><i>✓</i>Livraison le jour même, 2 jours maximum selon le nombre de commandes en cours</li>
              <li><i>✓</i>Un seul interlocuteur, de l’idée à la livraison</li>
            </ul>
            <div className="foot">
              <a className="btn btn-dark btn-lg" href="#contact">
                Demander un devis <Arrow />
              </a>
              <a className="btn btn-ghost btn-lg" href="#realisations">
                Voir mes réalisations
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- FORMATION ----------------------------- */
function useCycle() {
  const [ms, setMs] = useState(0);
  useEffect(() => {
    const tick = () => setMs(172800000 - (Date.now() % 172800000));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  const s = Math.floor(ms / 1000);
  return { h: Math.floor(s / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}
const pad = (n: number) => String(n).padStart(2, "0");

export function Formation() {
  const cd = useCycle();
  const [open, setOpen] = useState(0);
  return (
    <section className="sec" id="formation">
      <div className="guides" />
      <div className="wrap">
        <div className="form-top">
          <Reveal>
            <span className="chip">Formation · AI Motion Design</span>
            <Words a="Apprends à créer et à gagner" b="avec l’IA." />
            <p className="lead">
              Une formation pas à pas, même si tu débutes : vidéos motion, motion flyers et sites animés, créés depuis
              ton téléphone, sans abonnement ni outil professionnel.
            </p>
            <ul className="checks">
              <li><i>✓</i>Les bases, puis vidéos pub complètes, flyers animés et sites web</li>
              <li><i>✓</i>Bibliothèque de templates à copier directement dans ton IA</li>
              <li><i>✓</i>Prospection, portfolio et premiers clients (10 000 à 50 000 FCFA et plus selon l’offre)</li>
              <li><i>✓</i>Canal WhatsApp d’aide, livre offert et programme d’affiliation</li>
            </ul>
          </Reveal>
          <Reveal className="pcard" delay={120}>
            <img className="plogo" src="https://ik.imagekit.io/ufov4j4ys/Logo%20AI%20Motion%20Design.jpeg?updatedAt=1797364035114" alt="Logo AI Motion Design" width={64} height={64} />
            <div className="pname">AI Motion Design</div>
            <div className="pprice">{PRICE}</div>
            <div className="psub">Paiement unique · accès à la formation · sans abonnement</div>
            <div className="cdl">Cycle de 48 heures</div>
            <div className="cd" aria-label="Temps restant dans le cycle">
              <div><b>{pad(cd.h)}</b><span>heures</span></div>
              <div><b>{pad(cd.m)}</b><span>min</span></div>
              <div><b>{pad(cd.s)}</b><span>sec</span></div>
            </div>
            <a className="btn btn-white btn-lg" href={CHECKOUT} target="_blank" rel="noopener">
              Payer · {PRICE} <Arrow />
            </a>
            <div className="pays">
              {payMethods.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="why">
          <div className="why-head">
            <span className="chip">Mise à jour</span>
            <h3>
              Pourquoi le prix est-il passé de {OLD_PRICE} à {PRICE} ?
            </h3>
          </div>
          <div className="why-grid">
            <div className="why-txt">
              <p>
                Tout simplement parce que la formation a bénéficié de <b>nombreuses mises à jour</b> ! 🚀
              </p>
              <p>
                Plus de <b>{STATS.resourcesLabel} ressources supplémentaires</b> ont été ajoutées : templates, vidéos,
                prompts, modèles et bien d’autres ressources pour développer tes compétences avec l’IA.
              </p>
              <p>Et ce n’est pas tout !</p>
              <ul>
                <li>
                  <span>🔥</span>Tu reçois également mes vidéos pour les utiliser et constituer ton propre portfolio.
                </li>
                <li>
                  <span>🔥</span>Tu as aussi l’opportunité de rejoindre l’une des plus grandes communautés francophones
                  d’Afrique dédiées à la maîtrise et à la création avec l’intelligence artificielle.
                </li>
              </ul>
              <p className="why-warn">
                Mais attention ! Le prix risque encore d’augmenter. Alors, si tu souhaites profiter du tarif actuel, ne
                tarde pas trop ! 🚀
              </p>
            </div>
            <div className="why-nums">
              <div className="wn">
                <b>
                  {OLD_PRICE.replace(" FCFA", "")} <i>→</i> {PRICE.replace(" FCFA", "")}
                </b>
                <span>FCFA · nouveau prix</span>
              </div>
              <div className="wn">
                <b>+{STATS.resourcesLabel}</b>
                <span>ressources ajoutées</span>
              </div>
              <div className="wn">
                <b>Portfolio</b>
                <span>nos vidéos offertes pour démarrer</span>
              </div>
              <div className="wn">
                <b>Communauté</b>
                <span>francophone d’Afrique</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="vids">
          <Reveal>
            <VideoCard v={trainingVideo} />
          </Reveal>
          <Reveal delay={100}>
            <VideoCard v={trainingVertical} />
          </Reveal>
        </div>

        <div className="prog" id="programme">
          <Reveal>
            <h3>Le programme, module par module</h3>
          </Reveal>
          <div style={{ marginTop: 40 }}>
            {program.map((m, i) => (
              <div key={m.title} className={`mod ${open === i ? "open" : ""}`}>
                <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  <span className="mn">{m.n}</span>
                  <span className="mt">{m.title}</span>
                  <span className="pm">+</span>
                </button>
                <div className="ans">
                  <div>
                    <p>{m.text}</p>
                    <ul>
                      {m.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bonus">
          {[
            ["🧩", "Templates à copier", `Une bibliothèque de templates et plus de ${STATS.resourcesLabel} ressources à envoyer à ton IA.`],
            ["💬", "Canal WhatsApp", "De l’aide si tu bloques, et un espace pour trouver tes premiers clients."],
            ["📖", "Livre offert", "« Pourquoi tes clients disent NON et comment leur faire dire OUI »."],
            ["🤝", "Affiliation", "Recommande l’offre avec des supports de vente prêts à l’emploi (conditions à vérifier)."],
          ].map(([ic, t, d]) => (
            <Reveal key={t}>
              <span className="bi">{ic}</span>
              <b>{t}</b>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal style={{ textAlign: "center", marginTop: 56 }}>
          <a className="btn btn-dark btn-lg" href={CHECKOUT} target="_blank" rel="noopener">
            Rejoindre AI Motion Design · {PRICE} <Arrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------- TÉMOIGNAGES & ACCOMPAGNEMENT -------------------- */
export function Proof() {
  const [zoom, setZoom] = useState<{ src: string; label: string } | null>(null);
  return (
    <section id="avis" style={{ paddingBottom: 130 }}>
      <div className="proof-sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="chip">Témoignages & accompagnement</span>
            <Words a="Leurs expériences" b="avec la formation." />
            <p className="lead">Une expérience en vidéo et des échanges réels sur l’accompagnement.</p>
          </Reveal>
          <div className="pvids solo">
            <Reveal>
              <VideoCard v={testimonialVideo} />
            </Reveal>
          </div>
          <h3 className="sub">Preuves d’accompagnement</h3>
          <div className="pshots">
            {proofShots.map((s) => (
              <button
                key={s.src}
                className="pshot"
                onClick={() => setZoom({ src: s.src, label: s.label })}
                style={{ aspectRatio: `${s.w} / ${s.h}` }}
                aria-label={`Agrandir : ${s.label}`}
              >
                <img src={s.src} alt={s.label} loading="lazy" width={s.w} height={s.h} />
                <span className="lbl">{s.label}</span>
              </button>
            ))}
          </div>
          <div className="rate">
            <div><b>34+</b></div>
            <div>
              <span className="s">★★★★★</span>
              <small>apprenants ont rejoint AI Motion Design en une journée</small>
            </div>
          </div>
        </div>
      </div>
      <Lightbox item={zoom} onClose={() => setZoom(null)} />
    </section>
  );
}

/* ------------- SERVICE FREELANCE (contenu inchangé, à ne pas modifier) ------------- */
export function Freelance() {
  return (
    <section className="sec" id="freelance">
      <div className="guides" />
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="chip">Service freelance</span>
          <Words a="Tu m’expliques ton projet," b="je réalise ta vidéo." />
          <p className="lead">
            Pas le temps d’apprendre ? Je m’occupe de tes vidéos : pubs motion, reels, motion flyers ou pages de vente.
            Un prix accessible, une proposition claire, plusieurs clients déjà accompagnés.
          </p>
        </Reveal>
        <div className="f3">
          {[
            ["✦", "Prix accessible", "Le tarif s’adapte à ton projet, au nombre de formats et à ton budget. Tu reçois une proposition claire avant de démarrer."],
            ["▣", "Tous les formats", "Vertical 9:16 pour TikTok, Reels et statuts. Horizontal 16:9 pour YouTube, sites et présentations."],
            ["⚡", "Livraison rapide", "Les créations IA vont vite : tu reçois ta vidéo prête à publier, avec les retouches nécessaires."],
          ].map(([ic, t, d], i) => (
            <Reveal key={t} delay={i * 90}>
              <div className="fi">{ic}</div>
              <b>{t}</b>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
        <div className="steps">
          {[
            ["01", "Le brief", "Tu me dis ce que tu vends, à qui, et où tu veux diffuser."],
            ["02", "L’idée & le script", "Je te propose un angle qui accroche et le texte de la vidéo."],
            ["03", "La création", "Animation, voix off, sons et sous-titres, réalisés avec l’IA."],
            ["04", "La livraison", "Tu reçois la vidéo au bon format, prête à publier."],
          ].map(([n, t, d]) => (
            <Reveal key={n}>
              <em>{n}</em>
              <b>{t}</b>
              <span>{d}</span>
            </Reveal>
          ))}
        </div>
        <Reveal style={{ textAlign: "center", marginTop: 60 }}>
          <a className="btn btn-dark btn-lg" href="#contact">
            Demander un devis <Arrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------- QUI SUIS-JE ? (contenu inchangé, à ne pas modifier) ------------- */
export function About() {
  return (
    <section className="sec" id="apropos">
      <div className="guides" />
      <div className="wrap">
        <div className="about-grid">
          <Reveal className="av">
            <div className="av-ring" />
            <div className="av-panel">
              <img src={PHOTO} alt="Valdes Marco Bawa, motion designer" loading="lazy" width={1024} height={1024} />
            </div>
            <div className="av-badge b1">
              <div><b>21+</b><span>commandes clients</span></div>
            </div>
            <div className="av-badge b2">
              <div><b>34+</b><span>apprenants en 1 jour</span></div>
            </div>
            <div className="av-sig">Valdes</div>
          </Reveal>
          <Reveal className="about-txt" delay={100}>
            <span className="chip">Qui suis-je ?</span>
            <Words a="Moi, c’est Valdes Marco." b="Je transforme tes idées en vidéos qui vendent." />
            <p>
              Je suis motion designer et formateur. Je crée des vidéos publicitaires, des motion flyers et des sites
              animés avec l’IA, depuis un simple téléphone, en quelques heures et sans abonnement ni outil
              professionnel.
            </p>
            <p>
              J’ai travaillé avec des marques, des commerçants et des entrepreneurs, et j’ai formé des apprenants à
              faire la même chose pour eux-mêmes ou pour leurs propres clients.
            </p>
            <div className="tools">
              {["IA générative", "Gemini", "Claude", "Codex", "Veo 3", "Systeme.io", "Motion design", "TikTok & YouTube"].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- FAQ -------------------------------- */
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec" id="faq" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="chip">FAQ</span>
          <Words a="Tu as encore" b="des questions ?" />
          <p className="lead">Des réponses pour les étudiants, salariés, commerçants, artisans, créateurs et débutants.</p>
        </Reveal>
        <div className="faq">
          {faq.map((f, i) => (
            <div key={f.q} className={`qa ${open === i ? "open" : ""}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{f.q}</span>
                <span className="pm">+</span>
              </button>
              <div className="ans">
                <div>
                  <p>{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ CONTACT ------------------------------ */
const projectTypes = ["Pub motion", "Reel / TikTok", "Motion flyer", "Page de vente / site", "Application", "Autre"];

export function Contact() {
  const [name, setName] = useState("");
  const [type, setType] = useState(projectTypes[0]);
  const [msg, setMsg] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Bonjour, je suis ${name || "[mon nom]"}. Je souhaite une vidéo / un projet : ${type}.\n${msg}`;
    window.open(waLink(text), "_blank", "noopener");
  };
  return (
    <section id="contact" className="contact">
      <div className="dots" />
      <Words a="Parlons de ta" b="prochaine vidéo." />
      <p className="sub">Raconte-moi ton projet. Je te réponds sur WhatsApp avec une idée et un prix accessible.</p>
      <form className="cform" onSubmit={submit}>
        <div className="field">
          <label htmlFor="n">Ton nom</label>
          <input id="n" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ton prénom et ton nom" />
        </div>
        <div className="field">
          <label htmlFor="t">Type de projet</label>
          <select id="t" value={type} onChange={(e) => setType(e.target.value)}>
            {projectTypes.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="m">Ton projet</label>
          <textarea id="m" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Ce que tu vends, à qui, format souhaité (9:16 ou 16:9)…" />
        </div>
        <button className="btn send" type="submit">
          Envoyer sur WhatsApp <i>→</i>
        </button>
        <p className="wa-note">Ça ouvre WhatsApp avec ton message déjà écrit.</p>
      </form>
      <p className="alt-cta">
        Tu préfères apprendre à le faire toi-même ?{" "}
        <a href={CHECKOUT} target="_blank" rel="noopener">
          Rejoindre la formation · {PRICE} <Arrow />
        </a>
      </p>
    </section>
  );
}
