import { useEffect, useMemo, useState } from "react";
import { styles } from "./styles";
import { HomeSection } from "./HomeSection";
import { ServicesSection } from "./ServicesSection";
import { StylistsSection } from "./StylistsSection";
import { BookingSection } from "./BookingSection";
import { LandingSection } from "./LandingSection";
import { STUDIOS } from "./constants";
import { translations } from "./translations";
import runeLogo from "./assets/Images/logo.png";

const initialBooking = {
  service: null,
  stylist: null,
  store: null,
  date: null,
  time: null,
  name: "",
  email: "",
  phone: "",
};

export default function Studio101() {
  const [page, setPage] = useState("landing");
  const [section, setSection] = useState("home");
  const [bookingStep, setBookingStep] = useState(1);
  const [booking, setBooking] = useState(initialBooking);
  const [confirmed, setConfirmed] = useState(false);
  const [calMonth, setCalMonth] = useState(new Date().getMonth());
  const [calYear, setCalYear] = useState(new Date().getFullYear());
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentStudio = useMemo(
    () => STUDIOS.find((studio) => studio.id === page) ?? null,
    [page]
  );

  const navItems = ["landing", "home", "services", "stylists", "book"];

  const resetBooking = (studio = currentStudio) => {
    setBooking({
      ...initialBooking,
      store: studio,
    });
    setBookingStep(1);
    setConfirmed(false);
    setCalMonth(new Date().getMonth());
    setCalYear(new Date().getFullYear());
  };

  const openLanding = () => {
    setPage("landing");
    setSection("home");
    setMenuOpen(false);
    resetBooking(null);
  };

  const openStudio = (studioId, nextSection = "home") => {
    const studio = STUDIOS.find((item) => item.id === studioId) ?? null;
    setPage(studioId);
    setSection(nextSection);
    setMenuOpen(false);

    if (nextSection === "book") {
      resetBooking(studio);
    } else if (studio) {
      setBooking((current) => ({ ...current, store: studio }));
    }
  };

  const goToSection = (nextSection) => {
    if (nextSection === "landing") {
      openLanding();
      return;
    }

    if (!currentStudio) {
      const defaultStudio = STUDIOS[0];
      openStudio(defaultStudio.id, nextSection === "book" ? "book" : "home");
      return;
    }

    setSection(nextSection);
    setMenuOpen(false);

    if (nextSection === "book") {
      resetBooking(currentStudio);
    }
  };

  return (
    <div style={styles.root}>
      <div style={styles.grain} />

      <nav
        className="site-nav"
        style={{ background: scrollY > 60 ? "rgba(10,10,10,0.96)" : "transparent" }}
      >
        <div className="site-nav__inner">
          <button className="site-logo" onClick={openLanding}>
            <span className="site-logo__wordmark">STUDIO</span>
            <img className="site-logo__image" src={runeLogo} alt="Studio rune logo" />
            <span className="site-logo__wordmark">GROUP</span>
          </button>
          <div className="site-nav__links">
            {navItems.map((item) => {
              if (item !== "landing" && !currentStudio) return null;

              return (
                <button
                  key={item}
                  className={`site-nav__link${(item === "landing" ? page === "landing" : section === item) ? " is-active" : ""}`}
                  onClick={() => goToSection(item)}
                >
                  {translations[lang].nav[item]}
                </button>
              );
            })}
          </div>
          <button
            aria-label={translations[lang].nav.toggleLabel}
            className="lang-toggle"
            onClick={() => setLang((current) => (current === "en" ? "is" : "en"))}
          >
            <span className={lang === "en" ? "is-active" : ""}>EN</span>
            <span>/</span>
            <span className={lang === "is" ? "is-active" : ""}>IS</span>
          </button>
          <button
            aria-label="Toggle menu"
            className="site-nav__hamburger"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={`site-nav__bar${menuOpen ? " is-open-top" : ""}`} />
            <span className={`site-nav__bar${menuOpen ? " is-open-middle" : ""}`} />
            <span className={`site-nav__bar${menuOpen ? " is-open-bottom" : ""}`} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-menu">
          {navItems.map((item) => {
            if (item !== "landing" && !currentStudio) return null;

            return (
              <button key={item} className="mobile-menu__link" onClick={() => goToSection(item)}>
                {item === "book" ? translations[lang].nav.bookMobile : translations[lang].nav[item]}
              </button>
            );
          })}
        </div>
      )}

      {page === "landing" && <LandingSection lang={lang} openStudio={openStudio} />}

      {currentStudio && section === "home" && (
        <HomeSection
          currentStudio={currentStudio}
          lang={lang}
          setSection={setSection}
          scrollY={scrollY}
          resetBooking={() => resetBooking(currentStudio)}
        />
      )}

      {currentStudio && section === "services" && (
        <ServicesSection
          currentStudio={currentStudio}
          lang={lang}
          setSection={setSection}
          setBooking={setBooking}
          setBookingStep={setBookingStep}
        />
      )}

      {currentStudio && section === "stylists" && (
        <StylistsSection
          currentStudio={currentStudio}
          lang={lang}
          setSection={setSection}
          booking={booking}
          setBooking={setBooking}
          setBookingStep={setBookingStep}
        />
      )}

      {currentStudio && section === "book" && (
        <BookingSection
          currentStudio={currentStudio}
          lang={lang}
          bookingStep={bookingStep}
          setBookingStep={setBookingStep}
          booking={booking}
          setBooking={setBooking}
          confirmed={confirmed}
          setConfirmed={setConfirmed}
          calMonth={calMonth}
          setCalMonth={setCalMonth}
          calYear={calYear}
          setCalYear={setCalYear}
          setSection={setSection}
          resetBooking={() => resetBooking(currentStudio)}
        />
      )}
    </div>
  );
}
