import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — Abbah Consulting" },
      {
        name: "description",
        content:
          "Explore selected research publications from Abbah Consulting's corporate profile.",
      },
      { property: "og:title", content: "Profile — Abbah Consulting" },
      {
        property: "og:description",
        content: "Selected research publications across fintech, technology, markets, and energy.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfilePage,
});

const publications = [
  {
    number: "01",
    title: "OPay and the Digital Payments Ecosystem",
    category: "Digital payments and fintech",
    date: null,
    url: null,
  },
  {
    number: "02",
    title: "NVIDIA and the AI Infrastructure Economy",
    category: "Technology and artificial intelligence",
    date: null,
    url: null,
  },
  {
    number: "03",
    title: "Africa's Digital Currency Landscape",
    category: "Financial markets",
    date: null,
    url: null,
  },
  {
    number: "04",
    title: "Afreximbank and Nigeria's Crude Oil Financing Arrangements",
    category: "Energy and finance",
    date: null,
    url: null,
  },
  {
    number: "05",
    title: "Nigeria's Foreign Exchange and Energy Markets",
    category: "Macroeconomic developments",
    date: null,
    url: null,
  },
  {
    number: "06",
    title: "Financial Technology and the Future of African Payments",
    category: "Digital payments and fintech",
    date: null,
    url: null,
  },
];

function ProfilePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-20 lg:pt-28 lg:pb-24">
          <Button asChild variant="ghost" size="sm" className="mb-10 -ml-2 hover:bg-card/60">
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to home
            </Link>
          </Button>

          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="text-xs uppercase tracking-[0.3em] text-gold">Abbah Consulting · Corporate profile</div>
              <h1 className="mt-4 font-display text-6xl sm:text-7xl lg:text-8xl leading-none tracking-tight">
                PROFILE
              </h1>
              <p className="mt-7 max-w-3xl text-lg lg:text-xl text-muted-foreground text-pretty">
                A selection of our research and published analysis, spanning digital finance,
                technology, energy, and African markets.
              </p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <div className="rounded-2xl border border-border/60 bg-background/50 px-5 py-4 backdrop-blur-sm">
                <div className="font-mono text-3xl text-gold">06</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  Selected publications
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-24">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-teal">Research & publications</div>
            <h2 className="mt-3 font-display text-3xl lg:text-5xl">Selected Research Portfolio</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Publication dates and Google Drive documents will be added to each title when you share the links.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {publications.map((publication, index) => (
            <motion.article
              key={publication.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-6 lg:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:bg-card/70 hover:shadow-elevated"
            >
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-gold/5 blur-3xl transition-opacity group-hover:bg-gold/10" />
              <div className="relative flex items-start justify-between gap-5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-gradient text-primary-foreground shadow-gold">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-teal">
                    {publication.category}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted-foreground/70">
                  {publication.number}
                </span>
              </div>

              <h3 className="relative mt-6 max-w-xl font-display text-2xl lg:text-3xl leading-tight text-balance">
                {publication.title}
              </h3>

              <div className="relative mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-5">
                <div className="text-xs text-muted-foreground">
                  {publication.date ?? "Publication date to be added"}
                </div>
                {publication.url ? (
                  <a
                    href={publication.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-gold transition-colors hover:text-gold-soft"
                  >
                    Open publication <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                    <FileText className="h-4 w-4 text-gold" /> Drive link to be added
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-border/60 bg-background/40 p-6 sm:flex-row sm:items-center sm:justify-between lg:p-8">
          <div>
            <div className="text-xs uppercase tracking-widest text-gold">Have a research brief?</div>
            <p className="mt-2 text-sm text-muted-foreground">
              Get in touch to discuss commissioned research or advisory work.
            </p>
          </div>
          <Button asChild className="bg-gold-gradient text-primary-foreground shadow-gold transition-all hover:-translate-y-0.5 hover:opacity-90">
            <Link to="/contact">
              Talk to us <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}