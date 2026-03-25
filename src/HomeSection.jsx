import { styles } from "./styles";
import { STYLISTS } from "./constants";
import { getStylistRole, getStylistSpecialty, translations } from "./translations";

export function HomeSection({ currentStudio, lang, setSection, scrollY, resetBooking }) {
  const t = translations[lang];
  const marqueeItems = t.home.marquee;
  const studioStylists = STYLISTS.filter((stylist) => stylist.studios.includes(currentStudio.id));

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div style={{ ...styles.heroBg, transform: `translateY(${scrollY * 0.3}px)` }} />
        <div style={styles.heroContent}>
          <p style={styles.heroEyebrow}>- {currentStudio.eyebrow[lang]}</p>
          <h1 style={styles.heroTitle}>
            <span style={styles.heroTitleLine}>STUDIO</span>
            <span style={styles.heroTitleNum}>{currentStudio.number}</span>
          </h1>
          <p style={styles.heroSub}>{currentStudio.subtitle[lang]}</p>
          <div style={styles.heroCtas}>
            <button className="btn btn-primary" onClick={() => { setSection("book"); resetBooking(); }}>
              {t.home.bookAppointment}
            </button>
            <button className="btn btn-ghost" onClick={() => setSection("services")}>
              {t.home.ourServices}
            </button>
          </div>
        </div>
        <div style={styles.heroScroll}>
          <span style={styles.heroScrollLine} />
          <span style={styles.heroScrollText}>{t.home.scroll}</span>
        </div>
      </section>

      <div style={styles.marqueeWrap}>
        <div style={styles.marqueeRail}>
          {[0, 1].map((trackIndex) => (
            <div key={trackIndex} style={styles.marqueeTrack} aria-hidden={trackIndex === 1}>
              {Array(6).fill(marqueeItems).flat().map((w, i) => (
                <span key={`${trackIndex}-${w}-${i}`} style={styles.marqueeItem}>
                  {w} <span style={styles.marqueeDot}>◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section style={styles.about}>
        <div style={styles.aboutLeft}>
          <p style={styles.aboutLabel}>{t.home.aboutLabel}</p>
          <h2 style={styles.aboutTitle}>{t.home.aboutTitleTop}<br />{t.home.aboutTitleBottom}</h2>
        </div>
        <div style={styles.aboutRight}>
          <p style={styles.aboutText}>{currentStudio.intro[lang]}</p>
          <p style={styles.aboutText}>{t.home.aboutBody2}</p>
        </div>
      </section>

      <section style={styles.previewSection}>
        <p style={styles.sectionLabel}>{t.home.whatWeDo}</p>
        <h2 style={styles.sectionTitle}>{t.home.servicesTitle}</h2>
        <div style={styles.previewGrid}>
          {[1, 3, 6, 8].map((serviceId, i) => (
            <div key={serviceId} style={{ ...styles.previewCard, animationDelay: `${i * 0.1}s` }} onClick={() => setSection("services")}>
              <span style={styles.previewNum}>0{i + 1}</span>
              <h3 style={styles.previewName}>{t.serviceNames[serviceId]}</h3>
              <span style={styles.previewArrow}>→</span>
            </div>
          ))}
        </div>
      </section>

      <section style={styles.previewSection}>
        <p style={styles.sectionLabel}>{t.home.teamLabel}</p>
        <h2 style={styles.sectionTitle}>{t.home.teamTitle}</h2>
        <div style={styles.stylistsRow}>
          {studioStylists.map((s, i) => (
            <div key={s.id} style={{ ...styles.stylistCard, animationDelay: `${i * 0.12}s` }}>
              <div style={styles.stylistAvatar}>{s.avatar}</div>
              <p style={styles.stylistName}>{s.name}</p>
              <p style={styles.stylistRole}>{getStylistRole(lang, s.id)}</p>
              <p style={styles.stylistSpec}>{getStylistSpecialty(lang, s.id)}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={styles.ctaBanner}>
        <h2 style={styles.ctaTitle}>{t.home.ctaTitle}</h2>
        <button className="btn btn-primary" onClick={() => { setSection("book"); resetBooking(); }}>
          {t.home.ctaButton}
        </button>
      </section>

      <footer style={styles.footer}>
        <div style={styles.footerLogo}>STUDIO <span className="site-logo__accent">{currentStudio.number}</span></div>
        <div style={styles.footerLinks}>
          <span>{currentStudio.address[lang]}</span>
          <span>studio{currentStudio.number}@hi.is</span>
          <span>+354 555 0101</span>
        </div>
        <p style={styles.footerCopy}>{t.home.footerCopy}</p>
      </footer>
    </div>
  );
}
