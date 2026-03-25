import { styles } from "./styles";
import { SERVICES } from "./constants";
import { categories, getServiceName, translations } from "./translations";

export function ServicesSection({ currentStudio, lang, setSection, setBooking, setBookingStep }) {
  const t = translations[lang];

  return (
    <div style={styles.page}>
      <div style={styles.innerPage}>
        <div style={styles.pageHeader}>
          <p style={styles.sectionLabel}>{t.services.headerLabel}</p>
          <h1 style={styles.pageTitle}>{t.services.title}</h1>
        </div>
        {categories.map((cat) => (
          <div key={cat} style={styles.serviceCategory}>
            <h2 style={styles.catTitle}>{t.services.categories[cat]}</h2>
            <div style={styles.serviceList}>
              {SERVICES.filter((s) => s.category === cat).map((s) => (
                <div key={s.id} style={styles.serviceRow}>
                  <div>
                    <p style={styles.serviceName}>{getServiceName(lang, s.id)}</p>
                    <p style={styles.serviceDur}>{s.duration}</p>
                  </div>
                  <div style={styles.serviceRight}>
                    <p style={styles.servicePrice}>{s.price}</p>
                    <button
                      className="btn btn-small"
                      onClick={() => {
                        setBooking((b) => ({ ...b, service: s, store: currentStudio }));
                        setSection("book");
                        setBookingStep(2);
                      }}
                    >
                      {t.services.book}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
