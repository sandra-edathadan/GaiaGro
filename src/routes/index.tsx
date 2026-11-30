import { createFileRoute, Link } from "@tanstack/react-router";
import { Map, Users, Target, Megaphone, Ticket } from "lucide-react";
import hero from "@/assets/hero-meadow.jpg";
import grass from "@/assets/grass-texture.jpg";
import { useEco } from "@/lib/eco-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GaiaGro — travel lighter in Dubai" },
      { name: "description", content: "Eco maps, solo traveller meetups, missions that earn Eco Coins, and CityWatch reporting for Dubai." },
      { property: "og:title", content: "GaiaGro — travel lighter in Dubai" },
      { property: "og:description", content: "Eco maps, solo traveller meetups, missions that earn Eco Coins, and CityWatch reporting." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  { to: "/map", icon: Map, name: "eco maps", text: "Eco hotels, attractions, refill points and green districts across Dubai.", color: "bg-leaf" },
  { to: "/travellers", icon: Users, name: "meet travellers", text: "Find solo travellers with the same plans and go together.", color: "bg-sky" },
  { to: "/missions", icon: Target, name: "eco missions", text: "Do real-world green tasks, upload proof, earn Eco Coins.", color: "bg-sun" },
  { to: "/citywatch", icon: Megaphone, name: "citywatch", text: "Report issues straight to the right authority and track them.", color: "bg-plum" },
  { to: "/rewards", icon: Ticket, name: "rewards", text: "Turn Eco Coins into real coupons at local businesses.", color: "bg-accent" },
] as const;

function Index() {
  const { reports } = useEco();
  const resolved = reports.filter((r) => r.status === "Resolved").length;
  return (
    <main>
      <section className="relative h-[82vh] min-h-[520px] overflow-hidden">
        <img src={hero} alt="Green rolling hills with Dubai skyline in the distance" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-foreground/40" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4">
          <h1 className="font-display text-[22vw] font-extrabold leading-[0.85] text-background drop-shadow-lg md:text-[13rem]">gaiagro<span className="align-top text-[0.5em]">*</span></h1>
          <p className="mt-6 font-display text-2xl font-medium text-background drop-shadow md:text-4xl">travel lighter in dubai</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/missions" className="rounded-full bg-background px-6 py-3 font-display text-sm font-bold">start a mission</Link>
            <Link to="/map" className="rounded-full border-2 border-background px-6 py-3 font-display text-sm font-bold text-background hover:bg-background hover:text-foreground">explore the map</Link>
          </div>
        </div>
      </section>
      <div className="overflow-hidden border-y-2 border-foreground py-2">
        <p className="whitespace-nowrap font-display text-lg md:text-2xl">no planet B doesn't have to mean no adventure! go green, earn coins, explore dubai* · go green, earn coins, explore dubai*</p>
      </div>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-20 sm:grid-cols-2 lg:grid-cols-5">
        {features.map((f) => (
          <Link key={f.to} to={f.to} className="group flex flex-col rounded-3xl border-2 border-foreground bg-card p-5 transition-transform hover:-translate-y-1">
            <div className={`blob mb-5 flex h-24 w-24 items-center justify-center ${f.color} transition-transform group-hover:rotate-12`}>
              <f.icon className="h-9 w-9 text-foreground" />
            </div>
            <h3 className="font-display text-lg font-bold">{f.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            <span className="mt-5 self-start rounded-full bg-foreground px-3 py-1 font-display text-[11px] font-semibold text-background">open →</span>
          </Link>
        ))}
      </section>

      <section className="relative overflow-hidden py-24">
        <img src={grass} alt="" loading="lazy" width={1920} height={912} className="absolute inset-0 h-full w-full object-cover" />
        <div className="blob relative mx-auto max-w-4xl bg-background px-10 py-16 md:px-20">
          <p className="text-lg leading-relaxed md:text-2xl">
            Travelling sustainably is more than a checklist; it's a way of seeing a city. Every metro ride, every refilled bottle and every report you send makes Dubai a little greener for the next traveller.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          {[["12", "eco spots mapped"], ["6", "live missions"], [String(reports.length), "issues reported"], [String(resolved), "issues solved"]].map(([n, l]) => (
            <div key={l} className="rounded-3xl bg-secondary p-6">
              <p className="font-display text-5xl font-extrabold text-secondary-foreground">{n}</p>
              <p className="mt-1 text-sm">{l}</p>
            </div>
          ))}
        </div>
        <div>
          <h2 className="font-display text-6xl font-extrabold leading-none md:text-8xl">eco<br />coins<span className="text-accent">*</span></h2>
          <p className="mt-6 text-xl">earn them all! then spend them on metro top-ups, brunches and desert tours.</p>
          <Link to="/rewards" className="mt-6 inline-block rounded-full bg-foreground px-6 py-3 font-display text-sm font-bold text-background">see rewards</Link>
        </div>
      </section>
    </main>
  );
}
