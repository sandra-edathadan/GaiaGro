import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, Phone, Twitter } from "lucide-react";
import logoLight from "@/assets/gaiagro-logo-light.png";
import { useI18n } from "@/lib/i18n";

const socials = [
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/gaiagro" },
  { icon: Twitter, label: "X", href: "https://x.com/gaiagro" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/gaiagro" },
  { icon: Linkedin, label: "Linkedin", href: "https://linkedin.com/company/gaiagro" },
];

export function SiteFooter() {
  const { tx } = useI18n();
  return (
    <footer className="mt-24 bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-3" aria-label="GaiaGro home">
            <img src={logoLight} alt="" width={72} height={72} className="h-[72px] w-[72px] object-contain" />
            <span className="font-display text-3xl font-bold">gaiagro<span className="text-sun">*</span></span>
          </Link>
          <p className="mt-3 text-sm opacity-80">{tx("Your eco travel companion for Dubai. Explore green, earn coins, keep the city clean.", "رفيقك للسفر المستدام في دبي. استكشف الأماكن الخضراء واربح العملات وساهم في نظافة المدينة.")}</p>
        </div>
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-widest text-sun">{tx("explore", "استكشف")}</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            <li><Link to="/map" className="hover:underline">{tx("Eco Map", "الخريطة البيئية")}</Link></li>
            <li><Link to="/missions" className="hover:underline">{tx("EcoMissions", "المهام البيئية")}</Link></li>
            <li><Link to="/citywatch" className="hover:underline">{tx("CityWatch", "مراقبة المدينة")}</Link></li>
            <li><Link to="/wallet" className="hover:underline">{tx("EcoCoins wallet", "محفظة العملات البيئية")}</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-widest text-sun">{tx("contact", "تواصل معنا")}</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="mailto:hello@gaiagro.ae" className="flex items-center gap-2 hover:underline"><Mail className="h-4 w-4" /> hello@gaiagro.ae</a></li>
            <li><a href="tel:+971505449025" className="flex items-center gap-2 hover:underline"><Phone className="h-4 w-4" /><span dir="ltr">+971 50 544 9025</span></a></li>
            <li><a href="tel:+971553007804" className="flex items-center gap-2 hover:underline"><Phone className="h-4 w-4" /><span dir="ltr">+971 55 300 7804</span></a></li>
          </ul>
        </div>
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-widest text-sun">{tx("follow us", "تابعنا")}</p>
          <div className="mt-3 flex gap-2">
            {socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="rounded-full border border-background/40 p-2 hover:bg-background hover:text-foreground"><s.icon className="h-4 w-4" /></a>)}
          </div>
          <p className="mt-6 text-xs opacity-70">{tx("For partner venues and municipalities:", "للأماكن الشريكة والبلديات:")} <a href="mailto:partners@gaiagro.ae" className="underline">partners@gaiagro.ae</a></p>
        </div>
      </div>
      <div className="border-t border-background/15 py-4 text-center text-xs opacity-60">{tx("© 2026 GaiaGro · Dubai, UAE · Privacy · Terms", "© ٢٠٢٦ GaiaGro · دبي، الإمارات · الخصوصية · الشروط")}</div>
    </footer>
  );
}
