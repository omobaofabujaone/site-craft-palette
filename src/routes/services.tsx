import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Compass, LineChart, Layers, Sparkles, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Abbah Consulting" },
      {
        name: "description",
        content:
          "Strategy, market intelligence, operations design, and product strategy services for Nigerian MSMEs and startups.",
      },
      { property: "og:title", content: "Services — Abbah Consulting" },
      {
        property: "og:description",
        content: "Four service lines built around the decisions that actually move a business forward.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="relative bg-hero">
        <div className="absolute inset-0 grid-lines opacity-60 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-24 pb-20 lg:pt-32">
          <div className="text-xs uppercase tracking-widest text-gold">Services</div>
          <h1 className="mt-3 font-display text-5xl lg:text-7xl max-w-4xl text-balance">
            Four service lines. One operating belief: clarity beats complexity.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Every engagement is shaped to your business — but it usually starts in one of these four places.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20 space-y-8">
        {services.map((s, i) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.55 }}
            className="rounded-3xl border border-border/60 bg-card/40 p-8 lg:p-12 hover:border-gold/40 transition-colors"
          >
            <div className="grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-4">
                <div className="text-xs font-mono text-gold">0{i + 1}</div>
                <div className="mt-4 h-12 w-12 rounded-xl bg-gold-gradient text-primary-foreground grid place-items-center shadow-gold">
                  <s.icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 font-display text-2xl lg:text-3xl text-balance">{s.title}</h2>
                <p className="mt-3 text-muted-foreground text-pretty">{s.lede}</p>
              </div>
              <div className="lg:col-span-8">
                <div className="text-xs uppercase tracking-widest text-teal mb-4">What you get</div>
                <ul className="space-y-3">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex gap-3 text-sm">
                      <Check className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                      <span className="text-pretty">{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-6 border-t border-border/60 text-sm text-muted-foreground">
                  Best for: <span className="text-foreground">{s.bestFor}</span>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-28">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/60 p-10 lg:p-14 shadow-elevated">
          <div className="absolute inset-0 bg-hero opacity-80 pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            <div>
              <h3 className="font-display text-2xl lg:text-4xl text-balance">
                Not sure which one fits?
              </h3>
              <p className="mt-3 text-muted-foreground max-w-xl">
                Describe the problem in your own words. We'll come back with the shape of an engagement.
              </p>
            </div>
            <Button asChild size="lg" className="bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90">
              <Link to="/contact">
                Start the conversation <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

const services = [
  {
    icon: Compass,
    title: "Strategy & growth roadmaps",
    lede: "You know where you want to go. We build the roadmap to get there — sequenced, costed, and accountable.",
    deliverables: [
      "Diagnostic of where the business is today versus where it needs to be in 12–36 months.",
      "Prioritised growth roadmap with milestones, owners, and decision gates.",
      "Operating cadence proposal so the strategy actually gets executed, not shelved.",
      "Board- or investor-ready narrative built from the same evidence base.",
    ],
    bestFor: "Founders preparing for the next stage of growth, fundraising, or repositioning.",
  },
  {
    icon: LineChart,
    title: "Market & investment intelligence",
    lede: "Decision-grade research and financial modelling so you commit capital with conviction.",
    deliverables: [
      "Market sizing, competitive mapping, and customer-segment intelligence.",
      "Financial models with sensitivity analysis on the variables that actually matter.",
      "Risk register and scenario planning for the bets you're considering.",
      "Investment memo or internal recommendation, written for the audience that will read it.",
    ],
    bestFor: "Operators evaluating new markets, products, partnerships, or capital allocation.",
  },
  {
    icon: Layers,
    title: "Operations & systems design",
    lede: "Process, structure, and tooling that make your business run cleanly as it scales.",
    deliverables: [
      "End-to-end operations map showing where work, money, and decisions actually flow.",
      "Redesigned workflows with clear ownership, SLAs, and reporting.",
      "Tooling and tech-stack recommendations matched to the team you actually have.",
      "Change-management plan so the new system survives first contact with the team.",
    ],
    bestFor: "Businesses outgrowing their current operating model or fixing reliability issues at scale.",
  },
  {
    icon: Sparkles,
    title: "Product & UX strategy",
    lede: "Translate complex offerings into clear, usable products customers actually adopt.",
    deliverables: [
      "Behavioural research on the jobs customers hire your product to do.",
      "Information architecture and journey design grounded in real user evidence.",
      "Prioritised product roadmap aligned to commercial and adoption goals.",
      "UX audit and iterative redesign of high-friction surfaces.",
    ],
    bestFor: "Teams shipping data-heavy or transactional products that need to feel obvious to use.",
  },
];
