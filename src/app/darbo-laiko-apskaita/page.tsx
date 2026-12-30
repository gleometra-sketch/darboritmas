import Link from "next/link";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Darbo laiko apskaitos programa darbuotojams",
  description:
    "Žymėkite darbuotojų darbo pradžią, pertraukas ir pabaigą telefone. Apskaitykite darbo valandas pagal dienas, savaites ir mėnesius su DarboRitmu.",
  alternates: {
    canonical: "/darbo-laiko-apskaita",
  },
  openGraph: {
    type: "website",
    locale: "lt_LT",
    url: "/darbo-laiko-apskaita",
    siteName: "DarboRitmas",
    title: "Darbo laiko apskaitos programa darbuotojams | DarboRitmas",
    description:
      "Žymėkite darbuotojų darbo pradžią, pertraukas ir pabaigą telefone. Apskaitykite darbo valandas pagal dienas, savaites ir mėnesius.",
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
    title: "Darbo laiko apskaitos programa darbuotojams | DarboRitmas",
    description:
      "Žymėkite darbuotojų darbo pradžią, pertraukas ir pabaigą telefone. Apskaitykite darbo valandas pagal dienas, savaites ir mėnesius.",
    images: ["/og/darboritmas-og-1200x630.png"],
  },
};
const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Darbo laiko apskaitos programa",
  description:
    "Darbuotojų darbo laiko žymėjimas telefone ir darbo valandų apskaita.",
  url: `${siteUrl()}/darbo-laiko-apskaita`,
  inLanguage: "lt-LT",
};

const features = [
  {
    number: "01",
    title: "Darbo laiko žymėjimas telefone",
    text: "Darbuotojai gali pradėti darbo laiką, pažymėti pertrauką, tęsti darbą ir užbaigti darbo dieną naudodamiesi telefonu.",
  },
  {
    number: "02",
    title: "Aiškus darbo laiko fiksavimas",
    text: "Darbo laiko įrašai padeda matyti, kada darbuotojas pradėjo dirbti, darė pertrauką ir baigė darbą.",
  },
  {
    number: "03",
    title: "Darbo valandos pagal laikotarpius",
    text: "Peržiūrėkite darbuotojų darbo valandas pagal dienas, savaites ir mėnesius. Lengviau įvertinkite komandos darbo laiką.",
  },
  {
    number: "04",
    title: "Darbo laiko istorija",
    text: "Peržiūrėkite ankstesnius darbo laiko įrašus ir informaciją apie darbuotojų dirbtas valandas.",
  },
  {
    number: "05",
    title: "Valandos ir darbo užmokesčio skaičiavimas",
    text: "Pagal darbuotojui nustatytą valandinį įkainį programa gali apskaičiuoti darbo valandų sumą. Įkainio istorija leidžia pritaikyti atitinkamą įkainį jo galiojimo laikotarpiui.",
  },
  {
    number: "06",
    title: "Darbo laikas susietas su objektais",
    text: "Darbo valandų informaciją galima analizuoti pagal objektus ir darbuotojus, kad būtų lengviau suprasti, kur panaudojamas komandos darbo laikas.",
  },
];

export default function DarboLaikoApskaitaPage() {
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
              Darbuotojų laiko apskaita
            </p>
            <h1 className="max-w-[850px] font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
              Darbo laiko apskaitos programa jūsų komandai
            </h1>
            <p className="mt-7 max-w-[720px] text-lg leading-relaxed sm:text-xl">
              Fiksuokite darbuotojų darbo laiką telefone, stebėkite dirbtas
              valandas ir matykite darbo laiko istoriją vienoje sistemoje.
              Mažiau rankinio skaičiavimo ir daugiau aiškumo.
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
      Kitos DarboRitmo galimybės
    </h2>
    <div className="mt-5">
      <Link
        href="/medziagu-uzsakymai"
        className="block rounded-2xl border border-slate-200 p-6 hover:border-accent"
      >
        <h3 className="font-bold">Medžiagų užsakymai objektams</h3>
        <p className="mt-2 leading-relaxed text-slate-600">
          Valdykite darbuotojų pateiktus medžiagų poreikius, kiekius
          ir užsakymų informaciją vienoje vietoje.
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
                Darbo laiko apskaita be popierinių tabelių
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-600">
                Kai darbuotojai dirba skirtinguose objektuose, surinkti tikslią
                informaciją apie darbo valandas gali būti sudėtinga. DarboRitmas
                leidžia darbuotojams žymėti darbo laiką telefone, o vadovams
                peržiūrėti surinktus įrašus vienoje vietoje.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Darbo pradžia, pertraukos ir darbo pabaiga fiksuojami sistemoje.
                Taip lengviau peržiūrėti darbuotojų darbo laiką ir planuoti
                kasdienę veiklą.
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
                Darbuotojų darbo laiko apskaita vienoje vietoje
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
                Darbo laikas susijęs su kasdieniais įmonės darbais
              </h2>
              <p className="mt-5 leading-relaxed text-slate-600">
                Darbo valandos yra svarbi darbų planavimo dalis. DarboRitme
                galite kartu valdyti objektus, darbuotojų užduotis ir darbo
                laiko įrašus.
              </p>
              <Link
                href="/darbu-planavimas"
                className="mt-6 inline-flex font-semibold text-accent hover:text-accent-dark"
              >
                Sužinoti apie darbų planavimą →
              </Link>
            </div>
            <div className="rounded-2xl bg-navy p-8 text-white sm:p-10">
              <p className="text-sm font-semibold text-white/70">
                DarboRitmas
              </p>
              <p className="mt-4 font-display text-3xl font-bold">
                Aiški darbo laiko apskaita kiekvieną dieną.
              </p>
              <p className="mt-4 leading-relaxed text-white/80">
                Darbo pradžia, pertraukos, pabaiga ir darbo valandų istorija
                vienoje programoje.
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
