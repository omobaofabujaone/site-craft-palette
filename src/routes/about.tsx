import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Brain, Compass, Network, Target, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Abbah Consulting" },
      {
        name: "description",
        content:
          "Founded August 2025. Meet the team behind Abbah Consulting — economics, UX, and systems engineering working as one strategic brain.",
      },
      { property: "og:title", content: "About Abbah Consulting" },
      {
        property: "og:description",
        content:
          "Three founders. Three disciplines. One firm built for Nigerian MSMEs and startups.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-hero">
        <div className="absolute inset-0 grid-lines opacity-60 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-24 pb-20 lg:pt-32">
          <div className="text-xs uppercase tracking-widest text-gold">About us</div>
          <h1 className="mt-3 font-display text-5xl lg:text-7xl max-w-4xl text-balance">
            A consulting firm built the way our clients wish consulting firms were built.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Founded in August 2025, Abbah Consulting exists because Nigerian founders deserve advisory partners
            who actually understand their world — not slide-deck tourists.
          </p>
        </div>
      </section>

      {/* ORIGIN */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="text-xs uppercase tracking-widest text-gold">The origin</div>
            <h2 className="mt-3 font-display text-3xl lg:text-4xl">Why we exist.</h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-lg text-muted-foreground text-pretty">
            <p>
              Walk into most consulting engagements in Nigeria and you'll meet someone who has read the playbook,
              but never had to run a business under load-shedding, FX shocks, and customers who pay in tranches.
            </p>
            <p>
              We started Abbah Consulting because we kept seeing the same gap: ambitious operators with real businesses,
              and advisors handing them generic frameworks built for someone else's market.
            </p>
            <p className="text-foreground">
              We built a firm that thinks first, talks second, and stays in the room until the strategy actually works.
            </p>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
          <div className="text-xs uppercase tracking-widest text-gold">The team</div>
          <h2 className="mt-3 font-display text-3xl lg:text-5xl max-w-3xl text-balance">
            Three founders. Three disciplines. One way of thinking.
          </h2>

          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {team.map((m, i) => (
              <motion.article
                key={m.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="rounded-2xl border border-border/60 bg-background/40 p-7 flex flex-col"
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-teal-gradient text-secondary-foreground grid place-items-center font-display text-lg">
                    {m.initials}
                  </div>
                  <div>
                    <div className="font-display text-lg leading-tight">{m.name}</div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground mt-0.5">
                      {m.role}
                    </div>
                  </div>
                </div>
                <p className="mt-5 text-sm font-medium text-foreground">{m.value}</p>
                <div className="mt-4 space-y-3 text-sm text-muted-foreground text-pretty">
                  {m.bio.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* STRATEGIC ORIENTATION */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-28">
        <div className="text-xs uppercase tracking-widest text-gold">Our strategic orientation</div>
        <h2 className="mt-3 font-display text-3xl lg:text-5xl max-w-3xl text-balance">
          The four principles every engagement is built on.
        </h2>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {orientation.map((o, i) => (
            <motion.div
              key={o.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-border/60 bg-card/50 p-7 hover:border-gold/40 transition-colors"
            >
              <div className="h-11 w-11 rounded-xl bg-gold-gradient text-primary-foreground grid place-items-center shadow-gold">
                <o.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl">{o.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{o.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-28">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/60 p-10 lg:p-14 shadow-elevated">
          <div className="absolute inset-0 bg-hero opacity-80 pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            <div>
              <h3 className="font-display text-2xl lg:text-4xl text-balance">
                Want to put us to work on your problem?
              </h3>
              <p className="mt-3 text-muted-foreground max-w-xl">
                Tell us what you're trying to do — and what's getting in the way.
              </p>
            </div>
            <Button asChild size="lg" className="bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90">
              <Link to="/contact">
                Book a consultation <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

const team = [
  {
    name: "Abbah Mohammed",
    initials: "AM",
    role: "Founder · Data Analyst & Investment Manager",
    value: "Brings clarity and commercial conviction to high-stakes decisions.",
    bio: [
      "A data analyst and investment manager focused on intelligence-led decision-making, financial strategy, and applied analytics.",
      "His work centres on structuring data into actionable intelligence that supports investment decisions, risk assessment, and long-term strategic planning.",
      "With a background in economics, investment management, and advanced data analysis, he brings analytical depth, strategic clarity, and commercial insight to complex business and policy challenges.",
    ],
  },
  {
    name: "Valiant Obaloluwa",
    initials: "VO",
    role: "Co-Founder · UI/UX Designer",
    value: "Turns complex information into experiences clients can actually use.",
    bio: [
      "A UI/UX designer specialising in clear, intuitive, and intelligence-driven digital interfaces.",
      "He focuses on how users interact with data, systems, and platforms — ensuring complex information is translated into accessible, usable, decision-oriented experiences.",
      "His approach combines design thinking, usability, and product strategy to support clarity, adoption, and impact.",
    ],
  },
  {
    name: "Ubong-Abasi Inyang",
    initials: "UI",
    role: "Co-Founder · Aeronautic Engineer",
    value: "Engineers reliable systems out of messy operational realities.",
    bio: [
      "An aeronautic engineer with a strong focus on systems thinking, operational analysis, and technical strategy.",
      "He brings engineering discipline, reliability modelling, and process optimisation into complex problem environments.",
      "His expertise supports the design of resilient systems, efficient operations, and scalable solutions where precision and performance are critical.",
    ],
  },
];

const orientation = [
  {
    icon: Brain,
    title: "Intelligence-first",
    body: "Every recommendation is grounded in evidence, research, and structured analysis.",
  },
  {
    icon: Compass,
    title: "Strategy-oriented",
    body: "We build clear paths from current reality to defined business outcomes.",
  },
  {
    icon: Network,
    title: "Systems-aware",
    body: "We design for the operational realities of running a business in your market.",
  },
  {
    icon: Target,
    title: "Built for complex decisions",
    body: "High-stakes, high-ambiguity environments are exactly where we work best.",
  },
];
