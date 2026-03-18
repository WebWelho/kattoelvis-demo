/* Kattotyö Yritys – Home Page with Video Hero (hero-navbar-video skill)
 * Video background with parallax, anchor sections
 */
import { useRef, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { useSEO } from "@/hooks/useSEO";
import { Link } from "wouter";
import {
  ArrowRight,
  Shield,
  Clock,
  Award,
  Home as HomeIcon,
  Building2,
  Snowflake,
  CheckCircle,
} from "lucide-react";

const HERO_VIDEO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/nZvVKNHYXxHPUgNMGbBttJ/hero-video_edb78af3.mp4";
const HERO_POSTER = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/nZvVKNHYXxHPUgNMGbBttJ/hero-roofing-MAm6MWmGu4rt2p9V95niQF.webp";
const KATTOTYOT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/nZvVKNHYXxHPUgNMGbBttJ/kattotyot-service-77BVur3fZnRMskKhtP2mCe.webp";
const JULKISIVU_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/nZvVKNHYXxHPUgNMGbBttJ/julkisivu-service-Zoj9jsD74iDBZ3dexhBPsW.webp";
const SAAKATOTYOT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/nZvVKNHYXxHPUgNMGbBttJ/saakatotyot-Lp6WNmD2hbJqT8UunjVzKP.webp";
const TEAM_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/nZvVKNHYXxHPUgNMGbBttJ/about-team-iqDuZogFBuzpnH4nLBjDc5.webp";

const PARTNER_LOGOS = [
  { name: "Katepal" },
  { name: "Ruukki" },
  { name: "K-Rauta" },
  { name: "Benders" },
  { name: "Stark" },
  { name: "Nesco" },
];

export default function Home() {
  useSEO({
    title: "Kattotyö Yritys – Kattoremontit ja julkisivutyöt Kuopiossa | 30v kokemus",
    description: "Kattotyö Yritys toteuttaa laadukkaat kattoremontit, julkisivutyöt ja sääkatostyöt Kuopiossa. Kolmen vuosikymmenen kokemus. Avaimet käteen -toteutus. Pyydä tarjous!",
    keywords: "kattoremontti Kuopio, kattotyöt, julkisivuremontti, sääkatostyöt, peltikatto, konesaumakatto",
  });

  // Parallax refs (skill pattern)
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const hero = heroRef.current;
      const video = videoRef.current;
      const overlay = heroOverlayRef.current;
      if (!hero || !video) return;
      const progress = Math.min(window.scrollY / hero.offsetHeight, 1);
      video.style.transform = `scale(${1 + progress * 0.08}) translateY(${progress * -4}%)`;
      if (overlay) overlay.style.opacity = String(progress * 0.7);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Layout isHomePage>
      {/* ============ HERO with VIDEO (skill pattern) ============ */}
      <section
        ref={heroRef}
        className="hero relative flex items-center -mt-[72px] sm:-mt-[104px]"
        style={{ minHeight: "clamp(680px, 95vh, 900px)" }}
      >
        {/* Video background – z-0 */}
        <video
          ref={videoRef}
          style={{ zIndex: 0, willChange: "transform" }}
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_POSTER}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>

        {/* Dark gradient for text readability – z-2 */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.30) 55%, transparent 100%)",
            zIndex: 2,
          }}
        />
        {/* Mobile bottom gradient – z-2 */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.60) 0%, transparent 55%)",
            zIndex: 2,
          }}
        />
        {/* Scroll-fade overlay – z-3 */}
        <div
          ref={heroOverlayRef}
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundColor: "rgba(0,0,0,1)", opacity: 0, zIndex: 3 }}
        />

        {/* Hero Content – z-5 (above overlays, below navbar z-100) */}
        <div className="relative w-full" style={{ zIndex: 5 }}>
          <div className="container pt-[180px] sm:pt-[200px] pb-10 md:pb-20">
            <div className="max-w-2xl">
              {/* Trust badge */}
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
                style={{
                  background: "oklch(0.55 0.22 25 / 0.25)",
                  color: "oklch(0.95 0.05 25)",
                  border: "1px solid oklch(0.55 0.22 25 / 0.5)",
                }}
              >
                <Award size={16} />
                Yli 30 vuoden kokemus rakennusalalta
              </div>

              <h1
                className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Laadukkaat kattoremontit{" "}
                <span style={{ color: "oklch(0.62 0.20 25)" }}>Kuopiossa</span>
              </h1>

              <p
                className="text-lg md:text-xl leading-relaxed mb-8 max-w-xl"
                style={{ color: "rgba(255,255,255,0.88)" }}
              >
                Kattotyö Yritys toteuttaa kattoremontit, julkisivutyöt ja sääkatostyöt avaimet käteen -periaatteella. Palvelemme taloyhtiöitä, rakennusliikkeitä ja yksityisasiakkaita.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  href="/yhteystiedot"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg text-base font-bold text-white transition-all hover:opacity-90 hover:scale-[1.02] shadow-lg"
                  style={{ background: "oklch(0.55 0.22 25)", fontFamily: "var(--font-heading)" }}
                >
                  Pyydä tarjous
                  <ArrowRight size={18} />
                </Link>
                <a
                  href="mailto:antero.taskinen@kattotyoyritys.fi"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg text-base font-semibold transition-all hover:bg-white/20"
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    color: "white",
                    border: "1px solid rgba(255,255,255,0.25)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  Lähetä sähköpostia
                </a>
              </div>

              {/* Micro-trust bullets */}
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                <span className="flex items-center gap-1.5">
                  <CheckCircle size={14} style={{ color: "oklch(0.55 0.22 25)" }} />
                  Maksuton arvio
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle size={14} style={{ color: "oklch(0.55 0.22 25)" }} />
                  Ei sitoumuksia
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle size={14} style={{ color: "oklch(0.55 0.22 25)" }} />
                  Asbestilupa
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Diagonal bottom cut */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 md:h-24"
          style={{
            background: "oklch(0.98 0.002 250)",
            clipPath: "polygon(0 100%, 100% 40%, 100% 100%)",
            zIndex: 6,
          }}
        />
      </section>

      {/* ============ TRUST BAR ============ */}
      <section className="py-8 md:py-12" style={{ background: "oklch(0.98 0.002 250)" }}>
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: <Clock size={24} />, label: "30+ vuotta", sub: "kokemusta" },
              { icon: <Shield size={24} />, label: "Vakuutettu", sub: "LähiTapiola" },
              { icon: <Award size={24} />, label: "Asbestilupa", sub: "sertifioitu" },
              { icon: <HomeIcon size={24} />, label: "Avaimet käteen", sub: "toteutus" },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="flex items-center gap-3 md:gap-4">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ background: "oklch(0.55 0.22 25 / 0.1)", color: "oklch(0.55 0.22 25)" }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-base md:text-lg font-bold" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                      {item.label}
                    </p>
                    <p className="text-xs md:text-sm" style={{ color: "oklch(0.50 0.005 250)" }}>
                      {item.sub}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SERVICES (anchor: palvelut) ============ */}
      <section id="palvelut" className="py-16 md:py-24" style={{ background: "oklch(0.98 0.002 250)" }}>
        <div className="container">
          <AnimatedSection className="text-center mb-12 md:mb-16">
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "oklch(0.55 0.22 25)", fontFamily: "var(--font-heading)" }}>
              Palvelumme
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
              Kattavat rakennuspalvelut
            </h2>
            <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: "oklch(0.40 0.005 250)" }}>
              Toteutamme kaikki kattoremontit, julkisivutyöt ja sääkatostyöt ammattitaidolla ja laadukkailla materiaaleilla.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Kattotyöt */}
            <AnimatedSection delay={0}>
              <Link href="/kattotyot" className="group block h-full">
                <div className="relative overflow-hidden rounded-xl bg-white shadow-sm border border-border h-full transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={KATTOTYOT_IMG}
                      alt="Kattotyöt ja kattoremontit Kuopiossa"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ background: "oklch(0.55 0.22 25 / 0.1)", color: "oklch(0.55 0.22 25)" }}
                      >
                        <HomeIcon size={20} />
                      </div>
                      <h3 className="text-xl font-bold" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                        Kattotyöt
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "oklch(0.40 0.005 250)" }}>
                      Toteutamme omakotitalojen, rivitalojen, kerrostalojen ja teollisuuskiinteistöjen kaikki kattoremontit avaimet käteen -periaatteella.
                    </p>
                    <span
                      className="inline-flex items-center gap-1 text-sm font-semibold transition-colors"
                      style={{ color: "oklch(0.55 0.22 25)" }}
                    >
                      Lue lisää <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </AnimatedSection>

            {/* Julkisivutyöt */}
            <AnimatedSection delay={150}>
              <Link href="/julkisivutyot" className="group block h-full">
                <div className="relative overflow-hidden rounded-xl bg-white shadow-sm border border-border h-full transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={JULKISIVU_IMG}
                      alt="Julkisivuremontit Kuopiossa"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ background: "oklch(0.55 0.22 25 / 0.1)", color: "oklch(0.55 0.22 25)" }}
                      >
                        <Building2 size={20} />
                      </div>
                      <h3 className="text-xl font-bold" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                        Julkisivutyöt
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "oklch(0.40 0.005 250)" }}>
                      Peruskorjaamme rakennukset kokonaisvaltaisesti. Samalla kertaa toteutettu julkisivu- ja kattoremontti on myös kustannuksiltaan kannattavampi.
                    </p>
                    <span
                      className="inline-flex items-center gap-1 text-sm font-semibold transition-colors"
                      style={{ color: "oklch(0.55 0.22 25)" }}
                    >
                      Lue lisää <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </AnimatedSection>

            {/* Sääkatostyöt */}
            <AnimatedSection delay={300}>
              <div className="group block h-full">
                <div className="relative overflow-hidden rounded-xl bg-white shadow-sm border border-border h-full transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={SAAKATOTYOT_IMG}
                      alt="Sääkatostyöt – kattoremontti talvella"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ background: "oklch(0.55 0.22 25 / 0.1)", color: "oklch(0.55 0.22 25)" }}
                      >
                        <Snowflake size={20} />
                      </div>
                      <h3 className="text-xl font-bold" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
                        Sääkatostyöt
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "oklch(0.40 0.005 250)" }}>
                      Kattoremontti voidaan suorittaa myös sääkatostyönä omalla kalustolla. Avaimet käteen -periaatteella talvitöitä ja vaativien kohteiden tekemistä.
                    </p>
                    <Link
                      href="/yhteystiedot"
                      className="inline-flex items-center gap-1 text-sm font-semibold transition-colors"
                      style={{ color: "oklch(0.55 0.22 25)" }}
                    >
                      Pyydä tarjous <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ============ ABOUT / WHY US (anchor: yritys) ============ */}
      <section
        id="yritys"
        className="relative py-16 md:py-24 diagonal-top"
        style={{ background: "oklch(0.12 0.005 250)" }}
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* Image */}
            <AnimatedSection>
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <img
                  src={TEAM_IMG}
                  alt="Katto Elviksen ammattitaitoinen tiimi"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 p-4 md:p-6"
                  style={{ background: "linear-gradient(transparent, oklch(0.08 0.005 250 / 0.8))" }}
                >
                  <p className="text-white text-sm font-medium" style={{ fontFamily: "var(--font-body)" }}>
                    Kokenut ja ammattitaitoinen tiimimme
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Text */}
            <AnimatedSection delay={200}>
              <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "oklch(0.55 0.22 25)", fontFamily: "var(--font-heading)" }}>
                Miksi Kattotyö Yritys?
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                Kattotöiden kokenut ammattilainen
              </h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: "oklch(0.72 0.002 250)" }}>
                Katto Elviksen kokenut ja ammattitaitoinen tiimi toteuttaa Kuopiossa ja lähialueilla laadukkaita kattoremontteja ja muita kattotöitä. Kattoremonttien ohessa remontoimme myös julkisivuja ja teemme muuta rakennusalan urakointia.
              </p>
              <p className="text-base leading-relaxed mb-8" style={{ color: "oklch(0.72 0.002 250)" }}>
                Palvelemme taloyhtiöitä ja rakennusliikkeitä kaikissa kattoremonttitarpeissa ja rakennuspalvelujen parissa kolmen vuosikymmenen kokemuksella.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Peltikattoremontti",
                  "Tiilikattoremontti",
                  "Bitumikattoremontti",
                  "Konesaumakattotyöt",
                  "Julkisivuremontit",
                  "Sääkatostyöt",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle size={16} style={{ color: "oklch(0.55 0.22 25)" }} />
                    <span className="text-sm font-medium text-white">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/yhteystiedot"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-base font-bold text-white transition-all hover:opacity-90 hover:scale-[1.02]"
                style={{ background: "oklch(0.55 0.22 25)", fontFamily: "var(--font-heading)" }}
              >
                Ota yhteyttä
                <ArrowRight size={18} />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ============ PARTNERS ============ */}
      <section className="py-12 md:py-16" style={{ background: "oklch(0.96 0.002 250)" }}>
        <div className="container">
          <AnimatedSection className="text-center mb-8">
            <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: "oklch(0.45 0.005 250)", fontFamily: "var(--font-heading)" }}>
              Luotettavat yhteistyökumppanit
            </p>
          </AnimatedSection>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {PARTNER_LOGOS.map((partner, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div
                  className="px-6 py-3 rounded-lg text-lg font-bold tracking-wide"
                  style={{
                    color: "oklch(0.45 0.005 250)",
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  {partner.name}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA (anchor: yhteystiedot) ============ */}
      <section id="yhteystiedot" className="py-16 md:py-24" style={{ background: "oklch(0.98 0.002 250)" }}>
        <div className="container">
          <AnimatedSection className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "oklch(0.15 0.005 250)", fontFamily: "var(--font-heading)" }}>
              Tarvitsetko kattoremonttia?
            </h2>
            <p className="text-base md:text-lg mb-8" style={{ color: "oklch(0.40 0.005 250)" }}>
              Ota yhteyttä ja pyydä maksuton arvio. Vastaamme yhteydenottoihin mahdollisimman pian.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <Link
                href="/yhteystiedot"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-lg text-base font-bold text-white transition-all hover:opacity-90 hover:scale-[1.02] shadow-lg"
                style={{ background: "oklch(0.55 0.22 25)", fontFamily: "var(--font-heading)" }}
              >
                Pyydä tarjous
                <ArrowRight size={18} />
              </Link>
              <a
                href="mailto:antero.taskinen@kattotyoyritys.fi"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-lg text-base font-semibold transition-all hover:bg-gray-100"
                style={{
                  background: "white",
                  color: "oklch(0.22 0.005 250)",
                  border: "1px solid oklch(0.90 0.002 250)",
                  fontFamily: "var(--font-body)",
                }}
              >
                antero.taskinen@kattotyoyritys.fi
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm" style={{ color: "oklch(0.45 0.005 250)" }}>
              <span className="flex items-center gap-1.5">
                <CheckCircle size={14} style={{ color: "oklch(0.55 0.22 25)" }} />
                Maksuton arvio
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle size={14} style={{ color: "oklch(0.55 0.22 25)" }} />
                Ei sitoumuksia
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle size={14} style={{ color: "oklch(0.55 0.22 25)" }} />
                Vakuutettu toiminta
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>
    
      {/* Portfolio footer */}
      <div style={{textAlign:"center",padding:"14px",fontSize:"12px",color:"#999",borderTop:"1px solid rgba(0,0,0,0.1)"}}>
        Toteutettu{" "}<a href="https://webwelho.com" style={{color:"#666",textDecoration:"none"}}>WebWelho</a>{" "}Perus-paketilla · webwelho.com
      </div>
    </Layout>
  );
}
