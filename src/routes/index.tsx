import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Compass, LineChart, Users, Wrench, Sparkles, BarChart3, Layers } from "lucide-react";
import heroArt from "@/assets/about-hero.png";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abbah Consulting — Your business has potential. We build the proof." },
      {
        name: "description",
        content:
          "Strategy, intelligence, and systems thinking for Nigerian MSMEs and startups. Book a consultation with Abbah Consulting.",
      },
      { property: "og:title", content: "Abbah Consulting — Strategy for Nigerian MSMEs" },
      {
        property: "og:description",
        content:
          "We turn business ambition into structured, measurable growth. Multi-disciplinary advisory built for Nigerian founders.",
      },
    ],
  }),
  component: HomePage,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 grid-lines opacity-60 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-24 lg:pt-28 lg:pb-32">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/40 px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                Strategy · Intelligence · Growth
              </div>
              <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-balance">
                Your business has potential.
                <span className="block bg-gradient-to-r from-gold via-gold-soft to-teal bg-clip-text text-transparent">
                  We build the strategy to prove it.
                </span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg text-muted-foreground text-pretty">
                Abbah Consulting is a strategy and intelligence firm for Nigerian MSMEs and startups.
                We help founders move from ambition to evidence — with research, structure, and decisions you can defend.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90 transition-all hover:-translate-y-0.5">
                  <Link to="/contact">
                    Book a consultation <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-border/70 bg-card/30 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-gold/50">
                  <Link to="/services">See how we work</Link>
                </Button>
              </div>
            </motion.div>

            {/* hero artwork — fills its column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative flex justify-center lg:justify-end"
            >
              <div
                aria-hidden
                className="absolute inset-0 -z-10 blur-3xl opacity-60 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(closest-side, color-mix(in oklab, var(--color-gold) 35%, transparent), transparent 70%)",
                }}
              />
              <motion.img
                src={heroArt}
                alt="Strategy and growth illustration — interlocking pieces forming an upward arrow with a rising bar chart"
                className="w-full max-w-[520px] lg:max-w-none h-auto lg:h-[640px] xl:h-[720px] object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.55)]"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE — 30 second version */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <div className="text-xs uppercase tracking-widest text-gold">Who we are</div>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl">The 30-second version.</h2>
          </div>
          <div className="lg:col-span-8 space-y-6 text-lg text-muted-foreground text-pretty">
            <p>
              We are a strategy advisory firm built for the way Nigerian businesses actually grow —
              constrained, ambitious, and operating on imperfect information.
            </p>
            <p>
              We combine <span className="text-foreground">economic analysis</span>, <span className="text-foreground">user-centred design thinking</span>, and <span className="text-foreground">systems engineering</span> to turn complex business problems into clear, executable strategy.
            </p>
            <p className="text-foreground">
              Less talk about transformation. More tools to actually do it.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
            <div>
              <div className="text-xs uppercase tracking-widest text-gold">What we do</div>
              <h2 className="mt-3 font-display text-3xl lg:text-5xl max-w-2xl">Problems we're built to solve.</h2>
            </div>
            <Link to="/services" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-2">
              All services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="group rounded-2xl border border-border/60 bg-background/40 p-7 hover:border-gold/40 hover:bg-card/60 transition-all"
              >
                <div className="h-11 w-11 rounded-xl bg-gold-gradient text-primary-foreground grid place-items-center shadow-gold">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl text-balance">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY ABBAH IS DIFFERENT */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-28">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs uppercase tracking-widest text-gold">Why Abbah is different</div>
            <h2 className="mt-3 font-display text-3xl lg:text-5xl text-balance">
              Three disciplines.
              <span className="block text-muted-foreground">One way of thinking.</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-pretty">
              Most consulting firms send one kind of brain at your problem. We send three.
              A data analyst, a UX strategist, and a systems engineer — sitting around the same problem,
              from the first meeting.
            </p>
            <p className="mt-4 text-muted-foreground text-pretty">
              That's why our recommendations don't just sound good in a deck. They survive contact with reality.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {differentiators.map((d, i) => (
              <motion.div
                key={d.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-border/60 bg-card/40 p-7"
              >
                <div className="text-xs font-mono text-gold">0{i + 1}</div>
                <h3 className="mt-3 font-display text-xl">{d.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO HIGHLIGHTS */}
      <section className="border-t border-border/60 bg-card/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
            <div>
              <div className="text-xs uppercase tracking-widest text-gold">Selected work</div>
              <h2 className="mt-3 font-display text-3xl lg:text-5xl">A taste of the work.</h2>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {portfolio.map((p, i) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-border/60 bg-background/40 p-7 flex flex-col"
              >
                <div className="text-xs uppercase tracking-widest text-teal">{p.tag}</div>
                <h3 className="mt-3 font-display text-xl text-balance">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1 text-pretty">{p.body}</p>
                <div className="mt-6 pt-6 border-t border-border/60 text-xs text-muted-foreground">
                  Outcome · <span className="text-foreground">{p.outcome}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-28">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/60 p-10 lg:p-16 shadow-elevated">
          <div className="absolute inset-0 bg-hero opacity-80 pointer-events-none" />
          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <h2 className="font-display text-3xl lg:text-5xl text-balance">
                Bring us the messy version of the problem.
              </h2>
              <p className="mt-5 text-muted-foreground text-lg max-w-2xl">
                Tell us where your business is now, where you want it to go, and what's in the way.
                We'll come back with a clear path through.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Button asChild size="lg" className="bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90">
                <Link to="/contact">
                  Book a consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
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
    body: "You know where you want to go. We build the roadmap to get there — with milestones, not slogans.",
  },
  {
    icon: LineChart,
    title: "Market & investment intelligence",
    body: "Decision-grade research and financial analysis so you commit capital with conviction, not vibes.",
  },
  {
    icon: Layers,
    title: "Operations & systems design",
    body: "Process, structure, and tooling that make your business run cleanly as it scales.",
  },
  {
    icon: Sparkles,
    title: "Product & UX strategy",
    body: "Translate complex offerings into clear, usable products that customers actually adopt.",
  },
];

const differentiators = [
  {
    title: "Intelligence-first",
    body: "Every recommendation is backed by data, research, and structured analysis — not opinion theatre.",
  },
  {
    title: "Strategy-oriented",
    body: "We build pathways from where you are to where you want to be, not abstract frameworks.",
  },
  {
    title: "Systems-aware",
    body: "We design solutions that account for the messy reality of operating in your market.",
  },
  {
    title: "Built for complex decisions",
    body: "When the problem is high-stakes and ambiguous, that's exactly the brief we want.",
  },
];

const portfolio = [
  {
    tag: "Market entry",
    title: "Sizing a new vertical for an agritech startup",
    body: "Quantified addressable market, identified three priority customer segments, and modelled unit economics across two pricing scenarios.",
    outcome: "Founder secured pre-seed extension on the back of the analysis.",
  },
  {
    tag: "Operations",
    title: "Designing the back-office for a multi-branch retailer",
    body: "Mapped end-to-end ops, redesigned reporting flows, and stood up a weekly operating cadence the leadership team still runs.",
    outcome: "Reporting cycle cut from 9 days to 2.",
  },
  {
    tag: "Product strategy",
    title: "Re-architecting onboarding for a fintech platform",
    body: "Combined behavioural research with a systems audit; rebuilt onboarding around three jobs the user actually showed up to do.",
    outcome: "Activation rate improved on the first redesigned cohort.",
  },
];
