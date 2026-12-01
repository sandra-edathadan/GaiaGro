import { createFileRoute, Link } from "@tanstack/react-router";
import { Map, Target, Megaphone, Ticket } from "lucide-react";
import hero from "@/assets/hero-meadow.jpg";
import grass from "@/assets/grass-texture.jpg";
import { useEco } from "@/lib/eco-store";
import { missions, places } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GaiaGro — travel lighter in Dubai" },
      { name: "description", content: "Eco maps, verified green missions that earn EcoCoins, and CityWatch reporting for Dubai." },
      { property: "og:title", content: "GaiaGro — travel lighter in Dubai" },
      { property: "og:description", content: "Explore green Dubai, complete eco missions, and help resolve city issues." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { reports } = useEco();
  const { tx, formatNumber: format } = useI18n();
  const resolved = reports.filter((r) => r.status === "Resolved").length;
  const features = [
    { to: "/map", icon: Map, name: tx("eco maps", "الخريطة البيئية"), text: tx("Eco hotels, attractions, local food, refill points and public transport across Dubai.", "فنادق ومعالم مستدامة ومأكولات محلية ومحطات مياه ونقل عام في دبي."), color: "bg-leaf" },
    { to: "/missions", icon: Target, name: tx("eco missions", "المهام البيئية"), text: tx("Complete verified real-world green tasks and earn EcoCoins.", "أكمل مهاماً بيئية حقيقية وموثقة واربح العملات البيئية."), color: "bg-sun" },
    { to: "/citywatch", icon: Megaphone, name: tx("citywatch", "مراقبة المدينة"), text: tx("Report issues to the right authority and follow every public case.", "أرسل البلاغات إلى الجهة المختصة وتابع جميع الحالات بشفافية."), color: "bg-plum" },
    { to: "/wallet", icon: Ticket, name: tx("rewards", "المكافآت"), text: tx("Turn EcoCoins into real coupons at local partners.", "حوّل عملاتك البيئية إلى قسائم حقيقية لدى شركائنا."), color: "bg-accent" },
  ] as const;
  return (
    <main>
      <section className="relative h-[82vh] min-h-[520px] overflow-hidden">
        <img src={hero} alt={tx("Green rolling hills with Dubai skyline in the distance", "تلال خضراء وأفق مدينة دبي في الخلفية")} width={1920} height={1088} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-foreground/40" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4">
          <h1 className="font-display text-[22vw] font-extrabold leading-[0.85] text-background drop-shadow-lg md:text-[13rem]" dir="ltr">gaiagro<span className="align-top text-[0.5em]">*</span></h1>
          <p className="mt-6 font-display text-2xl font-medium text-background drop-shadow md:text-4xl">{tx("travel lighter in dubai", "سافر بأثر أخف في دبي")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/missions" className="rounded-full bg-background px-6 py-3 font-display text-sm font-bold">{tx("start a mission", "ابدأ مهمة")}</Link>
            <Link to="/map" className="rounded-full border-2 border-background px-6 py-3 font-display text-sm font-bold text-background hover:bg-background hover:text-foreground">{tx("explore the map", "استكشف الخريطة")}</Link>
          </div>
        </div>
      </section>
      <div className="overflow-hidden border-y-2 border-foreground py-2">
        <p className="whitespace-nowrap font-display text-lg md:text-2xl">{tx("no planet B doesn't have to mean no adventure! go green, earn coins, explore dubai* · go green, earn coins, explore dubai*", "لا يوجد كوكب بديل، لكن المغامرة مستمرة! اختر الاستدامة واربح العملات واستكشف دبي* · اختر الاستدامة واربح العملات واستكشف دبي*")}</p>
      </div>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <Link key={f.to} to={f.to} className="group flex flex-col rounded-3xl border-2 border-foreground bg-card p-5 transition-transform hover:-translate-y-1">
            <div className={`blob mb-5 flex h-24 w-24 items-center justify-center ${f.color} transition-transform group-hover:rotate-12`}><f.icon className="h-9 w-9" /></div>
            <h3 className="font-display text-lg font-bold">{f.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            <span className="mt-5 self-start rounded-full bg-foreground px-3 py-1 font-display text-[11px] font-semibold text-background">{tx("open", "افتح")} ←</span>
          </Link>
        ))}
      </section>

      <section className="relative overflow-hidden py-24">
        <img src={grass} alt="" loading="lazy" width={1920} height={912} className="absolute inset-0 h-full w-full object-cover" />
        <div className="blob relative mx-4 bg-background px-10 py-16 md:mx-auto md:max-w-4xl md:px-20">
          <p className="text-lg leading-relaxed md:text-2xl">{tx("Travelling sustainably is more than a checklist; it's a way of seeing a city. Every metro ride, every refilled bottle and every report you send makes Dubai a little greener for the next traveller.", "السفر المستدام أكثر من قائمة مهام؛ إنه طريقة لرؤية المدينة. كل رحلة مترو وكل زجاجة تُعبأ وكل بلاغ ترسله يجعل دبي أكثر خضرة للمسافر التالي.")}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          {[[format(places.length), tx("eco spots mapped", "مكاناً بيئياً")], [format(missions.length), tx("live missions", "مهام متاحة")], [format(reports.length), tx("issues reported", "بلاغاً مرسلاً")], [format(resolved), tx("issues solved", "بلاغاً تم حله")]].map(([n, l]) => (
            <div key={l} className="rounded-3xl bg-secondary p-6"><p className="font-display text-5xl font-extrabold text-secondary-foreground">{n}</p><p className="mt-1 text-sm">{l}</p></div>
          ))}
        </div>
        <div>
          <h2 className="font-display text-6xl font-extrabold leading-none md:text-8xl">{tx("eco coins", "العملات البيئية")}<span className="text-accent">*</span></h2>
          <p className="mt-6 text-xl">{tx("Earn them through verified missions and accepted reports, then spend them at local partners.", "اربحها من المهام الموثقة والبلاغات المقبولة، ثم استبدلها بمكافآت لدى شركائنا.")}</p>
          <Link to="/wallet" className="mt-6 inline-block rounded-full bg-foreground px-6 py-3 font-display text-sm font-bold text-background">{tx("see rewards", "شاهد المكافآت")}</Link>
        </div>
      </section>
    </main>
  );
}
