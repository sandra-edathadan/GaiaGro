import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageTitle } from "@/components/site-nav";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { rewards } from "@/lib/data";
import { nextTier } from "@/lib/eco-rules";
import { fmtDate, useEco, type Coupon } from "@/lib/eco-store";
const T = "EcoCoins wallet — GaiaGro", D = "Your EcoCoins balance, history, rewards and coupons.";
export const Route = createFileRoute("/wallet")({ head: (): { meta: { title?: string; name?: string; property?: string; content?: string }[] } => ({ meta: [{ title: T }, { name: "description", content: D }, { property: "og:title", content: T }, { property: "og:description", content: D }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }), component: Wallet });
function Wallet() {
  const { coins, ledger, coupons, redeem, markUsed } = useEco();
  const [shown, setShown] = useState<Coupon | null>(null);
  const tier = nextTier(coins, rewards.map((r) => r.cost));
  const tierR = rewards.find((r) => r.cost === tier);
  return (<main>
    <PageTitle kicker="ecocoins" title="wallet">Balance: {coins} coins.</PageTitle>
    <div className="mx-auto max-w-7xl space-y-10 px-4">
      {tierR && <div className="rounded-3xl border-2 border-foreground bg-card p-6"><p className="font-display font-bold">{(tier ?? 0) - coins} more coins to unlock {tierR.offer}</p><div className="mt-3 h-3 overflow-hidden rounded-full bg-muted"><div className="h-full bg-accent" style={{ width: `${(coins / (tier ?? 1)) * 100}%` }} /></div></div>}
      <section><h2 className="mb-4 font-display text-2xl font-bold">rewards</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {rewards.map((r) => (<article key={r.id} className="flex flex-col rounded-2xl border-2 border-foreground bg-card p-5 shadow-[6px_6px_0_0_var(--foreground)]">
          <div className="blob flex h-20 w-20 items-center justify-center font-display text-2xl font-extrabold" style={{ background: r.color }}>{r.cost}</div>
          <h3 className="mt-4 flex-1 font-display text-lg font-bold">{r.offer}</h3><p className="text-sm text-muted-foreground">{r.partner}</p>
          <button disabled={coins < r.cost} onClick={() => { const c = redeem(r.id); if (c) setShown(c); }} className="mt-4 rounded-full bg-foreground py-2 font-display text-xs font-bold text-background disabled:bg-muted disabled:text-muted-foreground">{coins < r.cost ? `need ${r.cost - coins} more` : `redeem · ${r.cost}`}</button>
        </article>))}</div></section>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border-2 border-foreground bg-card p-6"><h2 className="font-display text-xl font-bold">my coupons</h2><ul className="mt-3 divide-y divide-foreground/15">
          {coupons.map((c) => { const r = rewards.find((x) => x.id === c.rewardId); return (<li key={c.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3"><button className="min-w-0 text-left" onClick={() => setShown(c)}><p className="truncate font-medium">{r?.offer}</p><p className="text-xs text-muted-foreground">{c.code} · expires {fmtDate(c.expiresAt)}</p></button><span className={`rounded-full border border-foreground px-2.5 py-0.5 font-display text-[10px] font-bold ${c.status === "active" ? "bg-leaf" : "bg-muted"}`}>{c.status}</span></li>); })}
        </ul></section>
        <section className="rounded-3xl border-2 border-foreground bg-card p-6"><h2 className="font-display text-xl font-bold">history</h2><ul className="mt-3 divide-y divide-foreground/15">
          {ledger.map((e) => <li key={e.id} className="flex justify-between gap-3 py-2.5 text-sm"><span className="min-w-0 truncate">{e.label} <span className="text-xs text-muted-foreground">· {fmtDate(e.at)}</span></span><span className={`font-display font-bold ${e.amount > 0 ? "text-accent" : "text-destructive"}`}>{e.amount > 0 ? "+" : ""}{e.amount}</span></li>)}
        </ul></section>
      </div>
    </div>
    <Dialog open={!!shown} onOpenChange={(o) => { if (!o) setShown(null); }}><DialogContent className="z-[1200] max-w-sm rounded-3xl border-2 border-foreground text-center">
      {shown && (() => { const r = rewards.find((x) => x.id === shown.rewardId); return (<>
        <DialogTitle className="font-display text-xl">{r?.offer}</DialogTitle><DialogDescription>{r?.partner}</DialogDescription>
        <div className="mx-auto grid h-40 w-40 grid-cols-8 gap-0.5 rounded-xl border-2 border-foreground p-2" aria-label="Coupon QR code">{Array.from({ length: 64 }, (_, i) => <span key={i} className={(shown.code.charCodeAt(i % shown.code.length) * (i + 3)) % 3 ? "bg-foreground" : ""} />)}</div>
        <p className="font-display text-lg font-bold">{shown.code}</p><p className="text-xs text-muted-foreground">Single use · expires {fmtDate(shown.expiresAt)} · {r?.terms}</p>
        {shown.status === "active" && <button onClick={() => { markUsed(shown.id); setShown(null); }} className="rounded-full bg-foreground py-2 font-display text-xs font-bold text-background">mark as used</button>}
      </>); })()}
    </DialogContent></Dialog>
  </main>);
}
