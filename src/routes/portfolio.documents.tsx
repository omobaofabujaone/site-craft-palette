import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, FileText, Download } from "lucide-react";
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
    title: "Market entry brief — Agritech vertical",
    type: "Strategy report",
    summary:
      "Quantified addressable market, identified three priority customer segments, and modelled unit economics across two pricing scenarios.",
  },
  {
    title: "Operating model redesign — Multi-branch retail",
    type: "Operations playbook",
    summary:
      "End-to-end ops mapping, redesigned reporting flows, and a weekly operating cadence still in use by leadership.",
  },
  {
    title: "Onboarding re-architecture — Fintech platform",
    type: "Product strategy deck",
    summary:
      "Behavioural research combined with a systems audit; rebuilt onboarding around three jobs the user actually showed up to do.",
  },
  {
    title: "Investment thesis — Logistics MSME",
    type: "Investment memo",
    summary:
      "Decision-grade financial analysis, risk register, and three-year operating model used to anchor a capital raise.",
  },
];

function DocumentPortfolio() {
  return (
    <section className="relative bg-hero">
      <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />
      <div className="relative mx-auto max-w-5xl px-6 lg:px-10 pt-20 pb-28">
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

        <div className="mt-12 grid gap-5">
          {documents.map((d, i) => (
            <motion.article
              key={d.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group rounded-2xl border border-border/60 bg-card/40 p-6 lg:p-7 hover:border-gold/40 hover:bg-card/60 transition-all"
            >
              <div className="flex items-start gap-5">
                <div className="h-12 w-12 shrink-0 rounded-xl bg-gold-gradient text-primary-foreground grid place-items-center shadow-gold transition-transform group-hover:scale-105">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs uppercase tracking-widest text-teal">{d.type}</div>
                  <h2 className="mt-2 font-display text-xl lg:text-2xl text-balance">{d.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground text-pretty">{d.summary}</p>
                </div>
                <div className="hidden sm:flex items-center text-xs text-muted-foreground">
                  <Download className="h-4 w-4 mr-1.5" /> On request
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
    </section>
  );
}
