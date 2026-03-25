import { styles } from "./styles";
import { STUDIOS } from "./constants";
import { translations } from "./translations";

export function LandingSection({ lang, openStudio }) {
  const t = translations[lang];

  return (
    <div style={styles.page}>
      <section style={styles.hero}>
        <div style={styles.heroBg} />
        <div style={styles.heroContent}>
          <p style={styles.heroEyebrow}>- {t.landing.eyebrow}</p>
          <h1 style={styles.heroTitle}>
            <span style={styles.heroTitleLine}>{t.landing.titleLineOne}</span>
            <span style={styles.heroTitleNum}>{t.landing.titleLineTwo}</span>
          </h1>
          <p style={styles.heroSub}>{t.landing.subtitle}</p>
        </div>
      </section>

      <section style={styles.previewSection}>
        <p style={styles.sectionLabel}>{t.landing.studiosLabel}</p>
        <h2 style={styles.sectionTitle}>{t.landing.studiosTitle}</h2>
        <div style={styles.previewGrid}>
          {STUDIOS.map((studio, i) => (
            <div
              key={studio.id}
              style={{ ...styles.previewCard, animationDelay: `${i * 0.1}s` }}
              onClick={() => openStudio(studio.id)}
            >
              <span style={styles.previewNum}>{studio.number}</span>
              <h3 style={styles.previewName}>{studio.name[lang]}</h3>
              <p style={styles.bookCardSpec}>{studio.area[lang]}</p>
              <span style={styles.previewArrow}>→</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
