import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, MapPin, QrCode, XCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { rewards, type Place } from "@/lib/data";
import { nextTier } from "@/lib/eco-rules";
import { useEco, type CheckInResult } from "@/lib/eco-store";

const errors = {
  far: { title: "Too far away", text: "You need to be inside the venue's area to check in. Move closer and try again." },
  already: { title: "Already checked in", text: "You've already checked in here today. Each venue counts once per day." },
  invalid: { title: "QR code not recognised", text: "This isn't a GaiaGro venue code. Look for the green GaiaGro sticker at the entrance." },
  order: { title: "Wrong stop", text: "This mission's steps must be done in order." },
} as const;

export function CheckInDialog({ place, missionId, open, onOpenChange }: { place: Place | null; missionId?: string; open: boolean; onOpenChange: (o: boolean) => void }) {
  const { checkIn, coins } = useEco();
  const [result, setResult] = useState<CheckInResult | null>(null);
  const [scanning, setScanning] = useState(false);
  const close = (o: boolean) => { onOpenChange(o); if (!o) { setResult(null); setScanning(false); } };
  if (!place) return null;

  const scan = (simulate?: "far" | "invalid") => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setResult(simulate ? { ok: false, reason: simulate } : checkIn(place.id, missionId));
    }, 900);
  };
  const tier = nextTier(coins, rewards.map((r) => r.cost));

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="z-[1200] max-w-md rounded-3xl border-2 border-foreground">
        {result?.ok && result.completed ? (
          <div className="text-center">
            <div className="blob mx-auto flex h-28 w-28 items-center justify-center bg-sun font-display text-3xl font-extrabold">+{result.completed.coins}</div>
            <DialogTitle className="mt-5 font-display text-2xl">mission complete!</DialogTitle>
            <DialogDescription className="mt-2">You earned {result.completed.coins} EcoCoins. Balance: {coins}.</DialogDescription>
            {tier && <>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-muted"><div className="h-full bg-accent" style={{ width: `${(coins / tier) * 100}%` }} /></div>
              <p className="mt-1.5 text-xs text-muted-foreground">{tier - coins} more coins to unlock your next reward</p>
            </>}
            <Link to="/wallet" className="mt-5 inline-block rounded-full bg-foreground px-5 py-2.5 font-display text-xs font-bold text-background">open wallet</Link>
          </div>
        ) : result ? (
          <div className="text-center">
            {result.ok ? <CheckCircle2 className="mx-auto h-16 w-16 text-accent" /> : <XCircle className="mx-auto h-16 w-16 text-destructive" />}
            <DialogTitle className="mt-3 font-display text-xl">{result.ok ? "checked in!" : errors[result.reason].title}</DialogTitle>
            <DialogDescription className="mt-2">{result.ok ? `Visit to ${place.name} recorded at ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}.` : errors[result.reason].text}</DialogDescription>
            <button onClick={() => (result.ok ? close(false) : setResult(null))} className="mt-5 rounded-full bg-foreground px-5 py-2.5 font-display text-xs font-bold text-background">{result.ok ? "done" : "try again"}</button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-xl">check in</DialogTitle>
              <DialogDescription>Scan the GaiaGro QR code at {place.name}.</DialogDescription>
            </DialogHeader>
            <div className="relative mx-auto flex aspect-square w-full max-w-[260px] items-center justify-center overflow-hidden rounded-2xl bg-foreground">
              <div className="absolute inset-8 rounded-xl border-4 border-dashed border-sun" />
              <QrCode className={`h-20 w-20 text-background/70 ${scanning ? "animate-pulse" : ""}`} />
              {scanning && <div className="absolute inset-x-8 top-1/2 h-0.5 animate-bounce bg-sun" />}
            </div>
            <p className="flex items-center justify-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground">
              <MapPin className="h-4 w-4" /> You're at {place.name} ✓
            </p>
            <button disabled={scanning} onClick={() => scan()} className="w-full rounded-full bg-foreground py-3 font-display text-xs font-bold text-background disabled:opacity-60">{scanning ? "scanning…" : "scan QR code"}</button>
            <div className="flex justify-center gap-3 text-[11px] text-muted-foreground">
              <span>demo:</span>
              <button className="underline" onClick={() => scan("far")}>too far</button>
              <button className="underline" onClick={() => scan("invalid")}>invalid QR</button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
