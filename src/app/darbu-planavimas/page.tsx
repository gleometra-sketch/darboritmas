import Link from "next/link";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Darbų planavimo programa objektams ir komandoms",
  description:
    "Planuokite darbus objektuose, priskirkite užduotis darbuotojams ir matykite komandos užimtumą viename kalendoriuje. Išbandykite DarboRitmą nemokamai.",
  alternates: {
    canonical: "/darbu-planavimas",
  },
  openGraph: {
    type: "website",
    locale: "lt_LT",
    url: "/darbu-planavimas",
    siteName: "DarboRitmas",
    title: "Darbų planavimo programa objektams ir komandoms | DarboRitmas",
    description:
      "Planuokite darbus objektuose, priskirkite užduotis darbuotojams ir matykite komandos užimtumą viename kalendoriuje.",
    images: [
      {
        url: "/og/darboritmas-og-1200x630.png",
        width: 1200,
        height: 630,
        alt: "DarboRitmas – modernus sprendimas statybų ir remonto verslui",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Darbų planavimo programa objektams ir komandoms | DarboRitmas",
    description:
      "Planuokite darbus objektuose, priskirkite užduotis darbuotojams ir matykite komandos užimtumą viename kalendoriuje.",
    images: ["/og/darboritmas-og-1200x630.png"],
  },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Darbų planavimo programa",
  description:
    "Darbų objektuose planavimas, darbuotojų priskyrimas ir komandos užimtumo valdymas.",
  url: `${siteUrl()}/darbu-planavimas`,
  inLanguage: "lt-LT",
};

const features = [
  {
    number: "01",
    title: "Visi objektai vienoje vietoje",
    text: "Kurkite objektus, saugokite jų adresus ir susiekite su jais konkrečius darbus. Komanda gali lengviau rasti reikalingą informaciją apie kiekvieną užduotį.",
  },
  {
    number: "02",
    title: "Darbuotojų priskyrimas darbams",
    text: "Priskirkite darbuotojus darbams ir nurodykite planuojamas datas. Aiškiai matykite, kas atsakingas už konkrečią užduotį.",
  },
  {
    number: "03",
    title: "Savaitinis ir mėnesinis kalendorius",
    text: "Peržiūrėkite suplanuotus darbus kalendoriuje. Matykite komandos veiklą savaitės ar mėnesio vaizde ir lengviau planuokite artimiausius darbus.",
  },
  {
    number: "04",
    title: "Neplanuotų darbų sąrašas",
    text: "Dar neturite konkrečios datos užduočiai? Laikykite ją neplanuotų darbų sąraše, kol nuspręsite, kada ją atlikti.",
  },
  {
    number: "05",
    title: "Svarbi informacija prie kiekvieno darbo",
    text: "Prie darbų pateikite pastabas ir kitą komandai reikalingą informaciją. Darbuotojai gali susipažinti su užduoties detalėmis telefone.",
  },
  {
    number: "06",
    title: "Informacija telefone",
    text: "Darbuotojai gali peržiūrėti jiems priskirtus darbus, objektų adresus ir kitą užduoties informaciją telefone.",
  },
];

export default function DarbuPlanavimasPage() {
  return (
    <div className="min-h-screen bg-white text-navy">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <header className="border-b border-slate-100">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link href="/" className="font-display text-xl font-bold tracking-tight">
            DarboRitmas
          </Link>
          <nav aria-label="Pagrindinis" className="flex items-center gap-4">
            <Link href="/" className="hidden font-semibold text-accent hover:text-accent-dark sm:inline">
              Pradžia
            </Link>
            <Link
              href="/prisijungimas"
              className="font-semibold text-accent hover:text-accent-dark"
            >
              Prisijungti
            </Link>
            <Link
              href="/registracija"
              className="rounded-lg bg-navy px-4 py-3 font-semibold text-white hover:bg-navy-700"
            >
              Išbandyti
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-accent px-5 py-16 text-white sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[1100px]">
            <p className="mb-5 inline-block rounded-lg bg-navy px-3.5 py-2 text-sm font-semibold">
              Darbų planavimas įmonėms
            </p>
            <h1 className="max-w-[850px] font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              Darbų planavimo programa jūsų objektams ir komandai
            </h1>
            <p className="mt-7 max-w-[720px] text-lg leading-relaxed sm:text-xl">
              Planuokite darbus objektuose, priskirkite užduotis darbuotojams
              ir matykite komandos užimtumą vienoje sistemoje. Mažiau
              informacijos paieškų, daugiau aiškumo kasdienėje veikloje.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/registracija"
                className="rounded-xl bg-white px-7 py-4 text-center font-semibold text-navy hover:bg-slate-100"
              >
                Išbandyti nemokamai
              </Link>
              <a
                href="#funkcijos"
                className="rounded-xl border-2 border-white px-7 py-3.5 text-center font-semibold text-white hover:bg-white/10"
              >
                Peržiūrėti funkcijas
              </a>
            </div>
            <p className="mt-5 text-sm text-white/85">
              14 dienų nemokamas išbandymas. Banko kortelės nereikia.
            </p>
          </div>
        </section>
<section className="px-5 py-12 sm:px-8">
  <div className="mx-auto max-w-[1100px]">
    <h2 className="font-display text-2xl font-bold sm:text-3xl">
      Susijusios DarboRitmo funkcijos
    </h2>
    <div className="mt-5 grid gap-4 md:grid-cols-2">
      <Link
        href="/darbo-laiko-apskaita"
        className="rounded-2xl border border-slate-200 p-6 hover:border-accent"
      >
        <h3 className="font-bold">Darbo laiko apskaita</h3>
        <p className="mt-2 leading-relaxed text-slate-600">
          Žymėkite darbuotojų darbo laiką, pertraukas ir peržiūrėkite
          darbo valandų istoriją.
        </p>
        <span className="mt-4 inline-block font-semibold text-accent">
          Sužinoti daugiau →
        </span>
      </Link>
      <Link
        href="/medziagu-uzsakymai"
        className="rounded-2xl border border-slate-200 p-6 hover:border-accent"
      >
        <h3 className="font-bold">Medžiagų užsakymai</h3>
        <p className="mt-2 leading-relaxed text-slate-600">
          Registruokite medžiagų poreikį objektuose ir valdykite
          darbuotojų pateiktus prašymus.
        </p>
        <span className="mt-4 inline-block font-semibold text-accent">
          Sužinoti daugiau →
        </span>
      </Link>
    </div>
  </div>
</section>
        <section className="px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-[1100px]">
            <div className="max-w-[760px]">
              <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                Kai darbai vyksta skirtinguose objektuose, svarbus aiškus planas
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Kai vienu metu vykdomi keli projektai, informaciją lengva
                pamesti tarp skambučių, žinučių ir lentelių. DarboRitmas padeda
                vienoje vietoje susieti objektus, darbus, darbuotojus ir
                planuojamas datas.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Vadovai gali planuoti komandos užduotis, o darbuotojai –
                telefone peržiūrėti jiems priskirtų darbų informaciją.
              </p>
            </div>
          </div>
        </section>

        <section id="funkcijos" className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-[1100px]">
            <div className="max-w-[720px]">
              <p className="mb-3 text-sm font-bold uppercase tracking-wider text-accent">
                Programos galimybės
              </p>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Viskas, ko reikia kasdieniam darbų planavimui
              </h2>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <article
                  key={feature.number}
                  className="rounded-2xl border border-slate-200 bg-white p-7"
                >
                  <span className="text-sm font-bold text-brand-red">
                    {feature.number}
                  </span>
                  <h3 className="mt-4 text-xl font-bold">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-600">
                    {feature.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Darbų planavimas ir darbo laiko apskaita vienoje sistemoje
              </h2>
              <p className="mt-5 leading-relaxed text-slate-600">
                DarboRitme darbų planavimas susijęs su kitais kasdieniais
                įmonės procesais. Darbuotojai gali žymėti darbo laiką telefone,
                o vadovai – peržiūrėti darbo valandas ir informaciją apie
                komandos darbus.
              </p>
              <Link
                href="/"
                className="mt-6 inline-flex font-semibold text-accent hover:text-accent-dark"
              >
                Sužinoti daugiau apie DarboRitmą →
              </Link>
            </div>
            <div className="rounded-2xl bg-navy p-8 text-white sm:p-10">
              <p className="text-sm font-semibold text-white/70">
                DarboRitmas
              </p>
              <p className="mt-4 font-display text-3xl font-bold">
                Aiškesnis komandos darbų planas.
              </p>
              <p className="mt-4 leading-relaxed text-white/80">
                Objektai, užduotys, darbuotojai ir darbo laikas – vienoje
                programoje.
              </p>
              <Link
                href="/registracija"
                className="mt-8 inline-flex rounded-xl bg-white px-6 py-4 font-semibold text-navy hover:bg-slate-100"
              >
                Išbandyti 14 dienų nemokamai
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4 text-sm text-slate-500">
          <Link href="/" className="font-bold text-navy">
            DarboRitmas
          </Link>
          <div className="flex flex-wrap gap-5">
            <Link href="/salygos" className="hover:text-accent">
              Naudojimo sąlygos
            </Link>
            <Link href="/privatumas" className="hover:text-accent">
              Privatumo politika
            </Link>
            <Link href="/grazinimai" className="hover:text-accent">
              Pinigų grąžinimas
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
