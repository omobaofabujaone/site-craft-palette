import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, FileText, Image as ImageIcon, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/abbah-logo.png";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/profile", label: "Profile" },
  { to: "/contact", label: "Contact" },
] as const;

const portfolioItems = [
  {
    to: "/portfolio/documents",
    label: "Document portfolio",
    description: "Reports, decks & case write-ups",
    icon: FileText,
  },
  {
    to: "/portfolio/images",
    label: "Image portfolio",
    description: "Visual work & design samples",
    icon: ImageIcon,
  },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const portfolioRef = useRef<HTMLDivElement>(null);

  // Close portfolio dropdown on outside click / escape
  useEffect(() => {
    if (!portfolioOpen) return;
    const onClick = (e: MouseEvent) => {
      if (portfolioRef.current && !portfolioRef.current.contains(e.target as Node)) {
        setPortfolioOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPortfolioOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [portfolioOpen]);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
          <img src={logo} alt="Abbah Consulting" className="h-9 w-9 rounded-md ring-1 ring-border/60 object-cover transition-transform group-hover:scale-105" />
          <span className="font-display text-lg tracking-tight">
            Abbah <span className="text-muted-foreground">Consulting</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="relative text-muted-foreground hover:text-foreground transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
              activeProps={{ className: "text-foreground after:w-full" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button
            asChild
            variant="default"
            className="bg-gold-gradient text-primary-foreground hover:opacity-90 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-8px_color-mix(in_oklab,var(--color-gold)_55%,transparent)] active:translate-y-0"
          >
            <Link to="/contact">Book a consultation</Link>
          </Button>

          {/* Hamburger / Portfolio dropdown */}
          <div className="relative" ref={portfolioRef}>
            <button
              type="button"
              aria-label="Open portfolio menu"
              aria-expanded={portfolioOpen}
              onClick={() => setPortfolioOpen((v) => !v)}
              className="group inline-flex items-center justify-center h-10 w-10 rounded-md border border-border/60 bg-card/40 hover:bg-card/70 hover:border-gold/50 transition-all"
            >
              <motion.span
                animate={portfolioOpen ? "open" : "closed"}
                className="flex flex-col items-center justify-center gap-[5px]"
              >
                <motion.span
                  variants={{ closed: { rotate: 0, y: 0 }, open: { rotate: 45, y: 7 } }}
                  transition={{ duration: 0.25 }}
                  className="block h-[2px] w-5 bg-foreground rounded-full"
                />
                <motion.span
                  variants={{ closed: { opacity: 1 }, open: { opacity: 0 } }}
                  transition={{ duration: 0.15 }}
                  className="block h-[2px] w-5 bg-foreground rounded-full"
                />
                <motion.span
                  variants={{ closed: { rotate: 0, y: 0 }, open: { rotate: -45, y: -7 } }}
                  transition={{ duration: 0.25 }}
                  className="block h-[2px] w-5 bg-foreground rounded-full"
                />
              </motion.span>
            </button>

            <AnimatePresence>
              {portfolioOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 mt-3 w-72 rounded-2xl border border-border/60 bg-background/95 backdrop-blur-xl shadow-elevated overflow-hidden"
                >
                  <div className="px-4 pt-4 pb-2 text-[10px] uppercase tracking-widest text-gold">
                    Portfolio
                  </div>
                  <div className="p-2">
                    {portfolioItems.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setPortfolioOpen(false)}
                        className="group flex items-start gap-3 rounded-xl p-3 hover:bg-card/70 transition-colors"
                      >
                        <div className="h-10 w-10 shrink-0 rounded-lg bg-gold-gradient text-primary-foreground grid place-items-center shadow-gold transition-transform group-hover:scale-105">
                          <item.icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-display text-sm text-foreground flex items-center gap-1">
                            {item.label}
                            <ChevronDown className="h-3 w-3 -rotate-90 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                          </div>
                          <div className="text-xs text-muted-foreground mt-0.5">
                            {item.description}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-md hover:bg-muted transition-colors"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-border/60 bg-background overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className="text-base text-muted-foreground hover:text-foreground transition-colors"
                  activeProps={{ className: "text-foreground" }}
                  activeOptions={{ exact: n.to === "/" }}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </Link>
              ))}

              <div className="pt-2 border-t border-border/60">
                <div className="text-[10px] uppercase tracking-widest text-gold mb-2">Portfolio</div>
                {portfolioItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 py-2 text-base text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <item.icon className="h-4 w-4 text-gold" />
                    {item.label}
                  </Link>
                ))}
              </div>

              <Button asChild className="bg-gold-gradient text-primary-foreground mt-2 transition-transform hover:-translate-y-0.5">
                <Link to="/contact" onClick={() => setOpen(false)}>Book a consultation</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
