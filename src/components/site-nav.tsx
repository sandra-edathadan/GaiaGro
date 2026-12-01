import { Link } from "@tanstack/react-router";
import { Bell, Languages, Leaf, LogIn, ShieldCheck, User } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import logo from "@/assets/gaiagro-logo.png";
import { useEco } from "@/lib/eco-store";
import { useI18n } from "@/lib/i18n";
import { noticeText, statusText } from "@/lib/localization";
import type { ReportStatus } from "@/lib/data";

export function SiteNav() {
  const { coins, user, notices, readNotices } = useEco();
  const { language, setLanguage, tx, formatDate, formatNumber } = useI18n();
  const links = [
    { to: "/map", label: tx("map", "الخريطة") },
    { to: "/missions", label: tx("missions", "المهام") },
    { to: "/citywatch", label: tx("citywatch", "مراقبة المدينة") },
    { to: "/wallet", label: tx("wallet", "المحفظة") },
  ] as const;
  const unread = notices.filter((n) => !n.read).length;
  return (
    <header className="sticky top-0 z-[1000] border-b border-foreground/10 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-3 md:gap-3 md:px-4">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="GaiaGro home">
          <img src={logo} alt="" width={38} height={38} className="h-[38px] w-[38px] object-contain" />
          <span className="font-display text-xl font-bold">gaiagro<span className="text-accent">*</span></span>
        </Link>
        <nav aria-label={tx("Main navigation", "التنقل الرئيسي")} className="flex flex-1 gap-1.5 overflow-x-auto">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="shrink-0 rounded-full border border-foreground px-3.5 py-1 font-display text-xs font-semibold transition-colors hover:bg-foreground hover:text-background" activeProps={{ className: "bg-foreground text-background" }}>{l.label}</Link>
          ))}
          {user?.role === "admin" && (
            <Link to="/admin" className="flex shrink-0 items-center gap-1 rounded-full border border-foreground bg-plum px-3.5 py-1 font-display text-xs font-semibold" activeProps={{ className: "bg-foreground text-background" }}><ShieldCheck className="h-3.5 w-3.5" /> {tx("authority", "الجهة")}</Link>
          )}
        </nav>
        <button onClick={() => setLanguage(language === "en" ? "ar" : "en")} aria-label={tx("Switch to Arabic", "Switch to English")} className="flex shrink-0 items-center gap-1.5 rounded-full border border-foreground bg-card px-3 py-1.5 font-display text-xs font-bold">
          <Languages className="h-4 w-4" /> {language === "en" ? "العربية" : "English"}
        </button>
        <Link to="/wallet" aria-label={`${formatNumber(coins)} ${tx("EcoCoins", "عملات بيئية")}`} className="flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-display text-xs font-bold text-accent-foreground">
          <Leaf className="h-3.5 w-3.5" /> {formatNumber(coins)}
        </Link>
        {user && (
          <Popover onOpenChange={(o) => { if (!o) readNotices(); }}>
            <PopoverTrigger aria-label={tx("Notifications", "الإشعارات")} className="relative shrink-0 rounded-full border border-foreground p-1.5">
              <Bell className="h-4 w-4" />
              {unread > 0 && <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-destructive-foreground">{formatNumber(unread)}</span>}
            </PopoverTrigger>
            <PopoverContent className="z-[1100] w-72">
              <p className="font-display text-sm font-bold">{tx("notifications", "الإشعارات")}</p>
              {notices.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">{tx("Updates on your reports will show here.", "ستظهر هنا تحديثات بلاغاتك.")}</p> : (
                <ul className="mt-2 space-y-2 text-sm">{notices.map((n) => <li key={n.id} className="rounded-lg bg-muted p-2">{noticeText(n.text, language)}<span className="block text-[10px] text-muted-foreground">{formatDate(n.at)}</span></li>)}</ul>
              )}
            </PopoverContent>
          </Popover>
        )}
        {user ? (
          <Link to="/profile" aria-label={tx("Profile", "الملف الشخصي")} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-sun font-display text-xs font-bold">{user.name[0]?.toUpperCase() ?? <User className="h-4 w-4" />}</Link>
        ) : (
          <Link to="/login" className="flex shrink-0 items-center gap-1 rounded-full bg-foreground px-3 py-1 font-display text-xs font-bold text-background"><LogIn className="h-3.5 w-3.5" /> {tx("sign in", "دخول")}</Link>
        )}
      </div>
    </header>
  );
}

export function PageTitle({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-12">
      <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent">{kicker}</p>
      <h1 className="mt-2 font-display text-4xl font-bold leading-tight md:text-6xl">{title}<span className="text-accent">*</span></h1>
      {children && <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{children}</p>}
    </div>
  );
}

export function ProgressRing({ value, size = 56, label }: { value: number; size?: number; label?: string }) {
  const { formatNumber } = useI18n();
  const r = size / 2 - 5, c = 2 * Math.PI * r;
  const percent = Math.round(value * 100);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label ?? `${percent}%`} className="shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--muted)" strokeWidth={6} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--accent)" strokeWidth={6} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, value))} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" className="fill-foreground font-display text-[11px] font-bold">{formatNumber(percent)}%</text>
    </svg>
  );
}

export function StatusBadge({ status, color }: { status: ReportStatus; color: string }) {
  const { language } = useI18n();
  return <span className="shrink-0 rounded-full border border-foreground px-2.5 py-0.5 font-display text-[10px] font-bold" style={{ background: color }}>{statusText(status, language)}</span>;
}
