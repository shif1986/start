import { useEffect, useRef, type ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Navigation from "./navigation/Navigation";
import { applyPageMetadata, resolvePageMetadata } from "../lib/page-metadata";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const metadata = resolvePageMetadata(pathname);
    applyPageMetadata(metadata, import.meta.env.VITE_PUBLIC_SITE_URL);
  }, [pathname]);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const animationFrames = new Set<number>();
    const pendingElements = new Set<HTMLElement>();
    let revealIndex = 0;

    const collectTextElements = () => {
      const semanticSelector = "h1, h2, h3, h4, h5, h6, p, li, blockquote, figcaption, label, dt, dd, small, legend, th, td, a, button";
      const semanticElements = Array.from(main.querySelectorAll<HTMLElement>(semanticSelector));
      const directTextElements = Array.from(main.querySelectorAll<HTMLElement>("*"))
        .filter((element) => {
          if (["SCRIPT", "STYLE", "SVG", "PATH", "INPUT", "TEXTAREA", "SELECT", "OPTION"].includes(element.tagName)) return false;
          if (element.closest(semanticSelector)) return false;
          if (element.getAttribute("aria-hidden") === "true") return false;
          return Array.from(element.childNodes).some((node) => node.nodeType === Node.TEXT_NODE && Boolean(node.textContent?.trim()));
        });
      return [...new Set([...semanticElements, ...directTextElements])];
    };

    const registerNewElements = () => {
      const elements = collectTextElements().filter((element) => !element.closest("[data-no-scroll-reveal]") && !element.hasAttribute("data-scroll-reveal"));

      elements.forEach((element, index) => {
        element.dataset.scrollReveal = "";
        element.style.setProperty("--reveal-delay", `${((revealIndex + index) % 7) * 75}ms`);
        pendingElements.add(element);
      });
      revealIndex += elements.length;
      main.dataset.scrollRevealReady = "true";
      const animationFrame = window.requestAnimationFrame(() => {
        animationFrames.delete(animationFrame);
        revealVisibleElements();
      });
      animationFrames.add(animationFrame);
    };

    const revealVisibleElements = () => {
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      pendingElements.forEach((element) => {
        if (!element.isConnected) {
          pendingElements.delete(element);
          return;
        }
        const rect = element.getBoundingClientRect();
        if (rect.bottom <= 0 || rect.top >= viewportHeight * 0.94) return;
        element.classList.add("is-visible");
        pendingElements.delete(element);
      });
    };

    registerNewElements();
    const mutationObserver = new MutationObserver(registerNewElements);
    mutationObserver.observe(main, { childList: true, subtree: true });
    window.addEventListener("scroll", revealVisibleElements, { passive: true });
    window.addEventListener("resize", revealVisibleElements);

    return () => {
      animationFrames.forEach((animationFrame) => window.cancelAnimationFrame(animationFrame));
      pendingElements.clear();
      delete main.dataset.scrollRevealReady;
      mutationObserver.disconnect();
      window.removeEventListener("scroll", revealVisibleElements);
      window.removeEventListener("resize", revealVisibleElements);
    };
  }, [pathname]);

  return (
    <div
      data-app-content
      className="mx-auto min-h-screen  px-[30px] pt-3 pb-6 max-sm:px-3"
    >
      <Navigation />

      <main ref={mainRef} className="pt-3.5">
        {children}
      </main>

      <footer className="relative mt-8 overflow-hidden rounded-3xl border border-start-cream/15 bg-start-cream/[.09] p-[clamp(14px,1.8vw,22px)] shadow-[0_20px_55px_rgba(0,0,0,.16)] backdrop-blur-xl">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex items-center justify-center">
            <img
              src="/logo-start-couleur-616.png"
              alt="START Réseau Chrétien"
              width="616"
              height="314"
              loading="lazy"
              className="h-auto w-40 max-sm:w-36"
            />
          </div>
          <nav
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium tracking-[.01em] text-start-cream/70"
            aria-label="Ressources du pied de page"
          >
            <NavLink to="/contact" className="transition hover:text-start-gold">Contact</NavLink>
            <NavLink to="/categories" className="transition hover:text-start-gold">Catégories</NavLink>
            <NavLink to="/don" className="transition hover:text-start-gold">Faire un don</NavLink>
            <NavLink to="/contact" className="transition hover:text-start-gold">Support</NavLink>
            <NavLink to="/signaler-un-contenu" className="transition hover:text-start-gold">Signaler un contenu</NavLink>
          </nav>
        </div>

        <div className="mt-3 flex items-center justify-between gap-4 border-t border-start-cream/10 pt-3 text-[.68rem] text-start-cream/55 max-md:flex-col max-md:text-center">
          <span>© 2027 START Réseau Chrétien</span>
          <nav
            className="flex flex-wrap justify-center gap-x-4 gap-y-2"
            aria-label="Informations juridiques du pied de page"
          >
            <NavLink
              to="/mentions-legales"
              className="transition hover:text-start-gold"
            >
              Mentions légales
            </NavLink>
            <NavLink
              to="/confidentialite"
              className="transition hover:text-start-gold"
            >
              Confidentialité
            </NavLink>
            <NavLink
              to="/conditions-utilisation"
              className="transition hover:text-start-gold"
            >
              CGU
            </NavLink>
            <NavLink
              to="/conditions-abonnement"
              className="transition hover:text-start-gold"
            >
              Conditions d’abonnement
            </NavLink>
            <NavLink to="/cookies" className="transition hover:text-start-gold">
              Cookies
            </NavLink>
          </nav>
        </div>
      </footer>
    </div>
  );
}
