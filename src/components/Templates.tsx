import { useEffect, useMemo, useState } from "react";
import {
  CHECKOUT,
  PRICE,
  STATS,
  packCategories,
  packs,
  previews,
  resources,
  templateCats,
  templates,
  typeLabels,
  type TemplateItem,
} from "../data/site";
import { Arrow, PreviewMedia, Reveal, Words } from "./ui";

const GRADS = [
  ["#7c3aed", "#312e81"],
  ["#a855f7", "#be185d"],
  ["#4f46e5", "#0ea5e9"],
  ["#6d28d9", "#db2777"],
  ["#2563eb", "#7c3aed"],
  ["#9333ea", "#1e1b4b"],
];

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function buildPrompt(t: TemplateItem) {
  const site = t.kind === "site";
  const intro = site
    ? `Tu es un développeur front-end et motion designer senior. Crée un site web complet (HTML, CSS, JavaScript, animations au scroll) : « ${t.title} ».`
    : `Tu es un motion designer senior. Crée une vidéo motion design animée en code (HTML/CSS/JS, GSAP ou Remotion) : « ${t.title} ».`;
  const res = site
    ? "Type : site responsive (mobile d’abord)."
    : `Format : ${t.format} (${t.format === "9:16" ? "1080×1920" : t.format === "16:9" ? "1920×1080" : "1080×1080"}) · durée : ${t.dur} · 30 images/s.`;
  return [
    intro,
    "",
    `Objectif : ${t.desc}`,
    res,
    `Style : ${t.style}`,
    "Palette : [couleur principale] · [couleur secondaire] · [couleur du texte]. Police : [nom de la police].",
    "",
    "SCÈNES (dans cet ordre) :",
    ...t.scenes.map((s, i) => `${i + 1}. ${s}`),
  ].join("\n");
}

function Mock({ kind }: { kind: string }) {
  switch (kind) {
    case "title":
      return <div className="mk mk-title"><span>Titre</span></div>;
    case "cards":
      return <div className="mk mk-cards"><i /><i /><i /></div>;
    case "counter":
      return <div className="mk mk-counter"><span>4 500</span></div>;
    case "bars":
      return <div className="mk mk-bars"><i /><i /><i /><i /></div>;
    case "phone":
      return <div className="mk mk-phone"><b><i /><i /><i /></b></div>;
    case "split":
      return <div className="mk mk-split"><i /></div>;
    case "ring":
      return <div className="mk mk-ring"><i /><i /><i /></div>;
    case "list":
      return <div className="mk mk-list"><i /><i /><i /><i /></div>;
    case "site":
      return <div className="mk mk-site"><em /><div><i /><i /><i /><i /><i /></div></div>;
    default:
      return null;
  }
}

type Tab = "packs" | "prompts" | "lib";

export function Templates() {
  const [tab, setTab] = useState<Tab>("packs");
  const [locked, setLocked] = useState<string | null>(null);

  // packs
  const [packCat, setPackCat] = useState("all");
  const shownPacks = packs.filter((p) => packCat === "all" || p.cat === packCat);

  // prompts
  const [pcat, setPcat] = useState("Tous");
  const [pq, setPq] = useState("");
  const shownPrompts = useMemo(
    () =>
      templates.filter(
        (t) =>
          (pcat === "Tous" || t.cat === pcat) &&
          (pq.trim() === "" || norm(t.title + t.desc + t.cat).includes(norm(pq.trim())))
      ),
    [pcat, pq]
  );

  // library
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");
  const [sec, setSec] = useState<"all" | "pop" | "other">("all");
  const [page, setPage] = useState(1);
  const PAGE = 12;
  const filtered = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    return resources.filter((r) => {
      if (type !== "all" && r.ty !== type) return false;
      if (sec === "pop" && !r.pop) return false;
      if (sec === "other" && r.pop) return false;
      if (!words.length) return true;
      const hay = norm(`${r.t} ${r.d} ${typeLabels[r.ty]?.label ?? ""}`);
      return words.every((w) => hay.includes(w));
    });
  }, [q, type, sec]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const slice = filtered.slice((page - 1) * PAGE, page * PAGE);
  useEffect(() => setPage(1), [q, type, sec]);

  useEffect(() => {
    if (!locked) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setLocked(null);
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [locked]);

  const imgPool = previews.filter((p) => p.ty === "image");
  const popularCount = resources.filter((r) => r.pop).length;

  const CopyBtn = ({ title }: { title: string }) => (
    <button className="btn copybtn" onClick={() => setLocked(title)}>
      Copier <i>⧉</i>
    </button>
  );

  return (
    <section id="templates" style={{ paddingBottom: 130 }}>
      <div className="tpl-sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="chip">Inclus dans la formation</span>
            <Words a="Templates & ressources" b="à copier dans ton IA." />
            <p className="lead">
              Plus de {STATS.resourcesLabel} ressources : templates, vidéos, prompts et modèles prêts à l’emploi. Tu
              regardes l’aperçu, tu copies, tu colles dans ton IA, tu remplaces tes textes et tes couleurs : l’IA sait
              exactement ce qu’elle doit faire.
            </p>
          </Reveal>

          <div className="lib-stats">
            <div><b>{STATS.resourcesLabel}</b><span>ressources dans la formation</span></div>
            <div><b>{templates.length}</b><span>templates prompts prêts à copier</span></div>
            <div><b>{packs.length}</b><span>packs à thème</span></div>
            <div><b>{popularCount}</b><span>ressources « les plus utilisées »</span></div>
          </div>

          <div className="gal-head">
            <div>
              <span className="k">Galerie</span>
              <h3>Aperçus en direct</h3>
            </div>
            <p>Regarde les animations avant de copier le template correspondant.</p>
          </div>
          <div className="gal">
            {previews.map((p) => (
              <div key={p.f} className="gitem">
                <PreviewMedia file={p.f} type={p.ty} alt={p.t} />
                <span className="lbl">{p.ty === "video" ? "▶ " : ""}{p.t}</span>
              </div>
            ))}
          </div>

          <div className="vtabs" role="tablist">
            {([
              ["packs", `Packs (${packs.length})`],
              ["prompts", `Templates prompts (${templates.length})`],
              ["lib", `Bibliothèque (${STATS.resourcesLabel})`],
            ] as [Tab, string][]).map(([id, label]) => (
              <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? "on" : ""} onClick={() => setTab(id)}>
                {label}
              </button>
            ))}
          </div>

          {/* ------------------------------ PACKS ------------------------------ */}
          {tab === "packs" && (
            <>
              <div className="tpl-tools">
                <div className="fchips">
                  <button className={packCat === "all" ? "on" : ""} onClick={() => setPackCat("all")}>Tous</button>
                  {Object.entries(packCategories).map(([id, label]) => (
                    <button key={id} className={packCat === id ? "on" : ""} onClick={() => setPackCat(id)}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="tcount" style={{ marginTop: 18 }}>
                {shownPacks.length} pack{shownPacks.length > 1 ? "s" : ""}
              </p>
              <div className="tgrid">
                {shownPacks.map((p) => (
                  <article className="tpl" key={p.t}>
                    <div className="tpv real">
                      <PreviewMedia file={p.m} type={p.mt} alt={`Aperçu : ${p.t}`} />
                      <span className="fmt">{p.c}</span>
                      <span className="dur">{p.mt === "video" ? "▶ Vidéo" : "Aperçu"}</span>
                    </div>
                    <div className="tbody">
                      <small>{packCategories[p.cat]}</small>
                      <h4>{p.t}</h4>
                      <p>{p.d}</p>
                      <CopyBtn title={p.t} />
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* ----------------------------- PROMPTS ----------------------------- */}
          {tab === "prompts" && (
            <>
              <div className="tpl-tools">
                <div className="fchips">
                  {templateCats.map((c) => (
                    <button key={c} className={pcat === c ? "on" : ""} onClick={() => setPcat(c)}>
                      {c}
                    </button>
                  ))}
                </div>
                <input className="search" placeholder="Rechercher un template…" value={pq} onChange={(e) => setPq(e.target.value)} aria-label="Rechercher un template" />
              </div>
              <p className="tcount" style={{ marginTop: 18 }}>
                {shownPrompts.length} template{shownPrompts.length > 1 ? "s" : ""}
              </p>
              <div className="tgrid">
                {shownPrompts.map((t, i) => {
                  const [c1, c2] = GRADS[i % GRADS.length];
                  return (
                    <article className="tpl" key={t.id}>
                      <div className="tpv" style={{ ["--c1" as string]: c1, ["--c2" as string]: c2 }}>
                        <div className="dots" />
                        <span className="fmt">{t.format}</span>
                        <span className="dur">{t.dur}</span>
                        <Mock kind={t.kind} />
                      </div>
                      <div className="tbody">
                        <small>{t.cat}</small>
                        <h4>{t.title}</h4>
                        <p>{t.desc}</p>
                        <div className="pbox" aria-hidden="true">
                          {buildPrompt(t).slice(0, 260)}
                          <span className="lock">🔒 Prompt complet réservé aux membres</span>
                        </div>
                        <CopyBtn title={t.title} />
                      </div>
                    </article>
                  );
                })}
                {shownPrompts.length === 0 && <p className="empty">Aucun template ne correspond à ta recherche.</p>}
              </div>
            </>
          )}

          {/* ---------------------------- BIBLIOTHÈQUE ---------------------------- */}
          {tab === "lib" && (
            <>
              <div className="tpl-tools">
                <div className="fchips">
                  <button className={type === "all" ? "on" : ""} onClick={() => setType("all")}>Tous les types</button>
                  {Object.entries(typeLabels).map(([id, t]) => (
                    <button key={id} className={type === id ? "on" : ""} onClick={() => setType(id)}>
                      {t.label}
                    </button>
                  ))}
                </div>
                <input className="search" placeholder="Ex. restaurant motion vidéo" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Rechercher une ressource" />
              </div>
              <div className="tpl-tools" style={{ marginTop: 12 }}>
                <div className="fchips">
                  <button className={sec === "all" ? "on" : ""} onClick={() => setSec("all")}>Toutes</button>
                  <button className={sec === "pop" ? "on" : ""} onClick={() => setSec("pop")}>Les plus utilisées ({popularCount})</button>
                  <button className={sec === "other" ? "on" : ""} onClick={() => setSec("other")}>Autres ressources ({resources.length - popularCount})</button>
                </div>
              </div>
              <p className="tcount" style={{ marginTop: 18 }}>
                {filtered.length} ressource{filtered.length > 1 ? "s" : ""} affichée{filtered.length > 1 ? "s" : ""} · le catalogue complet de {STATS.resourcesLabel} ressources est débloqué avec la formation
              </p>
              <div className="tgrid">
                {slice.map((r, i) => {
                  const tl = typeLabels[r.ty];
                  const [c1, c2] = GRADS[(page * 3 + i) % GRADS.length];
                  const pv = imgPool[(r.id.charCodeAt(r.id.length - 1) + i) % imgPool.length];
                  return (
                    <article className="tpl" key={r.id}>
                      <div className={`tpv ${r.pop ? "real" : "sm"}`} style={{ ["--c1" as string]: c1, ["--c2" as string]: c2 }}>
                        {r.pop ? (
                          <PreviewMedia file={pv.f} type="image" alt={`Aperçu : ${r.t}`} />
                        ) : (
                          <>
                            <div className="dots" />
                            <span className="rcode">{tl?.code}</span>
                          </>
                        )}
                        <span className="fmt">{tl?.label}</span>
                        <span className="dur">{r.pop ? "Populaire" : r.id}</span>
                      </div>
                      <div className="tbody">
                        <small>{r.pop ? "Les plus utilisées" : "Autres ressources"}</small>
                        <h4>{r.t}</h4>
                        <p>{r.d}</p>
                        <CopyBtn title={r.t} />
                      </div>
                    </article>
                  );
                })}
                {filtered.length === 0 && (
                  <p className="empty">
                    Aucune ressource ne correspond.{" "}
                    <button className="tiny" onClick={() => { setQ(""); setType("all"); setSec("all"); }}>Réinitialiser</button>
                  </p>
                )}
              </div>
              {pages > 1 && (
                <div className="pager">
                  <button disabled={page === 1} onClick={() => setPage(page - 1)}>← Précédent</button>
                  <span>Page {page} / {pages}</span>
                  <button disabled={page === pages} onClick={() => setPage(page + 1)}>Suivant →</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {locked && (
        <div className="modal" onClick={() => setLocked(null)} role="dialog" aria-modal="true" aria-label="Accès réservé">
          <div className="mbox" onClick={(e) => e.stopPropagation()}>
            <button className="mx" onClick={() => setLocked(null)} aria-label="Fermer">✕</button>
            <div className="lockbig">🔒</div>
            <h3>Paie pour copier ce template</h3>
            <p>
              <b>« {locked} »</b> et toutes les autres ressources ({STATS.resourcesLabel}) sont réservés aux membres de
              la formation AI Motion Design. Paie pour débloquer, puis copie chaque template et envoie-le à ton IA.
            </p>
            <div className="mprice">
              {PRICE}
              <small>paiement unique · sans abonnement</small>
            </div>
            <a className="btn btn-acc btn-lg" href={CHECKOUT} target="_blank" rel="noopener">
              Payer et débloquer les templates <Arrow />
            </a>
            <button className="tiny" onClick={() => setLocked(null)}>Plus tard</button>
          </div>
        </div>
      )}
    </section>
  );
}
