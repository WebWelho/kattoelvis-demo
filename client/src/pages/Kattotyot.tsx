/* Kattotyö Yritys Brand Design – Kattotyöt Page
 * Colors: Red, Black, White
 */
import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { useSEO } from "@/hooks/useSEO";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Home as HomeIcon } from "lucide-react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/nZvVKNHYXxHPUgNMGbBttJ/kattotyot-service-77BVur3fZnRMskKhtP2mCe.webp";

const SERVICES = [
  "Peltikattoremontti",
  "Tiilikattoremontti",
  "Bitumikattoremontti",
  "Konesaumakattotyöt",
  "Kattorakenteiden muutokset, esimerkiksi tasakatosta harjakatteeksi",
];

export default function Kattotyot() {
  useSEO({
    title: "Kattotyöt ja kattoremontit Kuopiossa | Kattotyö Yritys",
    description: "Kattotyö Yritys toteuttaa kaikki kattoremontit Kuopiossa ja lähialueilla. Peltikatto, tiilikatto, bitumikatto ja konesaumakatto. Avaimet käteen -toteutus.",
    keywords: "kattoremontti Kuopio, peltikattoremontti, tiilikattoremontti, bitumikattoremontti, konesaumakatto, kattotyöt Kuopio",
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-20 md:pt-24">
        <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
          <img
            src={HERO_IMG}
            alt="Kattoremontti – ammattimainen kattotyö Kuopiossa"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 flex items-end"
            style={{ background: "linear-gradient(transparent 40%, oklch(0.08 0.005 250 / 0.80))" }}
          >
            <div className="container pb-8 md:pb-12">
              <div className="flex items-center gap-2 text-sm mb-3" style={{ color: "oklch(0.80 0.002 250)" }}>
                <Link href="/" className="hover:text-white transition-colors">Etusivu</Link>
                <span>/</span>
                <span style={{ color: "oklch(0.55 0.22 25)" }}>Kattotyöt</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                Kattoremontit ja kattotyöt{" "}
                <span style={{ color: "oklch(0.62 0.20 25)" }}>Kuopiossa</span>
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-20" style={{ background: "oklch(0.98 0.002 250)" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 md:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "oklch(0.55 0.22 25)", fontFamily: "var(--font-heading)" }}>
                  Kattotyö Yritys | Kuopio
                </p>
                <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                  Kaikki kattoremontit ja kattotyöt Kuopiossa ja Kuopion seudulla
                </h2>
                <p className="text-base leading-relaxed mb-6" style={{ color: "oklch(0.30 0.005 250)" }}>
                  Kattotyö Yritys nimensä mukaisesti urakoi erilaisten kattotöiden parissa Kuopion alueella. Olemme oiva kumppani kaikenkokoisiin kattoremontteihin ja uudiskohteiden kattotöihin.
                </p>
                <p className="text-base leading-relaxed mb-8" style={{ color: "oklch(0.30 0.005 250)" }}>
                  Toteutamme omakotitalojen ja vapaa-ajanasuntojen, rivi- ja kerrostalojen ja yritys- tai teollisuuskiinteistöjen kaikki kattoremontit alusta loppuun saakka, avaimet käteen -periaatteella.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={200}>
                <div
                  className="rounded-xl p-8 mb-8"
                  style={{ background: "oklch(0.96 0.002 250)", border: "1px solid oklch(0.90 0.002 250)" }}
                >
                  <h3 className="text-xl font-bold mb-4" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                    Kattoremontti avaimet käteen -toteutuksella
                  </h3>
                  <p className="text-base leading-relaxed mb-6" style={{ color: "oklch(0.30 0.005 250)" }}>
                    Kattoremonttipalveluumme kuuluu vanhan vesikatteen purkutyöt, kattorakenteiden tarkastus ja korjaustyöt tarpeen mukaan, lisäeristystyöt, aluskatteen ja tuuletusrimojen asennukset, jonka jälkeen vasta asennamme vesikatteen – tiilikaton, peltikaton, bitumihuovan tai konesaumatun katteen valintasi mukaan.
                  </p>
                  <p className="text-base leading-relaxed" style={{ color: "oklch(0.30 0.005 250)" }}>
                    Avaimet käteen -toteutus sisältää myös kattoturvatuotteiden ja sadevesijärjestelmien asennuksen ja kaikki materiaalihankinnat.
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection delay={300}>
                <h3 className="text-xl font-bold mb-4" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                  Meiltä luonnistuu
                </h3>
                <div className="space-y-3 mb-8">
                  {SERVICES.map((service, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle size={18} className="mt-0.5 flex-shrink-0" style={{ color: "oklch(0.55 0.22 25)" }} />
                      <span className="text-base" style={{ color: "oklch(0.22 0.005 250)" }}>{service}</span>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <AnimatedSection delay={200}>
                <div
                  className="rounded-xl p-6 md:p-8 sticky top-28"
                  style={{ background: "oklch(0.12 0.005 250)" }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: "oklch(0.55 0.22 25 / 0.2)", color: "oklch(0.55 0.22 25)" }}
                    >
                      <HomeIcon size={20} />
                    </div>
                    <h3 className="text-lg font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>
                      Pyydä tarjous
                    </h3>
                  </div>
                  <p className="text-sm mb-6" style={{ color: "oklch(0.65 0.002 250)" }}>
                    Kerro meille kattoremonttitarpeestasi ja saat maksuttoman arvion. Vastaamme yhteydenottoihin mahdollisimman pian.
                  </p>
                  <Link
                    href="/yhteystiedot"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md text-base font-bold text-white transition-all hover:opacity-90"
                    style={{ background: "oklch(0.55 0.22 25)", fontFamily: "var(--font-heading)" }}
                  >
                    Ota yhteyttä
                    <ArrowRight size={16} />
                  </Link>
                  <a
                    href="mailto:antero.taskinen@kattotyoyritys.fi"
                    className="w-full mt-3 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-medium transition-all hover:bg-white/10"
                    style={{ color: "oklch(0.62 0.20 25)", border: "1px solid oklch(0.55 0.22 25 / 0.3)" }}
                  >
                    antero.taskinen@kattotyoyritys.fi
                  </a>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
