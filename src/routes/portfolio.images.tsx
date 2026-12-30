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
  {
    title: "Customer Journey Map",
    tag: "Infographic · UX",
    src: "/portfolio/pictures/customer-journey-map.jpg",
  },
  {
    title: "The Brand Engagement Funnel",
    tag: "Infographic · Growth",
    src: "/portfolio/pictures/brand-engagement-funnel.jpg",
  },
  {
    title: "Nigeria Fintech Infrastructure & Transformation",
    tag: "Infographic · Fintech",
    src: "/portfolio/pictures/fintech-market-info-graphics-1.jpg",
  },
  {
    title: "Startup Growth Timeline",
    tag: "Infographic · Strategy",
    src: "/portfolio/pictures/start-up-growth-timeline.jpg",
  },
  {
    title: "Digital Trends in 2026",
    tag: "Infographic · Technology",
    src: "/portfolio/pictures/digital-trends-in-2026.jpg",
  },
  {
    title: "The Market Psychology Paradox",
    tag: "Infographic · Markets",
    src: "/portfolio/pictures/the-market-psychology-paradox.jpg",
  },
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
              key={img.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group rounded-2xl overflow-hidden border border-border/60 bg-card/40 hover:border-gold/40 transition-all"
            >
              <a href={img.src} target="_blank" rel="noopener noreferrer" className="block">
                <div className="aspect-[4/3] relative overflow-hidden bg-navy-deep">
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-5">
                  <div className="text-[10px] uppercase tracking-widest text-teal">{img.tag}</div>
                  <div className="mt-1 font-display text-lg">{img.title}</div>
                </figcaption>
              </a>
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
