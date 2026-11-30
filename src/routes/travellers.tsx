import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageTitle } from "@/components/site-nav";
import { travellers } from "@/lib/data";

export const Route = createFileRoute("/travellers")({
  head: () => ({
    meta: [
      { title: "Meet solo travellers — GaiaGro" },
      { name: "description", content: "Connect with solo travellers in Dubai who share your eco plans." },
      { property: "og:title", content: "Meet solo travellers — GaiaGro" },
      { property: "og:description", content: "Find travel buddies for green adventures in Dubai." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Travellers,
});

const filters = ["all", "women only", "outdoor", "food", "culture", "volunteering"];
const tints = ["bg-leaf", "bg-sun", "bg-sky", "bg-plum"];

function Travellers() {
  const [f, setF] = useState("all");
  const [sent, setSent] = useState<string[]>([]);
  const list = travellers.filter((t) => f === "all" || (f === "women only" ? t.women : t.interests.includes(f)));
  return (
    <main>
      <PageTitle kicker="community" title="meet travellers">Going solo doesn't mean going alone. Join someone's plan or share your own.</PageTitle>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map((x) => (
            <button key={x} onClick={() => setF(x)} className={`rounded-full border-2 border-foreground px-4 py-1.5 font-display text-xs font-semibold ${f === x ? "bg-foreground text-background" : ""}`}>{x}</button>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t, i) => (
            <article key={t.id} className="rounded-3xl border-2 border-foreground bg-card p-6">
              <div className="flex items-center gap-4">
                <div className={`blob flex h-16 w-16 shrink-0 items-center justify-center ${tints[i % 4]} font-display text-2xl font-extrabold`}>{t.name[0]}</div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold">{t.name}, {t.age}</h3>
                  <p className="text-sm text-muted-foreground">from {t.from} · {t.dates}</p>
                </div>
              </div>
              <p className="mt-4 rounded-2xl bg-secondary p-3 text-sm text-secondary-foreground">📍 {t.plan}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {t.interests.map((x) => <span key={x} className="rounded-full border border-foreground/30 px-2.5 py-0.5 text-xs">{x}</span>)}
              </div>
              <button disabled={sent.includes(t.id)} onClick={() => { setSent([...sent, t.id]); toast.success(`Request sent to ${t.name}`); }}
                className="mt-5 w-full rounded-full bg-foreground py-2.5 font-display text-xs font-bold text-background disabled:bg-muted disabled:text-muted-foreground">
                {sent.includes(t.id) ? "request sent" : "join their plan"}
              </button>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
