/* Kattotyö Yritys – Layout with hero-navbar-video skill pattern
 * Transparent-to-glass floating navbar, mobile hamburger, anchor links
 * z-index hierarchy: hamburger=101, navbar wrapper=100, mobile menu=98, hero content=5
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Mail, ArrowRight, ChevronUp } from "lucide-react";

const LOGO_WHITE = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/nZvVKNHYXxHPUgNMGbBttJ/kattotyoyritys-logo-white_68206386.png";
const LOGO_DARK = "https://d2xsxph8kpxj0f.cloudfront.net/310519663368561525/nZvVKNHYXxHPUgNMGbBttJ/kattotyoyritys-logo-nobg_5e6b5cd0.png";

interface NavItem {
  label: string;
  href: string;
  anchor?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Etusivu", href: "/" },
  { label: "Palvelut", href: "/kattotyot", anchor: "palvelut" },
  { label: "Kattotyöt", href: "/kattotyot" },
  { label: "Julkisivutyöt", href: "/julkisivutyot" },
  { label: "Yhteystiedot", href: "/yhteystiedot", anchor: "yhteystiedot" },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const navHeight = window.innerWidth >= 640 ? 104 : 72;
  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - navHeight - 8,
    behavior: "smooth",
  });
}

interface LayoutProps {
  children: React.ReactNode;
  isHomePage?: boolean;
}

export function Layout({ children, isHomePage = false }: LayoutProps) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const isHome = isHomePage || location === "/";
  const isTransparent = isHome && !scrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  // iOS-safe scroll lock (skill pattern)
  useEffect(() => {
    if (window.innerWidth >= 1024) {
      document.body.style.overflow = mobileOpen ? "hidden" : "";
    } else {
      if (mobileOpen) {
        document.body.style.position = "fixed";
        document.body.style.width = "100%";
      } else {
        document.body.style.position = "";
        document.body.style.width = "";
      }
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    };
  }, [mobileOpen]);

  function handleNavClick(item: NavItem) {
    if (isHome && item.anchor) {
      scrollToSection(item.anchor);
      setMobileOpen(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* ===== NAVBAR – skill z-index hierarchy ===== */}
      <div
        className="fixed top-0 left-0 right-0 z-[100] flex justify-center w-full px-0 sm:px-4 py-0 sm:py-3 transition-all duration-300 isolate"
        style={{ pointerEvents: "none" }}
      >
        <header
          className={`w-full pointer-events-auto transition-all duration-500 ${
            isTransparent
              ? "bg-transparent"
              : scrolled
                ? "sm:max-w-6xl sm:rounded-2xl glass-nav"
                : "bg-white border-b border-border"
          }`}
        >
          <div className="container flex items-center justify-between" style={{ height: "72px" }}>
            {/* Logo */}
            <Link href="/" className="flex items-center group relative z-[101]">
              <img
                src={isTransparent ? LOGO_WHITE : LOGO_DARK}
                alt="Kattotyö Yritys – Kattoremontit Kuopiossa"
                className="h-12 md:h-14 w-auto object-contain transition-opacity duration-300"
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = location === item.href;
                if (isHome && item.anchor) {
                  return (
                    <button
                      key={item.label}
                      onClick={() => scrollToSection(item.anchor!)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isTransparent
                          ? "text-white/90 hover:text-white hover:bg-white/10"
                          : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                      }`}
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {item.label}
                    </button>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isTransparent
                        ? "text-white/90 hover:text-white hover:bg-white/10"
                        : isActive
                          ? "text-brand-red"
                          : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                    style={{
                      fontFamily: "var(--font-body)",
                      ...(isActive && !isTransparent ? { color: "oklch(0.55 0.22 25)" } : {}),
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/yhteystiedot"
                className="ml-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 hover:scale-[1.02]"
                style={{ background: "oklch(0.55 0.22 25)", fontFamily: "var(--font-body)" }}
              >
                Pyydä tarjous
                <ArrowRight size={16} />
              </Link>
            </nav>

            {/* Hamburger – CRITICAL: z-101, explicit pointerEvents, touchAction (skill pattern) */}
            <button
              className="lg:hidden flex items-center justify-center"
              style={{
                width: "48px",
                height: "48px",
                position: "relative",
                zIndex: 101,
                pointerEvents: "auto",
                touchAction: "manipulation",
                WebkitTapHighlightColor: "transparent",
                cursor: "pointer",
              }}
              onClick={(e) => {
                e.stopPropagation();
                setMobileOpen((prev) => !prev);
              }}
              type="button"
              aria-label="Valikko"
            >
              {mobileOpen ? (
                <X size={24} className="text-gray-900" />
              ) : (
                <Menu size={24} className={isTransparent ? "text-white" : "text-gray-900"} />
              )}
            </button>
          </div>

          {/* Mobile Menu – fixed full-screen slide from right (skill pattern) */}
          <div
            className="lg:hidden"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "white",
              overflowY: "auto",
              zIndex: 98,
              paddingTop: "72px",
              transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
              transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              WebkitOverflowScrolling: "touch",
              pointerEvents: mobileOpen ? "auto" : "none",
            }}
            aria-hidden={!mobileOpen}
          >
            <div className="container py-6 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = location === item.href;
                if (isHome && item.anchor) {
                  return (
                    <button
                      key={item.label}
                      onClick={() => handleNavClick(item)}
                      className="py-3.5 px-4 rounded-lg text-left text-base font-medium transition-colors hover:bg-gray-50"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "oklch(0.15 0.005 250)",
                      }}
                    >
                      {item.label}
                    </button>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`py-3.5 px-4 rounded-lg text-base font-medium transition-colors ${
                      isActive ? "bg-red-50" : "hover:bg-gray-50"
                    }`}
                    style={{
                      fontFamily: "var(--font-body)",
                      color: isActive ? "oklch(0.55 0.22 25)" : "oklch(0.15 0.005 250)",
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/yhteystiedot"
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg text-base font-semibold text-white transition-all"
                style={{ background: "oklch(0.55 0.22 25)" }}
              >
                Pyydä tarjous
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </header>
      </div>

      {/* Main Content – isolation prevents stacking context leaks (skill pattern) */}
      <main
        className={`flex-1 ${isHome ? "" : "pt-[72px] sm:pt-[104px]"} pb-16 md:pb-0`}
        style={{ isolation: "isolate" }}
      >
        {children}
      </main>

      {/* ===== FOOTER ===== */}
      <footer style={{ background: "oklch(0.12 0.005 250)" }}>
        <div className="container py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
            {/* Brand */}
            <div>
              <div className="mb-4">
                <img src={LOGO_WHITE} alt="Kattotyö Yritys" className="h-12 w-auto object-contain" />
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "oklch(0.65 0.005 250)" }}>
                Kattoremontit, julkisivutyöt ja sääkatostyöt Kuopiossa ja lähialueilla. Kolmen vuosikymmenen kokemus rakennusalalta.
              </p>
              <p className="text-xs mt-4" style={{ color: "oklch(0.45 0.005 250)" }}>
                Y-tunnus: 1529568-1
              </p>
            </div>

            {/* Palvelut */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: "oklch(0.55 0.22 25)", fontFamily: "var(--font-heading)" }}>
                Palvelut
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/kattotyot" className="text-sm transition-colors hover:text-white" style={{ color: "oklch(0.65 0.005 250)" }}>
                    Kattotyöt
                  </Link>
                </li>
                <li>
                  <Link href="/julkisivutyot" className="text-sm transition-colors hover:text-white" style={{ color: "oklch(0.65 0.005 250)" }}>
                    Julkisivutyöt
                  </Link>
                </li>
                <li>
                  <span className="text-sm" style={{ color: "oklch(0.65 0.005 250)" }}>
                    Sääkatostyöt
                  </span>
                </li>
              </ul>
            </div>

            {/* Yhteystiedot */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: "oklch(0.55 0.22 25)", fontFamily: "var(--font-heading)" }}>
                Yhteystiedot
              </h3>
              <div className="space-y-3">
                <a
                  href="mailto:antero.taskinen@kattotyoyritys.fi"
                  className="flex items-center gap-2 text-sm transition-colors hover:text-white"
                  style={{ color: "oklch(0.65 0.005 250)" }}
                >
                  <Mail size={16} style={{ color: "oklch(0.55 0.22 25)" }} />
                  antero.taskinen@kattotyoyritys.fi
                </a>
                <p className="text-sm" style={{ color: "oklch(0.65 0.005 250)" }}>
                  Kuopio ja lähialueet
                </p>
                <p className="text-sm" style={{ color: "oklch(0.45 0.005 250)" }}>
                  Ma–Pe 07:00–17:30
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: "oklch(0.25 0.005 250)" }}>
            <p className="text-xs" style={{ color: "oklch(0.40 0.005 250)" }}>
              &copy; {new Date().getFullYear()} Kattotyö Yritys. Kaikki oikeudet pidätetään.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs" style={{ color: "oklch(0.40 0.005 250)" }}>
                Vakuutukset: LähiTapiola
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Bar – z-[90] (skill hierarchy) */}
      <div
        className="fixed bottom-0 left-0 right-0 z-[90] md:hidden flex border-t"
        style={{ borderColor: "oklch(0.20 0.005 250)" }}
      >
        <a
          href="mailto:antero.taskinen@kattotyoyritys.fi"
          className="flex-1 flex items-center justify-center gap-2 py-4 text-white font-semibold text-sm"
          style={{ background: "oklch(0.15 0.005 250)", fontFamily: "var(--font-body)" }}
        >
          <Mail size={18} />
          Sähköposti
        </a>
        <Link
          href="/yhteystiedot"
          className="flex-1 flex items-center justify-center gap-2 py-4 font-semibold text-sm text-white"
          style={{ background: "oklch(0.55 0.22 25)", fontFamily: "var(--font-body)" }}
        >
          Pyydä tarjous
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Scroll to top – z-[89] (skill hierarchy) */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-20 md:bottom-8 right-4 z-[89] p-3 rounded-full shadow-lg text-white transition-all hover:scale-110"
          style={{ background: "oklch(0.55 0.22 25)" }}
          aria-label="Takaisin ylös"
        >
          <ChevronUp size={20} />
        </button>
      )}
    </div>
  );
}
