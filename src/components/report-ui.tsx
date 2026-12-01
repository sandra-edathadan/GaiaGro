import { useState } from "react";
import { Camera, CheckCircle2, LocateFixed, ThumbsUp } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MapFrame } from "@/components/map-frame";
import { StatusBadge } from "@/components/site-nav";
import { reportCategories, statusColor, type Report, type ReportCategory } from "@/lib/data";
import { findDuplicate } from "@/lib/eco-rules";
import { useEco } from "@/lib/eco-store";
import { useI18n } from "@/lib/i18n";
import { authorityText, categoryText, localizeReport, statusText } from "@/lib/localization";

const cats = Object.keys(reportCategories) as ReportCategory[];

export function ReportDetail({ report }: { report: Report }) {
  const { upvote, upvoted } = useEco();
  const { tx, language, formatDate, formatNumber } = useI18n();
  const view = localizeReport(report, language);
  const cat = reportCategories[report.category];
  return (
    <div>
      {report.photo ? <img src={report.photo} alt={view.title} className="aspect-video w-full rounded-2xl border-2 border-foreground object-cover" /> : <div className="flex aspect-video w-full items-center justify-center rounded-2xl border-2 border-foreground bg-muted text-5xl">{cat.icon}</div>}
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <p className="font-display text-[11px] text-muted-foreground">{report.id} · {categoryText(report.category, language)}</p>
          <h3 className="font-display text-lg font-bold leading-tight">{view.title}</h3>
          <p className="text-sm text-muted-foreground">📍 {view.area} · {tx("goes to", "تُرسل إلى")} {authorityText(report.category, language)}</p>
        </div>
        <StatusBadge status={report.status} color={statusColor[report.status]} />
      </div>
      {report.duplicateOf && <p className="mt-2 rounded-lg bg-muted p-2 text-xs">{tx("Marked as duplicate of", "تم تحديده كمكرر عن")} {report.duplicateOf}</p>}
      <button disabled={upvoted.includes(report.id)} onClick={() => { upvote(report.id); toast.success(tx("Upvoted — this helps the authority prioritise", "تم التأييد — يساعد ذلك الجهة على تحديد الأولويات")); }} className="mt-4 flex items-center gap-2 rounded-full border-2 border-foreground px-4 py-1.5 font-display text-xs font-bold disabled:bg-secondary">
        <ThumbsUp className="h-3.5 w-3.5" /> {formatNumber(report.upvotes)} · {upvoted.includes(report.id) ? tx("upvoted", "تم التأييد") : tx("upvote", "أيّد")}
      </button>
      <ol className="mt-5 space-y-3 border-s-2 border-foreground/20 ps-4">
        {report.timeline.map((entry, i) => <li key={i} className="relative">
          <span className="absolute -start-[23px] top-1 h-3 w-3 rounded-full border border-foreground" style={{ background: statusColor[entry.status] }} />
          <p className="text-sm font-semibold">{statusText(entry.status, language)}</p>
          <p className="text-xs text-muted-foreground">{formatDate(entry.at)}{entry.note ? ` — ${entry.note}` : ""}</p>
        </li>)}
      </ol>
    </div>
  );
}

export function ReportCard({ report, onOpen }: { report: Report; onOpen?: () => void }) {
  const { language, formatDate, formatNumber } = useI18n();
  const view = localizeReport(report, language);
  const cat = reportCategories[report.category];
  return (
    <button type="button" onClick={onOpen} className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-5 py-4 text-start hover:bg-muted/60">
      {report.photo ? <img src={report.photo} alt="" className="h-12 w-12 rounded-xl object-cover" /> : <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-2xl">{cat.icon}</span>}
      <span className="min-w-0">
        <span className="block font-display text-[11px] text-muted-foreground">{report.id} · {formatDate(report.createdAt)} · {view.area}</span>
        <span className="block truncate font-medium">{view.title}</span>
        <span className="block truncate text-xs text-muted-foreground">{categoryText(report.category, language)} · 👍 {formatNumber(report.upvotes)}</span>
      </span>
      <StatusBadge status={report.status} color={statusColor[report.status]} />
    </button>
  );
}

export function ReportDialog({ open, onOpenChange, onViewReport }: { open: boolean; onOpenChange: (o: boolean) => void; onViewReport?: (id: string) => void }) {
  const { reports, addReport, upvote } = useEco();
  const { tx, language } = useI18n();
  const [category, setCategory] = useState<ReportCategory | null>(null);
  const [pin, setPin] = useState<[number, number] | null>(null);
  const [photo, setPhoto] = useState<string | undefined>();
  const [title, setTitle] = useState("");
  const [area, setArea] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const reset = () => { setCategory(null); setPin(null); setPhoto(undefined); setTitle(""); setArea(""); setDone(null); };
  const close = (o: boolean) => { onOpenChange(o); if (!o) reset(); };
  const dup = category && pin ? findDuplicate(reports, category, { lat: pin[0], lng: pin[1] }) : undefined;
  const locate = () => {
    const fallback = () => setPin([25.2, 55.27]);
    if (!navigator.geolocation) return fallback();
    navigator.geolocation.getCurrentPosition((p) => setPin([p.coords.latitude, p.coords.longitude]), fallback, { timeout: 4000 });
  };
  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="z-[1200] max-h-[92vh] max-w-lg overflow-y-auto rounded-3xl border-2 border-foreground">
        {done ? <div className="py-4 text-center">
          <CheckCircle2 className="mx-auto h-16 w-16 text-accent" />
          <DialogTitle className="mt-3 font-display text-2xl">{tx("report sent", "تم إرسال البلاغ")}</DialogTitle>
          <DialogDescription className="mt-2">{tx("Your reference number", "رقم المرجع الخاص بك")}</DialogDescription>
          <p className="mx-auto mt-2 w-fit rounded-full border-2 border-dashed border-foreground px-5 py-2 font-display text-lg font-bold" dir="ltr">{done}</p>
          <p className="mt-3 text-sm text-muted-foreground">{tx("You'll get a notification when the status changes, and 20 EcoCoins once the authority accepts it.", "ستصلك رسالة عند تغيير الحالة، وستحصل على ٢٠ عملة بيئية عند قبول الجهة للبلاغ.")}</p>
          <div className="mt-5 flex justify-center gap-2"><button onClick={() => { const id = done; close(false); onViewReport?.(id); }} className="rounded-full bg-foreground px-5 py-2.5 font-display text-xs font-bold text-background">{tx("view report", "عرض البلاغ")}</button><button onClick={() => close(false)} className="rounded-full border-2 border-foreground px-5 py-2.5 font-display text-xs font-bold">{tx("done", "تم")}</button></div>
        </div> : <form className="space-y-4" onSubmit={(e) => {
          e.preventDefault();
          if (!category || !pin || !title.trim()) { toast.error(tx("Pick a category, drop a pin and describe the issue", "اختر الفئة وحدد الموقع وصف المشكلة")); return; }
          setDone(addReport({ title: title.trim(), category, area: area.trim() || "Dubai", lat: pin[0], lng: pin[1], ...(photo ? { photo } : {}) }));
        }}>
          <DialogHeader><DialogTitle className="font-display text-xl">{tx("report an issue", "أبلغ عن مشكلة")}</DialogTitle><DialogDescription>{tx("It goes straight to the right authority.", "سيُرسل مباشرة إلى الجهة المختصة.")}</DialogDescription></DialogHeader>
          <div><p className="mb-2 text-sm font-medium">{tx("1. Category", "١. الفئة")}</p><div className="grid grid-cols-3 gap-2">{cats.map((c) => <button type="button" key={c} onClick={() => setCategory(c)} className={`rounded-2xl border-2 p-2 text-center text-xs font-medium ${category === c ? "border-foreground bg-sun" : "border-foreground/20"}`}><span className="block text-2xl">{reportCategories[c].icon}</span>{categoryText(c, language)}</button>)}</div></div>
          <div>
            <div className="mb-2 flex items-center justify-between gap-2"><p className="text-sm font-medium">{tx("2. Tap the map to drop a pin", "٢. اضغط على الخريطة لتحديد الموقع")}</p><button type="button" onClick={locate} className="flex shrink-0 items-center gap-1 text-xs underline"><LocateFixed className="h-3.5 w-3.5" />{tx("use my location", "استخدم موقعي")}</button></div>
            <div className="h-48 overflow-hidden rounded-2xl border-2 border-foreground"><MapFrame markers={[]} pin={pin} onMapClick={(lat, lng) => setPin([lat, lng])} {...(pin ? { flyTo: pin } : {})} /></div>
          </div>
          {dup && <div className="rounded-2xl border-2 border-foreground bg-sun/40 p-3 text-sm"><p><strong>{tx("Someone already reported this nearby:", "يوجد بلاغ مماثل قريب:")}</strong> “{localizeReport(dup, language).title}” ({statusText(dup.status, language)}).</p><div className="mt-2 flex flex-wrap gap-2"><button type="button" onClick={() => { upvote(dup.id); toast.success(`${tx("Upvoted", "تم تأييد")} ${dup.id}`); close(false); onViewReport?.(dup.id); }} className="rounded-full bg-foreground px-3 py-1 font-display text-[11px] font-bold text-background">{tx("upvote instead", "أيّد البلاغ بدلاً من ذلك")}</button><span className="self-center text-xs text-muted-foreground">{tx("or keep going if it's different", "أو تابع إذا كانت المشكلة مختلفة")}</span></div></div>}
          <label className="block text-sm font-medium">{tx("3. Photo", "٣. صورة")}<span className="mt-1 flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-foreground/40 p-3">{photo ? <img src={photo} alt={tx("Your upload", "صورتك")} className="h-14 w-14 rounded-lg object-cover" /> : <Camera className="h-6 w-6" />}<span className="text-xs text-muted-foreground">{photo ? tx("change photo", "تغيير الصورة") : tx("add a photo", "إضافة صورة")}</span><input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); }} /></span></label>
          <label className="block text-sm font-medium">{tx("4. What's the issue?", "٤. ما هي المشكلة؟")}<input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 font-normal" placeholder={tx("e.g. Litter piling up by the beach", "مثال: تراكم النفايات بجانب الشاطئ")} /></label>
          <label className="block text-sm font-medium">{tx("Area (optional note)", "المنطقة (ملاحظة اختيارية)")}<input value={area} onChange={(e) => setArea(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 font-normal" placeholder={tx("e.g. Kite Beach", "مثال: شاطئ كايت")} /></label>
          {category && <p className="rounded-xl bg-secondary p-3 text-xs text-secondary-foreground">{tx("Goes to:", "تُرسل إلى:")} <strong>{authorityText(category, language)}</strong></p>}
          <button className="w-full rounded-full bg-foreground py-3 font-display text-xs font-bold text-background">{tx("submit report", "إرسال البلاغ")}</button>
        </form>}
      </DialogContent>
    </Dialog>
  );
}
