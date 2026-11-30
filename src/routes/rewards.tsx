import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageTitle } from "@/components/site-nav";
import { coupons } from "@/lib/data";
import { useEco } from "@/lib/eco-store";

export const Route = createFileRoute("/rewards")({
  head: () => ({
    meta: [
      { title: "Redeem Eco Coins — GaiaGro" },
      { name: "description", content: "Swap your Eco Coins for real coupons at sustainable Dubai businesses." },
      { property: "og:title", content: "Redeem Eco Coins — GaiaGro" },
      { property: "og:description", content: "Turn green actions into real rewards." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Rewards,
});

function Rewards() {
  const { coins, redeemed, redeem } = useEco();
  return (
    <main>
      <PageTitle kicker="redeem" title="rewards">Your balance: {coins} Eco Coins. Earn more through <Link to="/missions" className="underline">missions</Link> and <Link to="/citywatch" className="underline">reports</Link>.</PageTitle>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {coupons.map((c) => {
          const code = redeemed[c.id];
          const short = coins < c.cost;
          return (
            <article key={c.id} className="flex flex-col">
              <div className="relative flex aspect-[3/4] flex-col justify-between rounded-2xl border-2 border-foreground bg-card p-5 shadow-[6px_6px_0_0_var(--foreground)]">
                <p className="font-display text-[10px] font-semibold uppercase">eco coupon · gaiagro*</p>
                <div className="blob mx-auto flex h-28 w-28 items-center justify-center font-display text-3xl font-extrabold" style={{ background: c.color }}>{c.cost}</div>
                <div>
                  <h3 className="font-display text-2xl font-bold leading-tight">{c.offer}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{c.brand}</p>
                </div>
              </div>
              {code ? (
                <p className="mt-4 rounded-full border-2 border-dashed border-foreground py-2 text-center font-display text-xs font-bold">{code}</p>
              ) : (
                <button disabled={short} onClick={() => { const k = redeem(c.id, c.cost); if (k) toast.success(`Redeemed! Your code: ${k}`); }}
                  className="mt-4 rounded-full bg-foreground py-2.5 font-display text-xs font-bold text-background disabled:bg-muted disabled:text-muted-foreground">
                  {short ? `need ${c.cost - coins} more` : `redeem · ${c.cost} coins`}
                </button>
              )}
            </article>
          );
        })}
      </div>
    </main>
  );
}
