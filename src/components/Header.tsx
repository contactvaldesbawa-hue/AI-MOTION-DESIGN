import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BRAND, CHECKOUT, LOGO, PRICE } from "../data/site";
import { Arrow } from "./ui";

/** Ordre identique à l'ordre réel des sections dans la page. */
export const NAV = [
  { id: "realisations", label: "Réalisations" },
  { id: "templates", label: "Templates" },
  { id: "formation", label: "Formation" },
  { id: "avis", label: "Avis" },
  { id: "freelance", label: "Freelance" },
  { id: "faq", label: "FAQ" },
];

export function Logo() {
  return (
    <a href="#accueil" className="logo" aria-label={`${BRAND} — accueil`}>
      <img className="limg" src={LOGO} alt={`Logo ${BRAND}`} width={38} height={38} />
      <span className="lw">
        <b>AI Motion</b>
        <span>&nbsp;Design</span>
      </span>
    </a>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [showPay, setShowPay] = useState(false);
  const linksRef = useRef<HTMLElement>(null);
  const [ind, setInd] = useState<{ x: number; w: number } | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setShowPay(y > 700);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? y / max : 0);
      let cur = "";
      for (const n of NAV) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = n.id;
      }
      const c = document.getElementById("contact");
      if (c && c.getBoundingClientRect().top < window.innerHeight * 0.5) cur = "";
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    const a = linksRef.current?.querySelector<HTMLAnchorElement>("a.on");
    setInd(a ? { x: a.offsetLeft, w: a.offsetWidth } : null);
  }, [active]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <div className="progress-top" style={{ transform: `scaleX(${progress})` }} />
      <header className={`nav ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
        <div className="nav-in">
          <Logo />
          <nav className="nav-links" ref={linksRef}>
            <span
              className="nav-ind"
              style={{ transform: `translateX(${ind?.x ?? 0}px)`, width: ind?.w ?? 0, opacity: ind ? 1 : 0 }}
            />
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? "on" : ""}>
                {n.label}
              </a>
            ))}
          </nav>
          <a className="btn btn-acc nav-cta" href={CHECKOUT} target="_blank" rel="noopener">
            Rejoindre la formation <Arrow />
          </a>
          <button className="burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
          </button>
        </div>
        <div className="mmenu" onClick={() => setOpen(false)}>
          <div className="mm-card" onClick={(e) => e.stopPropagation()}>
            <div className="mm-links">
              {NAV.map((n, i) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  className={active === n.id ? "on" : ""}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                >
                  {n.label} <i>↗</i>
                </a>
              ))}
            </div>
            <a className="btn btn-acc mm-cta" href={CHECKOUT} target="_blank" rel="noopener">
              Rejoindre la formation · {PRICE}
            </a>
            <a className="btn btn-ghost mm-cta" style={{ marginTop: 10 }} href="#contact" onClick={() => setOpen(false)}>
              Commander une vidéo
            </a>
          </div>
        </div>
      </header>
      <a className={`float-pay ${showPay ? "show" : ""}`} href={CHECKOUT} target="_blank" rel="noopener">
        Payer · {PRICE} <i>→</i>
      </a>
    </>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Logo />
            <div className="ftag">Des vidéos qui arrêtent le scroll.</div>
            <a className="btn btn-dark" href={CHECKOUT} target="_blank" rel="noopener">
              Rejoindre la formation <Arrow />
            </a>
          </div>
          <div>
            <h4>Navigation</h4>
            <ul>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Offres</h4>
            <ul>
              <li>
                <a href={CHECKOUT} target="_blank" rel="noopener">
                  Formation · {PRICE}
                </a>
              </li>
              <li>
                <a href="#freelance">Vidéo freelance</a>
              </li>
              <li>
                <a href="#templates">Templates</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href="#contact">Formulaire WhatsApp</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="fbot">
          <span>
            © {new Date().getFullYear()} {BRAND}
          </span>
          <span>Les résultats dépendent de la pratique et des démarches de chacun. Aucun revenu n’est garanti.</span>
        </div>
      </div>
      <div className="fgiant fgiant-brand" aria-hidden="true">
        AI Motion Design
      </div>
    </footer>
  );
}
