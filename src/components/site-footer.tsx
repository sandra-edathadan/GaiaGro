import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, Phone, Twitter } from "lucide-react";

const socials = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/gaiagro" },
  { icon: Twitter, label: "X", href: "https://x.com/gaiagro" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/gaiagro" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/company/gaiagro" },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-3xl font-bold">gaiagro<span className="text-sun">*</span></p>
          <p className="mt-3 text-sm opacity-80">Your eco travel companion for Dubai. Explore green, earn coins, keep the city clean.</p>
        </div>
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-widest text-sun">explore</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li><Link to="/map" className="hover:underline">Eco Map</Link></li>
            <li><Link to="/missions" className="hover:underline">EcoMissions</Link></li>
            <li><Link to="/citywatch" className="hover:underline">CityWatch</Link></li>
            <li><Link to="/wallet" className="hover:underline">EcoCoins wallet</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-widest text-sun">contact</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="mailto:hello@gaiagro.ae" className="flex items-center gap-2 hover:underline"><Mail className="h-4 w-4" /> hello@gaiagro.ae</a></li>
            <li><a href="tel:+971505449025" className="flex items-center gap-2 hover:underline"><Phone className="h-4 w-4" /> +971 50 544 9025</a></li>
            <li><a href="tel:+971553007804" className="flex items-center gap-2 hover:underline"><Phone className="h-4 w-4" /> +971 55 300 7804</a></li>
          </ul>
        </div>
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-widest text-sun">follow us</p>
          <div className="mt-3 flex gap-2">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="rounded-full border border-background/40 p-2 hover:bg-background hover:text-foreground"><s.icon className="h-4 w-4" /></a>
            ))}
          </div>
          <p className="mt-6 text-xs opacity-70">For partner venues and municipalities: <a href="mailto:partners@gaiagro.ae" className="underline">partners@gaiagro.ae</a></p>
        </div>
      </div>
      <div className="border-t border-background/15 py-4 text-center text-xs opacity-60">© 2026 GaiaGro · Dubai, UAE · Privacy · Terms</div>
    </footer>
  );
}
