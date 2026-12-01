import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Clock3, Download, MapPin, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { PageTitle } from "@/components/site-nav";
import { ReportCard, ReportDetail } from "@/components/report-ui";
import { MapFrame } from "@/components/map-frame";
import { reportCategories, reportStatuses, statusColor, type Report, type ReportCategory, type ReportStatus } from "@/lib/data";
import { useEco } from "@/lib/eco-store";
import { useI18n } from "@/lib/i18n";
import { categoryText, localizeReport, statusText } from "@/lib/localization";
import { averageResolutionDays, averageResponseHours, isOpen, reportCsv } from "@/lib/report-stats";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [
    { title: "CityWatch authority dashboard — GaiaGro" },
    { name: "description", content: "Review, prioritise and resolve CityWatch reports with operational metrics and hotspot mapping." },
    { property: "og:title", content: "CityWatch authority dashboard — GaiaGro" },
    { property: "og:description", content: "Municipality tools for managing public issue reports." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: AdminDashboard,
});

const cats = Object.keys(reportCategories) as ReportCategory[];
const input = "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm";

function AdminDashboard() {
  const { reports, user, setStatus } = useEco();
  const { tx, language, formatNumber } = useI18n();
  const [status, setStatusFilter] = useState<"all" | ReportStatus>("all");
  const [category, setCategory] = useState<"all" | ReportCategory>("all");
  const [area, setArea] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(reports[0]?.id ?? null);
  const areas = useMemo(() => [...new Set(reports.map((r) => r.area))].sort(), [reports]);
  const filtered = reports.filter((r) => (status === "all" || r.status === status) && (category === "all" || r.category === category) && (area === "all" || r.area === area));
  const selected = reports.find((r) => r.id === selectedId && filtered.includes(r)) ?? filtered[0];
  const open = reports.filter(isOpen);
  const hotspots = Object.values(open.reduce<Record<string, { lat: number; lng: number; count: number }>>((acc, r) => {
    const current = acc[r.area] ?? { lat: 0, lng: 0, count: 0 };
    acc[r.area] = { lat: current.lat + r.lat, lng: current.lng + r.lng, count: current.count + 1 };
    return acc;
  }, {})).map((h) => ({ lat: h.lat / h.count, lng: h.lng / h.count, count: h.count }));

  if (user?.role !== "admin") return <main className="mx-auto max-w-xl px-4 py-20 text-center"><ShieldCheck className="mx-auto h-14 w-14 text-accent" /><h1 className="mt-5 font-display text-4xl font-bold">{tx("authority access required", "الوصول مخصص للجهات المختصة")}</h1><p className="mt-4 text-muted-foreground">{tx("Sign in with an authority account and organisation details or organisation SSO to manage reports.", "سجّل الدخول بحساب جهة مختصة مع بيانات المؤسسة أو الدخول الموحد لإدارة البلاغات.")}</p><Link to="/login" className="mt-6 inline-block rounded-full bg-foreground px-6 py-3 font-display text-xs font-bold text-background">{tx("authority sign in", "دخول الجهة المختصة")}</Link></main>;

  const exportData = () => {
    const blob = new Blob([reportCsv(filtered)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = "gaiagro-citywatch.csv"; anchor.click();
    URL.revokeObjectURL(url);
    toast.success(tx("CSV exported", "تم تصدير ملف CSV"));
  };

  return <main>
    <PageTitle kicker={user.company ?? tx("municipality", "البلدية")} title={tx("authority dashboard", "لوحة الجهة المختصة")}>{tx("Review incoming reports, communicate every decision and see where issues cluster.", "راجع البلاغات الواردة ووضّح كل قرار وحدد الأماكن التي تتجمع فيها المشكلات.")}</PageTitle>
    <div className="mx-auto max-w-7xl px-4">
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[[open.length, tx("open backlog", "البلاغات المفتوحة"), "bg-ember"], [reports.filter((r) => r.status === "Submitted").length, tx("awaiting review", "بانتظار المراجعة"), "bg-sun"], [averageResponseHours(reports), tx("avg response hours", "متوسط الاستجابة بالساعات"), "bg-sky"], [averageResolutionDays(reports), tx("avg resolution days", "متوسط الحل بالأيام"), "bg-leaf"]].map(([value, label, color]) => <div key={String(label)} className={`rounded-3xl border-2 border-foreground p-5 ${color}`}><Clock3 className="h-5 w-5" /><p className="mt-3 font-display text-3xl font-extrabold">{formatNumber(Number(value), { maximumFractionDigits: 1 })}</p><p className="mt-1 font-display text-xs font-semibold">{label}</p></div>)}
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border-2 border-foreground bg-card p-6"><h2 className="font-display text-xl font-bold">{tx("open reports by category", "البلاغات المفتوحة حسب الفئة")}</h2><div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">{cats.map((cat) => <div key={cat} className="rounded-2xl bg-muted p-4"><span className="text-2xl">{reportCategories[cat].icon}</span><p className="mt-2 font-display text-2xl font-bold">{formatNumber(open.filter((r) => r.category === cat).length)}</p><p className="mt-1 text-xs">{categoryText(cat, language)}</p></div>)}</div></section>
        <section className="overflow-hidden rounded-3xl border-2 border-foreground bg-card"><div className="flex items-center gap-2 px-5 py-3"><MapPin className="h-4 w-4" /><h2 className="font-display text-lg font-bold">{tx("open-issue hotspots", "بؤر المشكلات المفتوحة")}</h2></div><div className="h-72"><MapFrame markers={open.map((r) => ({ id: r.id, lat: r.lat, lng: r.lng, icon: reportCategories[r.category].icon, color: statusColor[r.status] }))} heat={hotspots} onSelect={setSelectedId} /></div></section>
      </div>

      <section className="mt-8 overflow-hidden rounded-3xl border-2 border-foreground bg-card">
        <div className="flex flex-wrap items-end gap-3 border-b-2 border-foreground p-5">
          <div className="me-auto"><h2 className="font-display text-xl font-bold">{tx("incoming report queue", "قائمة البلاغات الواردة")}</h2><p className="mt-1 text-xs text-muted-foreground">{formatNumber(filtered.length)} {tx("matching reports", "بلاغاً مطابقاً")}</p></div>
          <label className="text-xs">{tx("Status", "الحالة")}<select value={status} onChange={(e) => setStatusFilter(e.target.value as "all" | ReportStatus)} className={`${input} mt-1 min-w-36`}><option value="all">{tx("All statuses", "كل الحالات")}</option>{reportStatuses.map((s) => <option key={s} value={s}>{statusText(s, language)}</option>)}</select></label>
          <label className="text-xs">{tx("Category", "الفئة")}<select value={category} onChange={(e) => setCategory(e.target.value as "all" | ReportCategory)} className={`${input} mt-1 min-w-36`}><option value="all">{tx("All categories", "كل الفئات")}</option>{cats.map((c) => <option key={c} value={c}>{categoryText(c, language)}</option>)}</select></label>
          <label className="text-xs">{tx("Area", "المنطقة")}<select value={area} onChange={(e) => setArea(e.target.value)} className={`${input} mt-1 min-w-32`}><option value="all">{tx("All areas", "كل المناطق")}</option>{areas.map((a) => <option key={a} value={a}>{localizeReport(reports.find((r) => r.area === a)!, language).area}</option>)}</select></label>
          <button onClick={exportData} className="flex items-center gap-2 rounded-full border-2 border-foreground px-4 py-2.5 font-display text-xs font-bold"><Download className="h-4 w-4" />CSV</button>
        </div>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_420px]">
          <ul className="max-h-[760px] divide-y divide-foreground/15 overflow-y-auto">{filtered.map((r) => <li key={r.id} className={selected?.id === r.id ? "bg-secondary" : ""}><ReportCard report={r} onOpen={() => setSelectedId(r.id)} /></li>)}{filtered.length === 0 && <li className="p-8 text-center text-sm text-muted-foreground">{tx("No reports match these filters.", "لا توجد بلاغات مطابقة لهذه الخيارات.")}</li>}</ul>
          {selected && <ReportEditor key={selected.id} report={selected} onSave={(nextStatus, note, duplicateOf) => { setStatus(selected.id, nextStatus, note, duplicateOf); toast.success(tx("Update saved and added to the public timeline", "تم حفظ التحديث وإضافته إلى الجدول الزمني العام")); }} />}
        </div>
      </section>
    </div>
  </main>;
}

function ReportEditor({ report, onSave }: { report: Report; onSave: (status: ReportStatus, note?: string, duplicateOf?: string) => void }) {
  const { tx, language } = useI18n();
  const [nextStatus, setNextStatus] = useState<ReportStatus>(report.status);
  const [note, setNote] = useState("");
  const [duplicateOf, setDuplicateOf] = useState(report.duplicateOf ?? "");
  const view = localizeReport(report, language);
  return <aside className="border-t-2 border-foreground p-5 lg:border-s-2 lg:border-t-0">
    <ReportDetail report={report} />
    <div className="mt-4 h-52 overflow-hidden rounded-2xl border-2 border-foreground"><MapFrame markers={[{ id: report.id, lat: report.lat, lng: report.lng, icon: reportCategories[report.category].icon, color: statusColor[report.status] }]} selectedId={report.id} flyTo={[report.lat, report.lng]} zoom={14} /></div>
    <p className="mt-2 text-xs text-muted-foreground" dir="ltr">{report.lat.toFixed(5)}, {report.lng.toFixed(5)}</p>
    <div className="mt-5 space-y-3 border-t-2 border-foreground/15 pt-5">
      <label className="block text-sm font-medium">{tx("Change status", "تغيير الحالة")}<select value={nextStatus} onChange={(e) => setNextStatus(e.target.value as ReportStatus)} className={`${input} mt-1`}>{reportStatuses.map((s) => <option key={s} value={s}>{statusText(s, language)}</option>)}</select></label>
      <label className="block text-sm font-medium">{tx("Public note for the reporter", "ملاحظة عامة لمقدم البلاغ")}<textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder={tx("Explain the review, work planned or resolution…", "اشرح المراجعة أو العمل المخطط أو الحل…")} className={`${input} mt-1 resize-none`} /></label>
      <label className="block text-sm font-medium">{tx("Duplicate reference (optional)", "مرجع البلاغ الأصلي للتكرار (اختياري)")}<input value={duplicateOf} onChange={(e) => setDuplicateOf(e.target.value.toUpperCase())} placeholder="CW-1031" className={`${input} mt-1`} dir="ltr" /></label>
      <button onClick={() => onSave(nextStatus, note.trim() || undefined, duplicateOf.trim() || undefined)} className="w-full rounded-full bg-foreground py-3 font-display text-xs font-bold text-background">{tx("save update", "حفظ التحديث")}</button>
      <div className="grid grid-cols-2 gap-2"><button onClick={() => { setNextStatus("Rejected"); onSave("Rejected", note.trim() || tx("Rejected after authority review.", "تم الرفض بعد مراجعة الجهة المختصة.")); }} className="rounded-full border-2 border-foreground py-2 font-display text-[11px] font-bold">{tx("reject report", "رفض البلاغ")}</button><button onClick={() => { if (!duplicateOf.trim()) { toast.error(tx("Enter the original report reference first", "أدخل مرجع البلاغ الأصلي أولاً")); return; } setNextStatus("Rejected"); onSave("Rejected", note.trim() || `${tx("Duplicate of", "مكرر عن")} ${duplicateOf}`, duplicateOf); }} className="rounded-full border-2 border-foreground py-2 font-display text-[11px] font-bold">{tx("mark duplicate", "تحديد كمكرر")}</button></div>
      <p className="text-xs text-muted-foreground">{tx("Every update is timestamped, shown to the reporter and included in the public timeline.", "يتم تسجيل وقت كل تحديث وعرضه لمقدم البلاغ وفي الجدول الزمني العام.")} · {view.id}</p>
    </div>
  </aside>;
}
