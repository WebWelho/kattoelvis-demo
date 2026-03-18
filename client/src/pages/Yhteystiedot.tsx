/* Kattotyö Yritys Brand Design – Yhteystiedot Page
 * Colors: Red, Black, White
 */
import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { useSEO } from "@/hooks/useSEO";
import { Link } from "wouter";
import { Mail, Clock, Shield, MapPin, FileText } from "lucide-react";

export default function Yhteystiedot() {
  useSEO({
    title: "Yhteystiedot – Kattotyö Yritys | Kattoremontit Kuopiossa",
    description: "Ota yhteyttä Katto Elvikseen. Tarjoukset ja tilaukset: antero.taskinen@kattotyoyritys.fi. Palvelemme Kuopiossa ja lähialueilla.",
    keywords: "Kattotyö Yritys yhteystiedot, kattoremontti tarjous Kuopio, ota yhteyttä",
  });

  return (
    <Layout>
      {/* Header */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-16" style={{ background: "oklch(0.12 0.005 250)" }}>
        <div className="container">
          <div className="flex items-center gap-2 text-sm mb-4" style={{ color: "oklch(0.55 0.005 250)" }}>
            <Link href="/" className="hover:text-white transition-colors">Etusivu</Link>
            <span>/</span>
            <span style={{ color: "oklch(0.55 0.22 25)" }}>Yhteystiedot</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Ota yhteyttä
          </h1>
          <p className="text-base md:text-lg max-w-xl" style={{ color: "oklch(0.65 0.002 250)" }}>
            Kerro meille tarpeestasi ja vastaamme yhteydenottoihin mahdollisimman pian. Palvelemme Kuopiossa ja lähialueilla.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12 md:py-20" style={{ background: "oklch(0.98 0.002 250)" }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12">
            {/* Contact Person 1 */}
            <AnimatedSection>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-border h-full">
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white"
                    style={{ background: "linear-gradient(135deg, oklch(0.55 0.22 25), oklch(0.45 0.22 25))", fontFamily: "var(--font-heading)" }}
                  >
                    AT
                  </div>
                  <div>
                    <h2 className="text-lg font-bold" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                      Timo Tekijä
                    </h2>
                    <p className="text-sm font-medium" style={{ color: "oklch(0.55 0.22 25)" }}>
                      Tarjoukset ja tilaukset
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <a
                    href="mailto:antero.taskinen@kattotyoyritys.fi"
                    className="flex items-center gap-3 text-sm transition-colors hover:opacity-80"
                    style={{ color: "oklch(0.22 0.005 250)" }}
                  >
                    <Mail size={16} style={{ color: "oklch(0.55 0.22 25)" }} />
                    antero.taskinen@kattotyoyritys.fi
                  </a>
                  <div className="flex items-center gap-3 text-sm" style={{ color: "oklch(0.45 0.005 250)" }}>
                    <Clock size={16} style={{ color: "oklch(0.55 0.22 25)" }} />
                    Ma–Pe klo 09:00–17:30
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Person 2 */}
            <AnimatedSection delay={150}>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-border h-full">
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white"
                    style={{ background: "linear-gradient(135deg, oklch(0.22 0.005 250), oklch(0.15 0.005 250))", fontFamily: "var(--font-heading)" }}
                  >
                    TT
                  </div>
                  <div>
                    <h2 className="text-lg font-bold" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                      Tomi Taskinen
                    </h2>
                    <p className="text-sm font-medium" style={{ color: "oklch(0.55 0.22 25)" }}>
                      Työsuojeluvaltuutettu ja työnjohtaja
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <a
                    href="mailto:tomi.taskinen@kattotyoyritys.fi"
                    className="flex items-center gap-3 text-sm transition-colors hover:opacity-80"
                    style={{ color: "oklch(0.22 0.005 250)" }}
                  >
                    <Mail size={16} style={{ color: "oklch(0.55 0.22 25)" }} />
                    tomi.taskinen@kattotyoyritys.fi
                  </a>
                  <div className="flex items-center gap-3 text-sm" style={{ color: "oklch(0.45 0.005 250)" }}>
                    <Clock size={16} style={{ color: "oklch(0.55 0.22 25)" }} />
                    Ma–Pe klo 07:00–15:30
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Contact Person 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12">
            <AnimatedSection delay={300}>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-border h-full">
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white"
                    style={{ background: "linear-gradient(135deg, oklch(0.35 0.005 250), oklch(0.22 0.005 250))", fontFamily: "var(--font-heading)" }}
                  >
                    OA
                  </div>
                  <div>
                    <h2 className="text-lg font-bold" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                      RKM Olavi Ahonen
                    </h2>
                    <p className="text-sm font-medium" style={{ color: "oklch(0.55 0.22 25)" }}>
                      Työmaa vastaava
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <a
                    href="mailto:olavi.ahonen@kattotyoyritys.fi"
                    className="flex items-center gap-3 text-sm transition-colors hover:opacity-80"
                    style={{ color: "oklch(0.22 0.005 250)" }}
                  >
                    <Mail size={16} style={{ color: "oklch(0.55 0.22 25)" }} />
                    olavi.ahonen@kattotyoyritys.fi
                  </a>
                  <div className="flex items-center gap-3 text-sm" style={{ color: "oklch(0.45 0.005 250)" }}>
                    <Clock size={16} style={{ color: "oklch(0.55 0.22 25)" }} />
                    Ma–Pe klo 07:00–15:30
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Company Info */}
            <AnimatedSection delay={400}>
              <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-border h-full">
                <h3 className="text-lg font-bold mb-4" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                  Yritystiedot
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm" style={{ color: "oklch(0.22 0.005 250)" }}>
                    <MapPin size={16} style={{ color: "oklch(0.55 0.22 25)" }} />
                    Kuopio ja lähialueet
                  </div>
                  <div className="flex items-center gap-3 text-sm" style={{ color: "oklch(0.22 0.005 250)" }}>
                    <FileText size={16} style={{ color: "oklch(0.55 0.22 25)" }} />
                    Y-tunnus: 1529568-1
                  </div>
                  <div className="flex items-center gap-3 text-sm" style={{ color: "oklch(0.22 0.005 250)" }}>
                    <Shield size={16} style={{ color: "oklch(0.55 0.22 25)" }} />
                    Vakuutukset: LähiTapiola
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Billing Info */}
          <AnimatedSection delay={500}>
            <div
              className="rounded-xl p-6 md:p-8"
              style={{ background: "oklch(0.96 0.002 250)", border: "1px solid oklch(0.90 0.002 250)" }}
            >
              <h3 className="text-xl font-bold mb-6" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                Laskutusosoite
              </h3>
              <p className="text-sm font-semibold mb-4" style={{ color: "oklch(0.22 0.005 250)" }}>
                Kattotyö Yritys / LY 1529568-1
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-sm font-bold mb-2" style={{ color: "oklch(0.55 0.22 25)", fontFamily: "var(--font-heading)" }}>
                    Vaihtoehto 1 – Verkkolasku
                  </h4>
                  <p className="text-sm" style={{ color: "oklch(0.35 0.005 250)" }}>
                    Verkkolaskuosoite: 003715295681<br />
                    Operaattoritunnus: 003708599126<br />
                    Välittäjä: Open Text Oy
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-bold mb-2" style={{ color: "oklch(0.55 0.22 25)", fontFamily: "var(--font-heading)" }}>
                    Vaihtoehto 2 – Sähköposti
                  </h4>
                  <p className="text-sm" style={{ color: "oklch(0.35 0.005 250)" }}>
                    fennoa.501885@erin.posti.com
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-bold mb-2" style={{ color: "oklch(0.55 0.22 25)", fontFamily: "var(--font-heading)" }}>
                    Vaihtoehto 3 – Kirjelasku
                  </h4>
                  <p className="text-sm" style={{ color: "oklch(0.35 0.005 250)" }}>
                    T.MI KATTO ELVIS<br />
                    PL 69536<br />
                    01051 LASKUT
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6" style={{ borderTop: "1px solid oklch(0.90 0.002 250)" }}>
                <h4 className="text-sm font-bold mb-2" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                  Vakuutustiedot – LähiTapiola
                </h4>
                <p className="text-sm" style={{ color: "oklch(0.35 0.005 250)" }}>
                  Vastuuvakuutus ja tapaturmavakuutus. Sääkatostöitä varten erillinen lisätyövakuutus työlle ja tarvikkeille. Isompia vahinkoja varten jatkuva rakennustyöaikainen vakuutus.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
}
