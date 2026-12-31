import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ExternalLink, Download, X, Eye, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist";
import publicationIndex from "@/data/publication-index.json";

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
    title: "NVIDIA: The Apex Bank of AI?",
    href: "/portfolio/documents/nvidia-apex-bank-of-ai.pdf",
    thumbnail: "/portfolio/thumbnails/nvidia-apex-bank-of-ai.jpg",
  },
  {
    title: "The 2026 Investment Outlook: The Price of Growth",
    href: "/portfolio/documents/abbah-2027-investment-outlook.pdf",
    thumbnail: "/portfolio/thumbnails/abbah-2027-investment-outlook.jpg",
  },
  {
    title: "Project Gazelle: The Price of Bringing Tomorrow's Oil Revenue Forward",
    href: "/portfolio/documents/project-gazelle-analysis-nn.pdf",
    thumbnail: "/portfolio/thumbnails/project-gazelle-analysis-nn.jpg",
  },
  {
    title: "PMS Prices in Nigeria: From Subsidy Shock to Market-Reflective Volatility",
    href: "/portfolio/documents/abbah-consulting-pms-carousel-1-nn.pdf",
    thumbnail: "/portfolio/thumbnails/abbah-consulting-pms-carousel-1-nn.jpg",
  },
  {
    title: "The Cost of Digital Trust",
    href: "/portfolio/documents/the-cost-of-digital-trust.pdf",
    thumbnail: "/portfolio/thumbnails/the-cost-of-digital-trust.jpg",
  },
  {
    title: "Beyond Regulation: Nigeria's Virtual Asset Industry",
    href: "/portfolio/documents/beyond-regulation-nigeria-virtual-assets.pdf",
    thumbnail: "/portfolio/thumbnails/beyond-regulation-nigeria-virtual-assets.jpg",
  },
  {
    title: "Dangote Refinery: Anatomy of a Turnaround",
    href: "/portfolio/documents/dangote-refinery-anatomyof-a-turnaround.pdf",
    thumbnail: "/portfolio/thumbnails/dangote-refinery-anatomyof-a-turnaround.jpg",
  },
  {
    title: "Are Markets Living in a Parallel Universe?",
    href: "/portfolio/documents/are-markets-living-in-a-parallel-universe-final.pdf",
    thumbnail: "/portfolio/thumbnails/are-markets-living-in-a-parallel-universe-final.jpg",
  },
  {
    title: "Why Would Standard Bank Want a Stake in OPay?",
    href: "/portfolio/documents/why-would-standard-bank-want-a-stake-in-opay.pdf",
    thumbnail: "/portfolio/thumbnails/why-would-standard-bank-want-a-stake-in-opay.jpg",
  },
] as const;

type PortfolioDocument = (typeof documents)[number];

function MobilePdfPage({
  document,
  pageNumber,
  fitWidth,
  zoom,
  onVisible,
}: {
  document: PDFDocumentProxy;
  pageNumber: number;
  fitWidth: number;
  zoom: number;
  onVisible: (pageNumber: number) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setVisible(true);
          onVisible(pageNumber);
        }
      },
      { rootMargin: "700px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [onVisible, pageNumber]);

  useEffect(() => {
    if (!visible || !canvasRef.current || fitWidth <= 0) return;
    let cancelled = false;
    let renderTask: ReturnType<PDFPageProxy["render"]> | null = null;

    const renderPage = async () => {
      const page = await document.getPage(pageNumber);
      if (cancelled) return;
      const baseViewport = page.getViewport({ scale: 1 });
      const scale = (fitWidth / baseViewport.width) * zoom;
      const viewport = page.getViewport({ scale });
      const canvas = canvasRef.current;
      if (!canvas) return;
      const context = canvas.getContext("2d");
      if (!context) return;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.ceil(viewport.width * pixelRatio);
      canvas.height = Math.ceil(viewport.height * pixelRatio);
      canvas.style.width = `${viewport.width}px`;
      canvas.style.height = `${viewport.height}px`;
      setRendered(false);
      renderTask = page.render({
        canvas,
        canvasContext: context,
        viewport,
        transform: [pixelRatio, 0, 0, pixelRatio, 0, 0],
      });
      await renderTask.promise;
      if (!cancelled) setRendered(true);
    };

    void renderPage();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [document, fitWidth, pageNumber, visible, zoom]);

  return (
    <div ref={containerRef} data-page={pageNumber} className="flex min-h-40 justify-center px-3 pb-4">
      <div className="relative bg-white shadow-elevated" style={{ minWidth: fitWidth * zoom }}>
        {!rendered && (
          <div className="absolute inset-0 grid min-h-40 place-items-center bg-navy-deep/30">
            <span className="h-6 w-6 animate-spin rounded-full border-2 border-gold/30 border-t-gold" aria-label={`Loading page ${pageNumber}`} />
          </div>
        )}
        <canvas ref={canvasRef} className="block max-w-none" />
      </div>
    </div>
  );
}

function MobilePdfViewer({
  document,
  onClose,
}: {
  document: PortfolioDocument;
  onClose: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const pinchRef = useRef({ distance: 0, zoom: 1 });
  const lastTapRef = useRef(0);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [fitWidth, setFitWidth] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const loadPdf = async () => {
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      const loadingTask = pdfjs.getDocument({ url: document.href });
      const loadedPdf = await loadingTask.promise;
      if (cancelled) return;
      setPdf(loadedPdf);
      setPageCount(loadedPdf.numPages);
      setLoading(false);
    };
    void loadPdf();
    return () => {
      cancelled = true;
    };
  }, [document.href]);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    const updateWidth = () => setFitWidth(Math.max(280, element.clientWidth - 24));
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const distanceBetweenTouches = (touches: React.TouchList) =>
    Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);

  const handleTouchStart = (event: React.TouchEvent) => {
    if (event.touches.length === 2) {
      pinchRef.current = { distance: distanceBetweenTouches(event.touches), zoom };
    }
  };

  const handleTouchMove = (event: React.TouchEvent) => {
    if (event.touches.length !== 2) return;
    event.preventDefault();
    const distance = distanceBetweenTouches(event.touches);
    const nextZoom = Math.min(3, Math.max(1, pinchRef.current.zoom * (distance / pinchRef.current.distance)));
    setZoom(nextZoom);
  };

  const handleDoubleTap = (event: React.TouchEvent) => {
    if (event.touches.length !== 0) return;
    const now = Date.now();
    if (now - lastTapRef.current < 300) setZoom((current) => (current > 1 ? 1 : 2));
    lastTapRef.current = now;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] h-[100dvh] w-screen md:hidden bg-background flex flex-col"
    >
      <header className="flex h-[72px] shrink-0 items-center gap-3 border-b border-border/60 px-3">
        <button
          type="button"
          aria-label="Close document preview"
          onClick={onClose}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md hover:bg-muted"
        >
          <X className="h-5 w-5" />
        </button>
        <h2 className="line-clamp-2 min-w-0 flex-1 font-display text-base leading-tight">{document.title}</h2>
      </header>

      <div className="flex h-10 shrink-0 items-center justify-center border-b border-border/40 text-xs text-muted-foreground">
        {loading ? (
          <span className="inline-flex items-center gap-2"><span className="h-4 w-4 animate-spin rounded-full border-2 border-gold/30 border-t-gold" /> Loading document</span>
        ) : (
          <span>{currentPage} of {pageCount}</span>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto overflow-x-auto bg-navy-deep"
        style={{ touchAction: "pan-x pan-y" }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleDoubleTap}
      >
        {pdf && Array.from({ length: pageCount }, (_, index) => (
          <MobilePdfPage
            key={index + 1}
            document={pdf}
            pageNumber={index + 1}
            fitWidth={fitWidth}
            zoom={zoom}
            onVisible={setCurrentPage}
          />
        ))}
      </div>

      <footer className="flex h-[76px] shrink-0 items-center border-t border-border/60 bg-card px-3 pb-[env(safe-area-inset-bottom)]">
        <Button asChild size="lg" className="h-11 w-full bg-gold-gradient text-primary-foreground shadow-gold">
          <a href={document.href} download>
            <Download className="mr-2 h-4 w-4" /> Download
          </a>
        </Button>
      </footer>
    </motion.div>
  );
}

function DocumentPortfolio() {
  const [activeDoc, setActiveDoc] = useState<PortfolioDocument | null>(null);
  const mobileHistoryAdded = useRef(false);
  const [publicationQuery, setPublicationQuery] = useState("");
  const [publicationTopic, setPublicationTopic] = useState("All topics");
  const [publicationYear, setPublicationYear] = useState("All years");
  const [visiblePublicationCount, setVisiblePublicationCount] = useState(15);

  const openDocument = (document: PortfolioDocument) => {
    setActiveDoc(document);
    if (window.matchMedia("(max-width: 767px)").matches) {
      window.history.pushState({ mobilePdfViewer: true }, "");
      mobileHistoryAdded.current = true;
    }
  };

  const closeDocument = () => {
    if (mobileHistoryAdded.current) {
      window.history.back();
      return;
    }
    setActiveDoc(null);
  };

  useEffect(() => {
    if (!activeDoc) return;
    const previousOverflow = document.body.style.overflow;
    if (window.matchMedia("(max-width: 767px)").matches) {
      document.body.style.overflow = "hidden";
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDocument();
    };
    const onPopState = () => {
      mobileHistoryAdded.current = false;
      setActiveDoc(null);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeDoc]);

  const publicationTopics = useMemo(
    () => ["All topics", ...Array.from(new Set(publicationIndex.map((entry) => entry.topic))).sort()],
    [],
  );
  const publicationYears = useMemo(
    () => [
      "All years",
      ...Array.from(new Set(publicationIndex.map((entry) => entry.year).filter((year): year is number => year !== null))).sort((a, b) => b - a).map(String),
    ],
    [],
  );
  const filteredPublications = useMemo(() => {
    const query = publicationQuery.trim().toLowerCase();
    return publicationIndex.filter((entry) => {
      const matchesQuery =
        !query ||
        entry.title.toLowerCase().includes(query) ||
        entry.summary.toLowerCase().includes(query) ||
        entry.topic.toLowerCase().includes(query);
      const matchesTopic = publicationTopic === "All topics" || entry.topic === publicationTopic;
      const matchesYear =
        publicationYear === "All years" ||
        (entry.year !== null && String(entry.year) === publicationYear);
      return matchesQuery && matchesTopic && matchesYear;
    });
  }, [publicationQuery, publicationTopic, publicationYear]);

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

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {documents.map((d, i) => (
            <motion.article
              key={d.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              onClick={() => openDocument(d)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openDocument(d);
                }
              }}
              className="group cursor-pointer rounded-2xl overflow-hidden border border-border/60 bg-card/40 hover:-translate-y-1 focus:-translate-y-1 focus-visible:-translate-y-1 hover:border-gold/70 focus:border-gold/70 focus-visible:border-gold/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 hover:bg-card/60 focus:bg-card/60 focus-visible:bg-card/60 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-navy-deep border-b border-border/60 overflow-hidden">
                <img
                  src={d.thumbnail}
                  alt={`First page preview of ${d.title}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-top opacity-100 transition-transform duration-500 group-hover:scale-[1.04] group-focus:scale-[1.04] group-focus-visible:scale-[1.04]"
                />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-border/60 bg-background px-3 py-1.5 text-xs text-foreground shadow-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus:opacity-100 group-focus-visible:opacity-100">
                  <Eye className="h-3.5 w-3.5 text-gold" /> Preview &amp; read
                </span>
              </div>

              {/* Card body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <h2 className="font-display text-xl lg:text-2xl text-balance group-hover:text-gold-soft transition-colors">
                  {d.title}
                </h2>

                <div className="mt-5 pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                  <span>PDF Document</span>
                  <span className="text-gold group-hover:text-gold-soft transition-colors">
                    Read document
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <section className="mt-20 border-t border-border/60 pt-14" aria-labelledby="publication-index-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-xs uppercase tracking-widest text-gold">Publications</div>
              <h2 id="publication-index-heading" className="mt-3 font-display text-3xl lg:text-4xl">
                Publication Index
              </h2>
            </div>
            <div className="text-sm text-muted-foreground">
              {publicationIndex.length} publications
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px_160px]">
            <label className="relative block">
              <span className="sr-only">Search publications</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={publicationQuery}
                onChange={(event) => {
                  setPublicationQuery(event.target.value);
                  setVisiblePublicationCount(15);
                }}
                placeholder="Search publications"
                className="h-11 w-full rounded-lg border border-border/60 bg-card/40 pl-10 pr-3 text-sm outline-none transition-colors focus:border-gold/70"
              />
            </label>
            <label>
              <span className="sr-only">Topic</span>
              <select
                value={publicationTopic}
                onChange={(event) => {
                  setPublicationTopic(event.target.value);
                  setVisiblePublicationCount(15);
                }}
                className="h-11 w-full rounded-lg border border-border/60 bg-card/40 px-3 text-sm outline-none transition-colors focus:border-gold/70"
              >
                {publicationTopics.map((topic) => <option key={topic}>{topic}</option>)}
              </select>
            </label>
            <label>
              <span className="sr-only">Year</span>
              <select
                value={publicationYear}
                onChange={(event) => {
                  setPublicationYear(event.target.value);
                  setVisiblePublicationCount(15);
                }}
                className="h-11 w-full rounded-lg border border-border/60 bg-card/40 px-3 text-sm outline-none transition-colors focus:border-gold/70"
              >
                {publicationYears.map((year) => <option key={year}>{year}</option>)}
              </select>
            </label>
          </div>

          <div className="mt-6 hidden overflow-hidden rounded-2xl border border-border/60 md:block">
            <div className="grid grid-cols-[minmax(220px,2fr)_160px_90px_minmax(220px,2fr)_180px] gap-4 border-b border-border/60 bg-card/50 px-5 py-3 text-[11px] uppercase tracking-widest text-muted-foreground">
              <span>Title</span><span>Topic</span><span>Year</span><span>Summary</span><span>Access</span>
            </div>
            {filteredPublications.slice(0, visiblePublicationCount).map((entry) => (
              <div key={entry.title} className="grid grid-cols-[minmax(220px,2fr)_160px_90px_minmax(220px,2fr)_180px] items-center gap-4 border-b border-border/40 px-5 py-5 last:border-b-0">
                <div className="font-display text-base">{entry.title}</div>
                <div className="text-sm text-muted-foreground">{entry.topic}</div>
                <div className="text-sm text-muted-foreground">{entry.year ?? "—"}</div>
                <div className="text-sm text-muted-foreground">{entry.summary}</div>
                <div>
                  {entry.file ? (
                    <button
                      type="button"
                      onClick={() => {
                        const doc = documents.find((item) => item.href === entry.file);
                        if (doc) openDocument(doc);
                      }}
                      className="min-h-11 text-sm text-gold hover:text-gold-soft"
                    >
                      Read document
                    </button>
                  ) : (
                    <Link
                      to="/contact"
                      search={{ paper: entry.title }}
                      className="inline-flex min-h-11 items-center text-sm text-gold hover:text-gold-soft"
                    >
                      Request this paper
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3 md:hidden">
            {filteredPublications.slice(0, visiblePublicationCount).map((entry) => (
              <article key={entry.title} className="rounded-2xl border border-border/60 bg-card/40 p-5">
                <h3 className="font-display text-lg">{entry.title}</h3>
                <dl className="mt-4 grid grid-cols-[70px_1fr] gap-x-3 gap-y-2 text-sm">
                  <dt className="text-muted-foreground">Topic</dt><dd>{entry.topic}</dd>
                  <dt className="text-muted-foreground">Year</dt><dd>{entry.year ?? "—"}</dd>
                  <dt className="text-muted-foreground">Summary</dt><dd className="text-muted-foreground">{entry.summary}</dd>
                </dl>
                {entry.file ? (
                  <button
                    type="button"
                    onClick={() => {
                      const doc = documents.find((item) => item.href === entry.file);
                      if (doc) openDocument(doc);
                    }}
                    className="mt-4 min-h-11 text-sm text-gold"
                  >
                    Read document
                  </button>
                ) : (
                  <Link
                    to="/contact"
                    search={{ paper: entry.title }}
                    className="mt-4 inline-flex min-h-11 items-center text-sm text-gold"
                  >
                    Request this paper
                  </Link>
                )}
              </article>
            ))}
          </div>

          {filteredPublications.length === 0 && (
            <div className="mt-6 rounded-2xl border border-border/60 p-8 text-center text-sm text-muted-foreground">
              No publications match these filters.
            </div>
          )}
          {visiblePublicationCount < filteredPublications.length && (
            <div className="mt-6 text-center">
              <Button
                type="button"
                variant="outline"
                onClick={() => setVisiblePublicationCount((count) => count + 15)}
              >
                Load more
              </Button>
            </div>
          )}
        </section>

        <div className="mt-14">
          <Button asChild size="lg" className="bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90 transition-all hover:-translate-y-0.5">
            <Link to="/contact">Request the full files</Link>
          </Button>
        </div>
      </div>

      {/* In-page PDF viewer modal */}
      <AnimatePresence>
        {activeDoc && (
          <>
            <MobilePdfViewer document={activeDoc} onClose={closeDocument} />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 hidden md:flex bg-background/85 backdrop-blur-md items-center justify-center p-4 sm:p-6"
              onClick={closeDocument}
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
                  <div className="text-[10px] uppercase tracking-widest text-teal">PDF Document</div>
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
                    onClick={closeDocument}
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
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
