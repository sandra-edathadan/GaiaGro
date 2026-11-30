import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { useEco } from "@/lib/eco-store";
const T = "Sign in — GaiaGro", D = "Sign in to GaiaGro as a traveller or a city authority.";
export const Route = createFileRoute("/login")({ head: (): { meta: { title?: string; name?: string; property?: string; content?: string }[] } => ({ meta: [{ title: T }, { name: "description", content: D }, { property: "og:title", content: T }, { property: "og:description", content: D }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }), component: Login });
const inp = "mt-1 w-full rounded-xl border border-input bg-background px-3 py-2";
function Login() {
  const { signIn } = useEco(); const nav = useNavigate();
  const [role, setRole] = useState<"user" | "admin">("user");
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [company, setCompany] = useState(""); const [remember, setRemember] = useState(true);
  const go = (c?: string) => { signIn({ name: name || "Guest", email, role, remember, ...(c ? { company: c } : {}) }); nav({ to: role === "admin" ? "/admin" : "/wallet" }); };
  return (<main className="mx-auto max-w-md px-4 py-16">
    <h1 className="font-display text-5xl font-bold">sign in<span className="text-accent">*</span></h1>
    <div role="tablist" className="mt-8 flex rounded-full border-2 border-foreground p-1">{(["user", "admin"] as const).map((r) => <button key={r} role="tab" aria-selected={role === r} onClick={() => setRole(r)} className={`flex-1 rounded-full py-2 font-display text-xs font-bold ${role === r ? "bg-foreground text-background" : ""}`}>{r === "user" ? "traveller / resident" : "authority admin"}</button>)}</div>
    <form className="mt-6 space-y-4 rounded-3xl border-2 border-foreground bg-card p-6" onSubmit={(e) => { e.preventDefault(); go(role === "admin" ? company : undefined); }}>
      <label className="block text-sm">Name<input required value={name} onChange={(e) => setName(e.target.value)} className={inp} /></label>
      <label className="block text-sm">Email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inp} /></label>
      <label className="block text-sm">Password<input required type="password" className={inp} /></label>
      {role === "admin" && <label className="block text-sm">Organisation (e.g. Dubai Municipality)<input required value={company} onChange={(e) => setCompany(e.target.value)} className={inp} /></label>}
      <label className="flex items-center justify-between text-sm">Save my information<Switch checked={remember} onCheckedChange={setRemember} /></label>
      <button className="w-full rounded-full bg-foreground py-3 font-display text-xs font-bold text-background">sign in</button>
      {role === "admin" && <button type="button" onClick={() => go("Dubai Municipality (SSO)")} className="w-full rounded-full border-2 border-foreground py-3 font-display text-xs font-bold">sign in with organisation SSO</button>}
    </form>
  </main>);
}
