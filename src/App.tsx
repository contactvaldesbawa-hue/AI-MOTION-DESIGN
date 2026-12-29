import { useEffect } from "react";
import { Footer, Header } from "./components/Header";
import { Realisations } from "./components/Realisations";
import { About, Contact, Faq, Formation, Freelance, Hero, Offers, Proof, Services, Stats } from "./components/Sections";
import { Templates } from "./components/Templates";

/** Défilement fiable vers une section (corrige aussi le décalage dû aux contenus qui chargent). */
function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = () => el.getBoundingClientRect().top + window.scrollY - 76;
  window.scrollTo({ top: top(), behavior: "smooth" });
  window.setTimeout(() => {
    const diff = el.getBoundingClientRect().top - 76;
    if (Math.abs(diff) > 12) window.scrollTo({ top: top(), behavior: "smooth" });
  }, 750);
}

export default function App() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      if (!id) return;
      if (document.getElementById(id)) {
        e.preventDefault();
        history.replaceState(null, "", `#${id}`);
        scrollToId(id);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Offers />
        <Realisations />
        <Templates />
        <Formation />
        <Proof />
        <Freelance />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
