import { styles } from "./styles";
import { SERVICES, STYLISTS, TIMES } from "./constants";
import { getDaysInMonth, getFirstDayOfMonth } from "./utils";
import { getServiceName, getStylistRole, getStylistSpecialty, translations } from "./translations";

export function BookingSection({
  currentStudio,
  lang,
  bookingStep, setBookingStep, booking, setBooking, confirmed, setConfirmed,
  calMonth, setCalMonth, calYear, setCalYear, setSection, resetBooking
}) {
  const t = translations[lang];
  const studioStylists = STYLISTS.filter((stylist) => stylist.studios.includes(currentStudio.id));
  const daysInMonth = getDaysInMonth(calYear, calMonth);
  const firstDay = getFirstDayOfMonth(calYear, calMonth);
  const calDays = [];

  for (let i = 0; i < firstDay; i++) calDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calDays.push(d);

  const isPast = (day) => {
    if (!day) return true;
    const d = new Date(calYear, calMonth, day);
    d.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d < today;
  };

  const selectedDateStr = booking.date
    ? `${booking.date.day} ${t.months[booking.date.month]} ${booking.date.year}`
    : null;

  const confirmBooking = () => {
    if (!booking.name || !booking.email) return;
    setConfirmed(true);
    setBookingStep(5);
  };

  return (
    <div style={styles.page}>
      <div style={styles.innerPage}>
        <div style={styles.pageHeader}>
          <p style={styles.sectionLabel}>{t.booking.headerLabel}</p>
          <h1 style={styles.pageTitle}>{t.booking.title}</h1>
        </div>

        {!confirmed && (
          <div style={styles.steps}>
            {t.booking.steps.map((label, i) => (
              <div key={label} style={styles.stepItem}>
                <div style={{ ...styles.stepDot, ...(bookingStep > i + 1 ? styles.stepDone : bookingStep === i + 1 ? styles.stepActive : {}) }}>
                  {bookingStep > i + 1 ? "✓" : i + 1}
                </div>
                <span style={{ ...styles.stepLabel, opacity: bookingStep >= i + 1 ? 1 : 0.4 }}>{label}</span>
                {i < t.booking.steps.length - 1 && <div style={styles.stepLine} />}
              </div>
            ))}
          </div>
        )}

        {bookingStep === 1 && (
          <div style={styles.bookStep}>
            <h2 style={styles.stepTitle}>{t.booking.chooseService}</h2>
            <div style={styles.bookGrid}>
              {SERVICES.map((s) => (
                <div
                  key={s.id}
                  style={{ ...styles.bookCard, ...(booking.service?.id === s.id ? styles.bookCardSelected : {}) }}
                  onClick={() => setBooking((b) => ({ ...b, service: s, store: currentStudio }))}
                >
                  <p style={styles.bookCardCat}>{t.services.categories[s.category]}</p>
                  <p style={styles.bookCardName}>{getServiceName(lang, s.id)}</p>
                  <p style={styles.bookCardMeta}>{s.duration} · {s.price}</p>
                </div>
              ))}
            </div>
            <button className="btn btn-primary" style={{ marginTop: 32 }} disabled={!booking.service} onClick={() => setBookingStep(2)}>
              {t.booking.buttons.continue}
            </button>
          </div>
        )}

        {bookingStep === 2 && (
          <div style={styles.bookStep}>
            <h2 style={styles.stepTitle}>{t.booking.pickStylist}</h2>
            <div style={styles.bookGrid}>
              {studioStylists.map((s) => (
                <div
                  key={s.id}
                  style={{ ...styles.bookCard, ...(booking.stylist?.id === s.id ? styles.bookCardSelected : {}) }}
                  onClick={() => setBooking((b) => ({ ...b, stylist: s, store: currentStudio }))}
                >
                  <div style={styles.bookAvatar}>{s.avatar}</div>
                  <p style={styles.bookCardName}>{s.name}</p>
                  <p style={styles.bookCardMeta}>{getStylistRole(lang, s.id)}</p>
                  <p style={styles.bookCardSpec}>{getStylistSpecialty(lang, s.id)}</p>
                </div>
              ))}
            </div>
            <div style={styles.stepNav}>
              <button className="btn btn-ghost" onClick={() => setBookingStep(1)}>{t.booking.buttons.back}</button>
              <button className="btn btn-primary" disabled={!booking.stylist} onClick={() => setBookingStep(3)}>
                {t.booking.buttons.continue}
              </button>
            </div>
          </div>
        )}

        {bookingStep === 3 && (
          <div style={styles.bookStep}>
            <h2 style={styles.stepTitle}>{t.booking.selectDateTime}</h2>
            <div style={styles.calWrap}>
              <div style={styles.calHeader}>
                <button
                  style={styles.calNav}
                  onClick={() => {
                    if (calMonth === 0) {
                      setCalMonth(11);
                      setCalYear((y) => y - 1);
                    } else {
                      setCalMonth((m) => m - 1);
                    }
                  }}
                >
                  ‹
                </button>
                <span style={styles.calTitle}>{t.months[calMonth]} {calYear}</span>
                <button
                  style={styles.calNav}
                  onClick={() => {
                    if (calMonth === 11) {
                      setCalMonth(0);
                      setCalYear((y) => y + 1);
                    } else {
                      setCalMonth((m) => m + 1);
                    }
                  }}
                >
                  ›
                </button>
              </div>
              <div style={styles.calGrid}>
                {t.booking.weekdays.map((d) => (
                  <div key={d} style={styles.calDayLabel}>{d}</div>
                ))}
                {calDays.map((day, i) => {
                  const past = isPast(day);
                  const selected = booking.date?.day === day && booking.date?.month === calMonth && booking.date?.year === calYear;

                  return (
                    <div
                      key={i}
                      style={{
                        ...styles.calDay,
                        ...(day ? {} : { visibility: "hidden" }),
                        ...(past ? styles.calDayPast : styles.calDayActive),
                        ...(selected ? styles.calDaySelected : {}),
                      }}
                      onClick={() => !past && day && setBooking((b) => ({ ...b, date: { day, month: calMonth, year: calYear }, time: null }))}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </div>

            {booking.date && (
              <div style={styles.timesWrap}>
                <p style={styles.timesLabel}>{t.booking.availableTimesFor} {selectedDateStr}</p>
                <div style={styles.timesGrid}>
                  {TIMES.map((time) => (
                    <button
                      key={time}
                      style={{ ...styles.timeSlot, ...(booking.time === time ? styles.timeSlotSelected : {}) }}
                      onClick={() => setBooking((b) => ({ ...b, time }))}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div style={styles.stepNav}>
              <button className="btn btn-ghost" onClick={() => setBookingStep(2)}>{t.booking.buttons.back}</button>
              <button className="btn btn-primary" disabled={!booking.date || !booking.time} onClick={() => setBookingStep(4)}>
                {t.booking.buttons.continue}
              </button>
            </div>
          </div>
        )}

        {bookingStep === 4 && (
          <div style={styles.bookStep}>
            <h2 style={styles.stepTitle}>{t.booking.yourDetails}</h2>
            <div style={styles.summaryBox}>
              <p style={styles.summaryLabel}>{t.booking.summary}</p>
              <div style={styles.summaryRow}><span>{t.booking.labels.service}</span><span>{booking.service ? getServiceName(lang, booking.service.id) : ""}</span></div>
              <div style={styles.summaryRow}><span>{t.booking.labels.stylist}</span><span>{booking.stylist?.name}</span></div>
              <div style={styles.summaryRow}><span>{t.booking.labels.studio}</span><span>{currentStudio.name[lang]}</span></div>
              <div style={styles.summaryRow}><span>{t.booking.labels.date}</span><span>{selectedDateStr}</span></div>
              <div style={styles.summaryRow}><span>{t.booking.labels.time}</span><span>{booking.time}</span></div>
              <div style={styles.summaryRow}><span>{t.booking.labels.price}</span><span style={{ color: "var(--color-accent)" }}>{booking.service?.price}</span></div>
            </div>
            <div style={styles.formFields}>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>{t.booking.labels.fullName}</label>
                <input style={styles.fieldInput} placeholder={t.booking.placeholders.name} value={booking.name} onChange={(e) => setBooking((b) => ({ ...b, name: e.target.value }))} />
              </div>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>{t.booking.labels.email}</label>
                <input style={styles.fieldInput} type="email" placeholder={t.booking.placeholders.email} value={booking.email} onChange={(e) => setBooking((b) => ({ ...b, email: e.target.value }))} />
              </div>
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>{t.booking.labels.phone}</label>
                <input style={styles.fieldInput} placeholder={t.booking.placeholders.phone} value={booking.phone} onChange={(e) => setBooking((b) => ({ ...b, phone: e.target.value }))} />
              </div>
            </div>
            <div style={styles.stepNav}>
              <button className="btn btn-ghost" onClick={() => setBookingStep(3)}>{t.booking.buttons.back}</button>
              <button className="btn btn-primary" disabled={!booking.name || !booking.email} onClick={confirmBooking}>
                {t.booking.buttons.confirm}
              </button>
            </div>
          </div>
        )}

        {bookingStep === 5 && confirmed && (
          <div style={styles.confirmedWrap}>
            <div style={styles.confirmedIcon}>✓</div>
            <h2 style={styles.confirmedTitle}>{t.booking.confirmedTitle}</h2>
            <p style={styles.confirmedSub}>{t.booking.confirmedSubtitle(booking.name.split(" ")[0])}</p>
            <div style={styles.confirmedCard}>
              <div style={styles.summaryRow}><span>{t.booking.labels.service}</span><span>{booking.service ? getServiceName(lang, booking.service.id) : ""}</span></div>
              <div style={styles.summaryRow}><span>{t.booking.labels.stylist}</span><span>{booking.stylist?.name}</span></div>
              <div style={styles.summaryRow}><span>{t.booking.labels.studio}</span><span>{currentStudio.name[lang]}</span></div>
              <div style={styles.summaryRow}><span>{t.booking.labels.date}</span><span>{t.booking.confirmedDateAt(selectedDateStr, booking.time)}</span></div>
              <div style={styles.summaryRow}><span>{t.booking.labels.confirmationTo}</span><span>{booking.email}</span></div>
            </div>
            <p style={styles.confirmedAddr}>{currentStudio.address[lang]} · +354 555 0101</p>
            <button className="btn btn-primary" onClick={() => { setSection("home"); resetBooking(); }}>
              {t.booking.buttons.backHome}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
