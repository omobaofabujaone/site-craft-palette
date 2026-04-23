import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/portfolio/images")({
  head: () => ({
    meta: [
      { title: "Image Portfolio — Abbah Consulting" },
      {
        name: "description",
        content:
          "Visual work, design samples, and selected imagery from Abbah Consulting engagements.",
      },
      { property: "og:title", content: "Image Portfolio — Abbah Consulting" },
      {
        property: "og:description",
        content: "Visual work and design samples from Abbah Consulting.",
      },
    ],
  }),
  component: ImagePortfolio,
});

const images = [
  { title: "Strategy framework", tag: "Diagram", gradient: "from-navy via-teal to-gold" },
  { title: "Investment dashboard", tag: "Product", gradient: "from-gold via-gold-soft to-teal" },
  { title: "Operating model map", tag: "Systems", gradient: "from-teal via-navy to-gold" },
  { title: "Customer journey", tag: "UX research", gradient: "from-gold-soft via-gold to-navy" },
  { title: "Brand system", tag: "Identity", gradient: "from-navy via-gold to-teal" },
  { title: "Reporting suite", tag: "Analytics", gradient: "from-teal via-gold-soft to-navy" },
];

function ImagePortfolio() {
  return (
    <section className="relative bg-hero">
      <div className="absolute inset-0 grid-lines opacity-50 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-28">
        <Button asChild variant="ghost" size="sm" className="mb-8 -ml-2 hover:bg-card/60">
          <Link to="/">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to home
          </Link>
        </Button>

        <div className="text-xs uppercase tracking-widest text-gold">Image portfolio</div>
        <h1 className="mt-3 font-display text-4xl lg:text-6xl text-balance max-w-3xl">
          Visual work and design samples.
        </h1>
        <p className="mt-5 text-muted-foreground max-w-2xl text-lg">
          Selected visuals from our work — diagrams, dashboards, and design systems built to make
          complex information legible.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {images.map((img, i) => (
            <motion.figure
              key={img.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group rounded-2xl overflow-hidden border border-border/60 bg-card/40 hover:border-gold/40 transition-all"
            >
              <div className={`aspect-[4/3] bg-gradient-to-br ${img.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 grid-lines opacity-40" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-background/40 to-transparent"
                  whileHover={{ opacity: 0 }}
                />
              </div>
              <figcaption className="p-5">
                <div className="text-[10px] uppercase tracking-widest text-teal">{img.tag}</div>
                <div className="mt-1 font-display text-lg">{img.title}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-14">
          <Button asChild size="lg" className="bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90 transition-all hover:-translate-y-0.5">
            <Link to="/contact">Talk about a project</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
