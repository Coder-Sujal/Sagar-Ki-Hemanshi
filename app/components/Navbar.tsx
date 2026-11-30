"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useIntroDone } from "./intro";
import { getLenis, scrollToSection } from "./SmoothScroll";

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "ceremonies", label: "Ceremonies" },
  { id: "gallery", label: "Gallery" },
  { id: "location", label: "Location" },
  { id: "about", label: "About" },
] as const;

type SectionId = (typeof NAV_LINKS)[number]["id"];

const SILK = [0.22, 1, 0.36, 1] as const;
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function Navbar() {
  const introDone = useIntroDone();
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<SectionId>("home");
  const [open, setOpen] = useState(false);

  // Turn solid once the hero is mostly scrolled past.
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.82);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section in the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Freeze the page behind the mobile menu.
  useEffect(() => {
    if (!open) return;
    getLenis()?.stop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      getLenis()?.start();
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (e: React.MouseEvent, id: SectionId) => {
    e.preventDefault();
    setOpen(false);
    // Let the menu start closing before the page glides away.
    setTimeout(() => scrollToSection(id), open ? 350 : 0);
  };

  const light = !solid && !open; // ivory text over the hero

  return (
    <>
      <motion.header
        initial={false}
        animate={introDone ? { y: 0, opacity: 1 } : { y: -28, opacity: 0 }}
        transition={{ duration: 1.2, ease: SILK, delay: introDone ? 1.4 : 0 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`transition-[background-color,box-shadow,backdrop-filter] duration-700 ${
            solid && !open
              ? "bg-ivory/75 shadow-[0_1px_0_rgba(201,162,39,0.25),0_12px_40px_-24px_rgba(43,36,32,0.35)] backdrop-blur-xl"
              : "bg-transparent"
          }`}
        >
          <nav
            aria-label="Main"
            className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-[height] duration-700 sm:px-8 ${
              solid ? "h-16" : "h-20"
            }`}
          >
            <a
              href="#home"
              onClick={(e) => go(e, "home")}
              aria-label="Sagar and Hemanshi, back to top"
              className={`flex items-center gap-2 font-script text-3xl leading-none transition-colors duration-700 ${
                light ? "text-ivory" : "text-maroon"
              }`}
            >
              <span>S</span>
              <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold-bright" />
              <span>H</span>
            </a>

            <ul className="hidden items-center gap-9 md:flex">
              {NAV_LINKS.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => go(e, id)}
                    aria-current={active === id ? "true" : undefined}
                    className={`group relative py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.3em] transition-colors duration-500 ${
                      light
                        ? active === id
                          ? "text-ivory"
                          : "text-ivory/70 hover:text-ivory"
                        : active === id
                          ? "text-maroon"
                          : "text-ink/60 hover:text-ink"
                    }`}
                  >
                    {label}
                    {/* hover line */}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-current opacity-40 transition-transform duration-500 ease-out group-hover:origin-left group-hover:scale-x-100"
                    />
                    {active === id && (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-gold-bright"
                        transition={{ type: "spring", stiffness: 260, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`relative -mr-2 flex h-11 w-11 items-center justify-center md:hidden ${
                light ? "text-ivory" : "text-ink"
              }`}
            >
              <span
                className={`absolute h-px w-6 bg-current transition-transform duration-500 ${EASE} ${
                  open ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute h-px bg-current transition-all duration-500 ${EASE} ${
                  open ? "w-6 -rotate-45" : "w-4 translate-x-1 translate-y-[4px]"
                }`}
              />
            </button>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="menu"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.8, ease: SILK }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-ivory md:hidden"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[url('/hero-bg.svg')] bg-cover bg-center opacity-70"
            />
            <ul className="relative flex flex-col items-center gap-6">
              {NAV_LINKS.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.8, ease: SILK, delay: 0.25 + i * 0.07 }}
                >
                  <a
                    href={`#${id}`}
                    onClick={(e) => go(e, id)}
                    aria-current={active === id ? "true" : undefined}
                    className={`font-serif text-4xl transition-colors ${
                      active === id ? "text-maroon" : "text-ink/75 hover:text-ink"
                    }`}
                  >
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-gold-metallic relative mt-14 font-script text-3xl"
            >
              Sagar &amp; Hemanshi
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
