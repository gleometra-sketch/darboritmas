import Link from "next/link";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";
import Logo from "@/components/Logo";
import Features from "@/components/marketing/Features";
import Pricing from "@/components/marketing/Pricing";
import { getLegal } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Darbų planavimo ir darbo laiko apskaitos programa",
  description: "Planuokite darbus objektuose, valdykite darbuotojų grafikus, žymėkite darbo laiką telefone ir užsakykite medžiagas vienoje sistemoje. Išbandykite 14 dienų nemokamai.",
  alternates: { canonical: "/" },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DarboRitmas",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  inLanguage: "lt-LT",
  url: siteUrl(),
  description: "Darbų planavimo, darbuotojų darbo laiko apskaitos, objektų valdymo ir medžiagų užsakymų programa komandoms.",
};

const bars = [
  { w: "w-[62%]", ml: "", bg: "bg-accent", label: "Objektas 1" },
  { w: "w-[56%]", ml: "ml-[22%]", bg: "bg-brand-red", label: "Objektas 2" },
  { w: "w-[60%]", ml: "ml-[40%]", bg: "bg-navy", label: "Objektas 3" },
  { w: "w-[38%]", ml: "", bg: "bg-accent", label: "Objektas 4" },
];

export default function Landing() {
  const legal = getLegal();
  return (
    <div className="bg-white text-navy">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <header className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-5 py-4 sm:px-8 sm:py-6">
        <Link href="/" aria-label="DarboRitmas – pradžia"><Logo size={40} wordmarkClassName="hidden min-[400px]:inline" /></Link>
        <nav aria-label="Pagrindinis" className="flex items-center gap-x-4 font-semibold sm:gap-x-7">
          <a href="#funkcijos" className="hidden text-accent hover:text-accent-dark sm:inline">Funkcijos</a>
          <a href="#kainos" className="hidden text-accent hover:text-accent-dark sm:inline">Kainos</a>
          <Link href="/prisijungimas" className="text-accent hover:text-accent-dark">Prisijungti</Link>
          <Link href="/registracija" className="rounded-[10px] bg-navy px-4 py-3 text-white hover:bg-navy-700 sm:px-5">Išbandyti</Link>
        </nav>
      </header>

      <main>
        <section className="flex flex-wrap items-stretch">
          <div className="box-border flex-[1_1_480px] bg-accent px-5 pb-14 pt-12 text-white sm:px-14 sm:pb-24 sm:pt-20">
            <p className="mb-6 inline-block rounded-lg bg-navy px-3.5 py-2 text-sm font-semibold">Darbų planavimas ir darbo laiko apskaita</p>
            <h1 className="mb-6 font-display text-[34px] font-bold leading-[1.06] tracking-[-0.025em] sm:text-6xl">
              Darbų planavimo ir darbo laiko apskaitos programa jūsų komandai

            </h1>
            <p className="mb-7 max-w-[540px] text-lg leading-relaxed sm:mb-9 sm:text-xl">
              Planuokite darbus objektuose, valdykite darbuotojų grafikus, žymėkite darbo laiką telefone ir užsakykite reikalingas medžiagas vienoje sistemoje. Be Excel lentelių ir bereikalingų skambučių.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link href="/registracija" className="rounded-xl bg-white px-7 py-4 text-center text-lg font-semibold text-navy hover:bg-surface">Išbandyti DarboRitmą</Link>
              <a href="#funkcijos" className="rounded-xl border-2 border-white px-7 py-3.5 text-center text-lg font-semibold text-white hover:bg-white/10">Kaip veikia</a>
            </div>
          </div>

          <div className="box-border flex flex-[1_1_420px] items-center bg-brand-red px-5 py-12 sm:px-14 sm:py-20">
            <div aria-hidden className="w-full mr-2.5 rounded-2xl border-[3px] border-navy bg-white p-5 shadow-[8px_8px_0_#0B1B3F] sm:mr-0 sm:p-6 sm:shadow-[10px_10px_0_#0B1B3F]">
              <div className="mb-4 flex justify-between text-sm font-bold text-muted"><span>Pr</span><span>An</span><span>Tr</span><span>Kt</span><span>Pn</span></div>
              <div className="space-y-3">
                {bars.map((b) => (
                  <div key={b.label} className={b.ml}>
                    <div className={`${b.w} ${b.bg} rounded-[10px] px-4 py-3.5 font-semibold text-white`}>{b.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8" aria-labelledby="sprendimai">
          <h2 id="sprendimai" className="font-display text-3xl font-bold">DarboRitmo sprendimai</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { href: "/darbu-planavimas", title: "Darbų planavimas", text: "Planuokite darbus objektuose ir priskirkite užduotis darbuotojams." },
              { href: "/darbo-laiko-apskaita", title: "Darbo laiko apskaita", text: "Fiksuokite darbo pradžią, pertraukas ir dirbtas valandas." },
              { href: "/medziagu-uzsakymai", title: "Medžiagų užsakymai", text: "Peržiūrėkite objektų medžiagų poreikius ir jų būsenas." },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="rounded-2xl border border-slate-200 p-6 hover:border-accent">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{item.text}</p>
              </Link>
            ))}
          </div>
        </section>

        <Features />
        <Pricing />

        <section className="flex flex-wrap text-white">
          <div className="box-border flex flex-[1_1_480px] items-center bg-accent px-5 py-12 sm:px-14 sm:py-[72px]">
            <h2 className="max-w-[640px] font-display text-3xl font-bold leading-[1.08] tracking-tight sm:text-[44px]">Visi komandos darbai, objektai ir darbo laikas – vienoje vietoje.</h2>
          </div>
          <div className="box-border flex flex-[1_1_360px] items-center bg-brand-red px-5 py-10 sm:px-14 sm:py-[72px]">
            <Link href="/registracija" className="w-full rounded-xl bg-white px-8 py-[18px] text-center text-lg font-semibold text-navy hover:bg-surface sm:w-auto">Išbandyti DarboRitmą</Link>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:px-8">
        <Logo size={28} />
        <address className="w-full not-italic leading-relaxed sm:order-last">
          <strong className="font-semibold">{legal.name || "DarboRitmas"}</strong>
          {legal.code ? `, ${legal.codeLabel} ${legal.code}` : ""}
          {legal.address ? `, ${legal.address}` : ""}
          {legal.email ? (
            <>
              {". El. paštas: "}
              <a href={`mailto:${legal.email}`} className="underline">{legal.email}</a>
            </>
          ) : null}
          . Mokėjimus tvarko Paddle (Merchant of Record).
        </address>
        <span className="flex flex-wrap gap-x-5 gap-y-1">
          <Link href="/salygos" className="hover:underline">Naudojimo sąlygos</Link>
          <Link href="/grazinimai" className="hover:underline">Atšaukimas ir grąžinimai</Link>
          <Link href="/privatumas" className="hover:underline">Privatumo politika</Link>
          <Link href="/prisijungimas" className="hover:underline">Prisijungti</Link>
          <span>© DarboRitmas</span>
        </span>
      </footer>
    </div>
  );
}
