import { Link } from "@tanstack/react-router";
import logo from "@/assets/abbah-logo.png";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="Abbah Consulting" className="h-10 w-10 rounded-md ring-1 ring-border/60 object-cover" />
            <div>
              <div className="font-display text-lg">Abbah Consulting</div>
              <div className="text-xs text-muted-foreground tracking-widest uppercase">Strategy · Intelligence · Growth</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-muted-foreground max-w-sm">
            We help Nigerian MSMEs and startups turn ambition into structured, measurable growth.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Explore</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-foreground text-muted-foreground">Home</Link></li>
            <li><Link to="/services" className="hover:text-foreground text-muted-foreground">Services</Link></li>
            <li><Link to="/about" className="hover:text-foreground text-muted-foreground">About</Link></li>
            <li><Link to="/profile" className="hover:text-foreground text-muted-foreground">Profile</Link></li>
            <li><Link to="/contact" className="hover:text-foreground text-muted-foreground">Contact</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Get in touch</div>
          <p className="text-sm text-muted-foreground">
            Ready to talk strategy? Send us the shape of the problem we'll come back with a way through.
          </p>
          <Link
            to="/contact"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-soft transition-colors"
          >
            Start a conversation →
          </Link>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-5 flex flex-col md:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Abbah Consulting™. All rights reserved.</div>
          <div>Founded August 2025 · Nigeria</div>
        </div>
      </div>
    </footer>
  );
}
