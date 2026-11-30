import { Link } from "@tanstack/react-router";
import { Leaf } from "lucide-react";
import { useEco } from "@/lib/eco-store";

const links = [
  { to: "/map", label: "ecomaps" },
  { to: "/travellers", label: "travellers" },
  { to: "/missions", label: "missions" },
  { to: "/citywatch", label: "citywatch" },
  { to: "/rewards", label: "rewards" },
] as const;

export function SiteNav() {
  const { coins } = useEco();
  return (
    <header className="sticky top-0 z-[1000] bg-background/85 backdrop-blur-md border-b border-foreground/10">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <Link to="/" className="font-display text-xl font-bold shrink-0">gaiagro<span className="text-accent">*</span></Link>
        <nav className="flex flex-1 gap-1.5 overflow-x-auto">
          {links.map((l) => (
            <Link key={l.to} to={l.to}
              className="shrink-0 rounded-full border border-foreground px-3.5 py-1 font-display text-xs font-semibold transition-colors hover:bg-foreground hover:text-background"
              activeProps={{ className: "bg-foreground text-background" }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link to="/rewards" className="flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-display text-xs font-bold text-accent-foreground">
          <Leaf className="h-3.5 w-3.5" /> {coins}
        </Link>
      </div>
    </header>
  );
}

export function PageTitle({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-12 pb-8">
      <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent">{kicker}</p>
      <h1 className="mt-2 font-display text-5xl font-bold leading-none md:text-7xl">{title}<span className="text-accent">*</span></h1>
      {children && <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{children}</p>}
    </div>
  );
}
