import { useState } from "react";
import { Camera, CheckCircle2, LocateFixed, ThumbsUp } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MapFrame } from "@/components/map-frame";
import { StatusBadge } from "@/components/site-nav";
import { reportCategories, statusColor, type Report, type ReportCategory } from "@/lib/data";
import { findDuplicate } from "@/lib/eco-rules";
import { fmtDate, useEco } from "@/lib/eco-store";

const cats = Object.keys(reportCategories) as ReportCategory[];

export function ReportDetail({ report }: { report: Report }) {
  const { upvote, upvoted } = useEco();
  const cat = reportCategories[report.category];
  return (
    <div>
      {report.photo ? <img src={report.photo} alt={report.title} className="aspect-video w-full rounded-2xl border-2 border-foreground object-cover" />
        : <div className="flex aspect-video w-full items-center justify-center rounded-2xl border-2 border-foreground bg-muted text-5xl">{cat.icon}</div>}
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <p className="font-display text-[11px] text-muted-foreground">{report.id} · {cat.label}</p>
          <h3 className="font-display text-lg font-bold leading-tight">{report.title}</h3>
          <p className="text-sm text-muted-foreground">📍 {report.area} · goes to {cat.authority}</p>
        </div>
        <StatusBadge status={report.status} color={statusColor[report.status]} />
      </div>
      {report.duplicateOf && <p className="mt-2 rounded-lg bg-muted p-2 text-xs">Marked as duplicate of {report.duplicateOf}</p>}
      <button disabled={upvoted.includes(report.id)} onClick={() => { upvote(report.id); toast.success("Upvoted — this helps the authority prioritise"); }}
        className="mt-4 flex items-center gap-2 rounded-full border-2 border-foreground px-4 py-1.5 font-display text-xs font-bold disabled:bg-secondary">
        <ThumbsUp className="h-3.5 w-3.5" /> {report.upvotes} {upvoted.includes(report.id) ? "· upvoted" : "· upvote"}
      </button>
      <ol className="mt-5 space-y-3 border-l-2 border-foreground/20 pl-4">
        {report.timeline.map((t, i) => (
          <li key={i} className="relative">
            <span className="absolute -left-[23px] top-1 h-3 w-3 rounded-full border border-foreground" style={{ background: statusColor[t.status] }} />
            <p className="text-sm font-semibold">{t.status}</p>
            <p className="text-xs text-muted-foreground">{fmtDate(t.at)}{t.note ? ` — ${t.note}` : ""}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ReportCard({ report, onOpen }: { report: Report; onOpen?: () => void }) {
  const cat = reportCategories[report.category];
  return (
    <button onClick={onOpen} className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-5 py-4 text-left hover:bg-muted/60">
      {report.photo ? <img src={report.photo} alt="" className="h-12 w-12 rounded-xl object-cover" /> : <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-2xl">{cat.icon}</span>}
      <span className="min-w-0">
        <span className="block font-display text-[11px] text-muted-foreground">{report.id} · {fmtDate(report.createdAt)} · {report.area}</span>
        <span className="block truncate font-medium">{report.title}</span>
        <span className="block truncate text-xs text-muted-foreground">{cat.label} · 👍 {report.upvotes}</span>
      </span>
      <StatusBadge status={report.status} color={statusColor[report.status]} />
    </button>
  );
}

export function ReportDialog({ open, onOpenChange, onViewReport }: { open: boolean; onOpenChange: (o: boolean) => void; onViewReport?: (id: string) => void }) {
  const { reports, addReport, upvote } = useEco();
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
        {done ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto h-16 w-16 text-accent" />
            <DialogTitle className="mt-3 font-display text-2xl">report sent</DialogTitle>
            <DialogDescription className="mt-2">Your reference number</DialogDescription>
            <p className="mx-auto mt-2 w-fit rounded-full border-2 border-dashed border-foreground px-5 py-2 font-display text-lg font-bold">{done}</p>
            <p className="mt-3 text-sm text-muted-foreground">You'll get a notification when the status changes, and 20 EcoCoins once the authority accepts it.</p>
            <button onClick={() => close(false)} className="mt-5 rounded-full bg-foreground px-5 py-2.5 font-display text-xs font-bold text-background">done</button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={(e) => {
            e.preventDefault();
            if (!category || !pin || !title.trim()) { toast.error("Pick a category, drop a pin and describe the issue"); return; }
            setDone(addReport({ title: title.trim(), category, area: area.trim() || "Dubai", lat: pin[0], lng: pin[1], ...(photo ? { photo } : {}) }));
          }}>
            <DialogHeader>
              <DialogTitle className="font-display text-xl">report an issue</DialogTitle>
              <DialogDescription>It goes straight to the right authority.</DialogDescription>
            </DialogHeader>
            <div>
              <p className="mb-2 text-sm font-medium">1. Category</p>
              <div className="grid grid-cols-3 gap-2">
                {cats.map((c) => (
                  <button type="button" key={c} onClick={() => setCategory(c)}
                    className={`rounded-2xl border-2 p-2 text-center text-xs font-medium ${category === c ? "border-foreground bg-sun" : "border-foreground/20"}`}>
                    <span className="block text-2xl">{reportCategories[c].icon}</span>{reportCategories[c].label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-medium">2. Tap the map to drop a pin</p>
                <button type="button" onClick={locate} className="flex items-center gap-1 text-xs underline"><LocateFixed className="h-3.5 w-3.5" /> use my location</button>
              </div>
              <div className="h-48 overflow-hidden rounded-2xl border-2 border-foreground">
                <MapFrame markers={[]} pin={pin} onMapClick={(lat, lng) => setPin([lat, lng])} {...(pin ? { flyTo: pin } : {})} />
              </div>
            </div>
            {dup && (
              <div className="rounded-2xl border-2 border-foreground bg-sun/40 p-3 text-sm">
                <p><strong>Someone already reported this nearby:</strong> “{dup.title}” ({dup.status}).</p>
                <div className="mt-2 flex gap-2">
                  <button type="button" onClick={() => { upvote(dup.id); toast.success(`Upvoted ${dup.id}`); close(false); onViewReport?.(dup.id); }} className="rounded-full bg-foreground px-3 py-1 font-display text-[11px] font-bold text-background">upvote instead</button>
                  <span className="self-center text-xs text-muted-foreground">or keep going if it's different</span>
                </div>
              </div>
            )}
            <label className="block text-sm font-medium">3. Photo
              <span className="mt-1 flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-foreground/40 p-3">
                {photo ? <img src={photo} alt="Your upload" className="h-14 w-14 rounded-lg object-cover" /> : <Camera className="h-6 w-6" />}
                <span className="text-xs text-muted-foreground">{photo ? "change photo" : "add a photo"}</span>
                <input type="file" accept="image/*" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); }} />
              </span>
            </label>
            <label className="block text-sm font-medium">4. What's the issue?
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 font-normal" placeholder="e.g. Litter piling up by the beach" />
            </label>
            <label className="block text-sm font-medium">Area (optional note)
              <input value={area} onChange={(e) => setArea(e.target.value)} className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 font-normal" placeholder="e.g. Kite Beach" />
            </label>
            {category && <p className="rounded-xl bg-secondary p-3 text-xs text-secondary-foreground">Goes to: <strong>{reportCategories[category].authority}</strong></p>}
            <button className="w-full rounded-full bg-foreground py-3 font-display text-xs font-bold text-background">submit report</button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
