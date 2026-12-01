import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BarChart3, CheckCircle2, Clock3, Map as MapIcon, Plus, ShieldCheck, ThumbsUp } from "lucide-react";
import { PageTitle } from "@/components/site-nav";
import { ReportCard, ReportDetail, ReportDialog } from "@/components/report-ui";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { reportCategories, type ReportCategory } from "@/lib/data";
import { useEco } from "@/lib/eco-store";
import { useI18n } from "@/lib/i18n";
import { categoryText, localizeReport } from "@/lib/localization";
import { averageResolutionDays, resolutionRate } from "@/lib/report-stats";

export const Route = createFileRoute("/citywatch")({
  head: () => ({
    meta: [
      { title: "CityWatch public dashboard — GaiaGro" },
      { name: "description", content: "Report environmental issues in Dubai and follow public cases, resolution rates and your impact." },
      { property: "og:title", content: "CityWatch public dashboard — GaiaGro" },
      { property: "og:description", content: "Report issues, follow every status and see how Dubai resolves them." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CityWatch,
});

const cats = Object.keys(reportCategories) as ReportCategory[];
const chartColors = ["var(--leaf)", "var(--sun)", "var(--sky)", "var(--plum)", "var(--ember)", "var(--stone)"];
const DAY = 86_400_000;

function CityWatch() {
  const { reports, user } = useEco();
  const { tx, language, formatDate, formatNumber } = useI18n();
  const [reporting, setReporting] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = reports.find((r) => r.id === selectedId);
  const resolved = reports.filter((r) => r.status === "Resolved");
  const mine = reports.filter((r) => r.mine);
  const myResolved = mine.filter((r) => r.status === "Resolved");
  const averageDays = averageResolutionDays(reports);
  const latest = Math.max(...reports.map((r) => r.createdAt));
  const trend = Array.from({ length: 7 }, (_, index) => {
    const start = latest - (6 - index) * DAY;
    const dayReports = reports.filter((r) => r.createdAt >= start && r.createdAt < start + DAY);
    return { at: start, count: dayReports.length };
  });
  const maxTrend = Math.max(1, ...trend.map((d) => d.count));
  const categoryCounts = useMemo(() => cats.map((category) => ({ category, count: reports.filter((r) => r.category === category).length })), [reports]);
  const maxCategory = Math.max(1, ...categoryCounts.map((c) => c.count));
  const stats = [
    { label: tx("total reported", "إجمالي البلاغات"), value: formatNumber(reports.length), icon: BarChart3, color: "bg-card" },
    { label: tx("resolved", "تم حلها"), value: formatNumber(resolved.length), icon: CheckCircle2, color: "bg-leaf" },
    { label: tx("in progress", "قيد التنفيذ"), value: formatNumber(reports.filter((r) => r.status === "In progress").length), icon: Clock3, color: "bg-ember" },
    { label: tx("average resolution", "متوسط مدة الحل"), value: `${formatNumber(averageDays, { maximumFractionDigits: 1 })} ${tx("days", "أيام")}`, icon: Clock3, color: "bg-sky" },
  ];

  return (
    <main>
      <PageTitle kicker={tx("public issue dashboard", "لوحة البلاغات العامة")} title={tx("citywatch", "مراقبة المدينة")}>
        {tx("Spot a problem, send it to the right authority, and follow every case openly from submission to resolution.", "لاحظ مشكلة وأرسلها إلى الجهة المختصة، وتابع كل بلاغ بشفافية من الإرسال حتى الحل.")}
      </PageTitle>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex flex-wrap gap-3">
          <button onClick={() => setReporting(true)} className="flex items-center gap-2 rounded-full bg-foreground px-5 py-3 font-display text-xs font-bold text-background"><Plus className="h-4 w-4" />{tx("report an issue", "أبلغ عن مشكلة")}</button>
          <Link to="/map" search={{ mode: "city" }} className="flex items-center gap-2 rounded-full border-2 border-foreground px-5 py-3 font-display text-xs font-bold"><MapIcon className="h-4 w-4" />{tx("open CityWatch map", "افتح خريطة البلاغات")}</Link>
          {user?.role === "admin" && <Link to="/admin" className="flex items-center gap-2 rounded-full border-2 border-foreground bg-plum px-5 py-3 font-display text-xs font-bold"><ShieldCheck className="h-4 w-4" />{tx("authority dashboard", "لوحة الجهة المختصة")}</Link>}
        </div>

        <section aria-label={tx("CityWatch headline numbers", "أرقام مراقبة المدينة الرئيسية")} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => <div key={stat.label} className={`rounded-3xl border-2 border-foreground p-5 ${stat.color}`}><stat.icon className="h-5 w-5" /><p className="mt-3 font-display text-3xl font-extrabold md:text-4xl">{stat.value}</p><p className="mt-1 font-display text-xs font-semibold">{stat.label}</p></div>)}
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <section className="rounded-3xl border-2 border-foreground bg-card p-6">
            <h2 className="font-display text-xl font-bold">{tx("reports by category", "البلاغات حسب الفئة")}</h2>
            <div className="mt-5 space-y-4">
              {categoryCounts.map(({ category, count }, i) => <div key={category}>
                <p className="mb-1.5 flex justify-between gap-3 text-sm"><span>{reportCategories[category].icon} {categoryText(category, language)}</span><strong>{formatNumber(count)}</strong></p>
                <div className="h-3 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full" style={{ width: `${count / maxCategory * 100}%`, background: chartColors[i] }} /></div>
              </div>)}
            </div>
          </section>
          <section className="rounded-3xl border-2 border-foreground bg-card p-6">
            <div className="flex items-start justify-between gap-4"><div><h2 className="font-display text-xl font-bold">{tx("seven-day report trend", "اتجاه البلاغات خلال ٧ أيام")}</h2><p className="mt-1 text-sm text-muted-foreground">{tx("New reports submitted each day", "البلاغات الجديدة المرسلة يومياً")}</p></div><div className="rounded-2xl bg-secondary px-4 py-2 text-center"><p className="font-display text-xl font-bold">{formatNumber(resolutionRate(reports) * 100, { maximumFractionDigits: 0 })}%</p><p className="text-[10px]">{tx("resolution rate", "معدل الحل")}</p></div></div>
            <div className="mt-8 flex h-40 items-end gap-2" role="img" aria-label={tx("Daily report counts for the last seven days", "عدد البلاغات اليومية خلال الأيام السبعة الماضية")}>
              {trend.map((day) => <div key={day.at} className="flex h-full flex-1 flex-col justify-end gap-2 text-center"><span className="text-xs font-semibold">{formatNumber(day.count)}</span><div className="min-h-1 rounded-t-lg bg-accent" style={{ height: `${Math.max(4, day.count / maxTrend * 75)}%` }} /><span className="text-[10px] text-muted-foreground">{formatDate(day.at, { day: "numeric", month: "numeric", year: undefined })}</span></div>)}
            </div>
          </section>
        </div>

        {user && <section className="mt-6 rounded-3xl border-2 border-foreground bg-secondary p-6">
          <h2 className="font-display text-2xl font-bold">{tx("your impact", "أثرك")}</h2>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[[mine.length, tx("reports submitted", "بلاغات أرسلتها")], [myResolved.length, tx("reports resolved", "بلاغات تم حلها")], [mine.filter((r) => r.coinsAwarded).length * 20, tx("EcoCoins earned", "عملات بيئية ربحتها")]].map(([value, label]) => <div key={label} className="rounded-2xl bg-background p-4 text-center"><p className="font-display text-2xl font-extrabold">{formatNumber(Number(value))}</p><p className="mt-1 text-xs">{label}</p></div>)}
          </div>
        </section>}

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
          <section className="overflow-hidden rounded-3xl border-2 border-foreground bg-card">
            <div className="border-b-2 border-foreground px-6 py-4"><h2 className="font-display text-xl font-bold">{tx("all public cases", "جميع البلاغات العامة")}</h2><p className="mt-1 text-sm text-muted-foreground">{tx("Select a case to see its photo, upvotes and full timeline.", "اختر بلاغاً لعرض الصورة والتأييدات والجدول الزمني الكامل.")}</p></div>
            <ul className="divide-y divide-foreground/15">{reports.map((r) => <li key={r.id}><ReportCard report={r} onOpen={() => setSelectedId(r.id)} /></li>)}</ul>
          </section>
          <div className="space-y-6">
            <section className="rounded-3xl border-2 border-foreground bg-leaf p-6">
              <h2 className="font-display text-xl font-bold">{tx("recently resolved", "تم حلها مؤخراً")}</h2>
              <ul className="mt-4 space-y-3">{resolved.slice().sort((a, b) => (b.resolvedAt ?? 0) - (a.resolvedAt ?? 0)).slice(0, 4).map((r) => { const view = localizeReport(r, language); return <li key={r.id}><button onClick={() => setSelectedId(r.id)} className="w-full rounded-2xl bg-background p-3 text-start"><span className="flex items-center gap-2 text-sm font-semibold"><CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />{view.title}</span><span className="mt-1 block text-xs text-muted-foreground">{r.id} · {r.resolvedAt ? formatDate(r.resolvedAt) : ""}</span></button></li>; })}</ul>
            </section>
            <section className="rounded-3xl border-2 border-foreground bg-sun p-6"><ThumbsUp className="h-6 w-6" /><h2 className="mt-3 font-display text-lg font-bold">{tx("support, don't duplicate", "أيّد البلاغ ولا تكرره")}</h2><p className="mt-2 text-sm">{tx("When a matching issue is nearby, upvote it instead. More upvotes help the authority prioritise.", "عند وجود بلاغ مماثل قريب، أيّده بدلاً من تكراره. تساعد التأييدات الجهة على تحديد الأولويات.")}</p></section>
          </div>
        </div>

        {user && <section className="mt-10 overflow-hidden rounded-3xl border-2 border-foreground bg-card">
          <div className="border-b-2 border-foreground px-6 py-4"><h2 className="font-display text-xl font-bold">{tx("my reports", "بلاغاتي")}</h2></div>
          {mine.length ? <ul className="divide-y divide-foreground/15">{mine.map((r) => <li key={r.id}><ReportCard report={r} onOpen={() => setSelectedId(r.id)} /></li>)}</ul> : <div className="p-8 text-center"><p className="text-muted-foreground">{tx("You haven't submitted a report yet.", "لم ترسل أي بلاغ بعد.")}</p><button onClick={() => setReporting(true)} className="mt-4 rounded-full bg-foreground px-5 py-2 font-display text-xs font-bold text-background">{tx("create your first report", "أنشئ بلاغك الأول")}</button></div>}
        </section>}
      </div>

      <ReportDialog open={reporting} onOpenChange={setReporting} onViewReport={setSelectedId} />
      <Dialog open={!!selected} onOpenChange={(open) => { if (!open) setSelectedId(null); }}><DialogContent className="z-[1200] max-h-[90vh] max-w-lg overflow-y-auto rounded-3xl border-2 border-foreground"><DialogTitle className="sr-only">{selected?.title}</DialogTitle>{selected && <ReportDetail report={selected} />}</DialogContent></Dialog>
    </main>
  );
}
