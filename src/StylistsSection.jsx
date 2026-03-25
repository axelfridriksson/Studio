import { styles } from "./styles";
import { STYLISTS } from "./constants";
import { getStylistRole, getStylistSpecialty, translations } from "./translations";

export function StylistsSection({ currentStudio, lang, setSection, booking, setBooking, setBookingStep }) {
  const t = translations[lang];
  const studioStylists = STYLISTS.filter((stylist) => stylist.studios.includes(currentStudio.id));

  return (
    <div style={styles.page}>
      <div style={styles.innerPage}>
        <div style={styles.pageHeader}>
          <p style={styles.sectionLabel}>{t.stylists.headerLabel}</p>
          <h1 style={styles.pageTitle}>{t.stylists.title}</h1>
        </div>
        <div style={styles.stylistsGrid}>
          {studioStylists.map((s) => (
            <div key={s.id} style={styles.stylistBigCard}>
              <div style={styles.stylistBigAvatar}>{s.avatar}</div>
              <div style={styles.stylistBigInfo}>
                <h2 style={styles.stylistBigName}>{s.name}</h2>
                <p style={styles.stylistBigRole}>{getStylistRole(lang, s.id)}</p>
                <p style={styles.stylistBigSpec}>{t.stylists.specializesIn} {getStylistSpecialty(lang, s.id)}</p>
                <button
                  className="btn btn-small"
                  onClick={() => {
                    setBooking((b) => ({ ...b, stylist: s, store: currentStudio }));
                    setSection("book");
                    setBookingStep(booking.service ? 3 : 1);
                  }}
                >
                  {t.stylists.bookWith} {s.name.split(" ")[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
