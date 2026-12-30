import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, FileText, ExternalLink, Download, X, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/portfolio/documents")({
  head: () => ({
    meta: [
      { title: "Document Portfolio — Abbah Consulting" },
      {
        name: "description",
        content:
          "A selection of strategy reports, decks, and case write-ups produced by Abbah Consulting.",
      },
      { property: "og:title", content: "Document Portfolio — Abbah Consulting" },
      {
        property: "og:description",
        content: "Strategy reports, decks, and case write-ups from our engagements.",
      },
    ],
  }),
  component: DocumentPortfolio,
});

const documents = [
  {
    title: "U.S. - Israel vs. Iran War: Implications for Nigeria as an Oil-Producing Nation",
    type: "Impact Analysis Report · March 2026",
    summary:
      "Analyses Nigeria's exposure to Strait of Hormuz shipping disruptions across global oil price dynamics, FX transmission, domestic fuel pricing, and consumer-level cost pressures.",
    href: "/portfolio/documents/abbah-consulting-nigeria-impact-report-march2026.pdf",
  },
  {
    title: "The 2027 Investment Outlook — The Price of Growth",
    type: "Investment Outlook · December 2026",
    summary:
      "Navigating capital, risk, and opportunity in a changing global economy. Prepared by Abbah Mohammed, Lead Consultant, Abbah Consulting.",
    href: "/portfolio/documents/abbah-2027-investment-outlook.pdf",
  },
  {
    title: "Analysis of the CBN Fintech Report 2025",
    type: "Fintech Analysis · February 2026",
    summary:
      "Examines strategic imperatives, regulatory frameworks, AI fraud-detection adoption, and financial inclusion gaps in Nigeria's digital financial ecosystem.",
    href: "/portfolio/documents/analysis-of-the-cbn-fintech-report-2025.pdf",
  },
  {
    title: "The Fintech Effect: Unlocking Nigeria's Derivatives Potential",
    type: "Policy & Market Intelligence Thesis · 2025",
    summary:
      "Financial Markets Research Series examining how fintech infrastructure and policy reform can unlock derivatives market depth in Nigeria.",
    href: "/portfolio/documents/the-fintech-effect-abbah-consulting.pdf",
  },
] as const;

type PortfolioDocument = (typeof documents)[number];

function DocumentPortfolio() {
  const [activeDoc, setActiveDoc] = useState<PortfolioDocument | null>(null);

  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveDoc(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeDoc]);

  return (
    <section className="relative bg-hero">
      <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-28">
        <Button asChild variant="ghost" size="sm" className="mb-8 -ml-2 hover:bg-card/60">
          <Link to="/">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to home
          </Link>
        </Button>

        <div className="text-xs uppercase tracking-widest text-gold">Document portfolio</div>
        <h1 className="mt-3 font-display text-4xl lg:text-6xl text-balance max-w-3xl">
          Reports, decks, and case write-ups.
        </h1>
        <p className="mt-5 text-muted-foreground max-w-2xl text-lg">
          A snapshot of the kinds of strategic documents we deliver. Full case files are available
          on request after a consultation.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {documents.map((d, i) => (
            <motion.article
              key={d.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              onClick={() => setActiveDoc(d)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveDoc(d);
                }
              }}
              className="group cursor-pointer rounded-2xl overflow-hidden border border-border/60 bg-card/40 hover:border-gold/40 hover:bg-card/60 transition-all flex flex-col"
            >
              {/* Card preview header with faint PDF preview on hover */}
              <div className="relative aspect-[16/9] bg-navy-deep border-b border-border/60 overflow-hidden">
                <div className="absolute inset-0 grid-lines opacity-40" />

                {/* Faint PDF page-1 preview on hover */}
                <iframe
                  src={`${d.href}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                  title={`${d.title} preview`}
                  loading="lazy"
                  tabIndex={-1}
                  className="pointer-events-none absolute inset-0 h-full w-full border-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500 scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/30 to-transparent" />

                <div className="relative h-full p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <div className="h-11 w-11 rounded-xl bg-gold-gradient text-primary-foreground grid place-items-center shadow-gold transition-transform group-hover:scale-105">
                      <FileText className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/70 backdrop-blur-sm px-3 py-1 text-xs text-muted-foreground group-hover:text-foreground group-hover:border-gold/40 transition-colors">
                      <Eye className="h-3.5 w-3.5 text-gold" /> Preview &amp; read
                    </span>
                  </div>

                  <div className="text-xs uppercase tracking-widest text-teal">{d.type}</div>
                </div>
              </div>

              {/* Card body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-xl lg:text-2xl text-balance group-hover:text-gold-soft transition-colors">
                    {d.title}
                  </h2>
                  <p className="mt-3 text-sm text-muted-foreground text-pretty">{d.summary}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                  <span>PDF Document</span>
                  <span className="inline-flex items-center gap-1.5 text-gold group-hover:text-gold-soft transition-colors">
                    Open document <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14">
          <Button asChild size="lg" className="bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90 transition-all hover:-translate-y-0.5">
            <Link to="/contact">Request the full files</Link>
          </Button>
        </div>
      </div>

      {/* In-page PDF viewer modal */}
      <AnimatePresence>
        {activeDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveDoc(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl h-[85vh] rounded-2xl border border-border/60 bg-card shadow-elevated overflow-hidden flex flex-col"
            >
              <div className="px-5 py-4 border-b border-border/60 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-[10px] uppercase tracking-widest text-teal">
                    {activeDoc.type}
                  </div>
                  <h3 className="font-display text-base sm:text-lg truncate">{activeDoc.title}</h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button asChild variant="outline" size="sm">
                    <a href={activeDoc.href} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-3.5 w-3.5 mr-1.5" /> New tab
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a href={activeDoc.href} download>
                      <Download className="h-3.5 w-3.5 mr-1.5" /> Download
                    </a>
                  </Button>
                  <button
                    type="button"
                    aria-label="Close document preview"
                    onClick={() => setActiveDoc(null)}
                    className="p-2 rounded-md hover:bg-muted transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-navy-deep">
                <iframe
                  src={activeDoc.href}
                  title={activeDoc.title}
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
