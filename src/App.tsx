import { useState, type ReactNode } from "react";
import {
  allergies,
  appointments,
  diagnoses,
  medications,
  profile,
  visits,
} from "./data/sampleData";

type IconName =
  | "grid"
  | "clipboard"
  | "calendar"
  | "pill"
  | "user"
  | "search"
  | "bell"
  | "chevron"
  | "arrow"
  | "plus"
  | "clock"
  | "location"
  | "video"
  | "heart"
  | "shield"
  | "dots";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  const paths: Record<IconName, ReactNode> = {
    grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
    clipboard: <><rect x="5" y="5" width="14" height="16" rx="2" /><path d="M9 5V3h6v2M8.5 10h7M8.5 14h7M8.5 18h4" /></>,
    calendar: <><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M7.5 3v4M16.5 3v4M3.5 9.5h17M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01" /></>,
    pill: <><path d="m4.7 14.7 7.8-7.8a5 5 0 0 1 7.1 7.1l-7.8 7.8a5 5 0 0 1-7.1-7.1Z" transform="translate(0 -2)" /><path d="m9 10 7 7" /></>,
    user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    video: <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3" /></>,
    heart: <path d="M20.8 8.7c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z" />,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    dots: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

const navigation: { label: string; icon: IconName }[] = [
  { label: "Overview", icon: "grid" },
  { label: "Health records", icon: "clipboard" },
  { label: "Appointments", icon: "calendar" },
  { label: "Medications", icon: "pill" },
  { label: "My profile", icon: "user" },
];

function App() {
  const [activeNav, setActiveNav] = useState("Overview");
  const [notice, setNotice] = useState("");

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3000);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Health Record home" onClick={(event) => event.preventDefault()}>
          <span className="brand-mark"><Icon name="heart" size={19} /></span>
          <span className="brand-name">health<span>record</span></span>
        </a>
        <div className="workspace-label">YOUR SPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${activeNav === item.label ? "active" : ""}`}
              onClick={() => {
                setActiveNav(item.label);
                if (item.label !== "Overview") showNotice(`${item.label} is part of this sample dashboard.`);
              }}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.label === "Appointments" && <span className="nav-count">2</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="privacy-card">
            <span className="privacy-icon"><Icon name="shield" size={17} /></span>
            <div><strong>Your privacy matters</strong><p>This demo uses sample information only.</p></div>
          </div>
          <button className="profile-mini" onClick={() => showNotice("Profile details are sample information.")}>
            <span className="avatar avatar-small">AM</span>
            <span className="mini-copy"><strong>{profile.name}</strong><small>Personal account</small></span>
            <Icon name="dots" size={18} />
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>My health</span><Icon name="chevron" size={14} /><strong>{activeNav}</strong></div>
          <div className="top-actions">
            <button className="icon-button search-button" aria-label="Search records" onClick={() => showNotice("Search is not enabled in this demo.")}><Icon name="search" /></button>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => showNotice("You're all caught up.")}><Icon name="bell" /><span className="notification-dot" /></button>
            <span className="top-divider" />
            <button className="top-profile" onClick={() => showNotice("Profile details are sample information.")}><span className="avatar avatar-small">AM</span><span>{profile.name}</span><span className="down-caret">⌄</span></button>
          </div>
        </header>

        <div className="page-content">
          <div className="sample-banner"><span className="sample-dot" /><strong>DEMO · SAMPLE DATA</strong><span>All information on this page is fictional and for demonstration only.</span></div>

          <section className="welcome-row">
            <div>
              <div className="eyebrow">FRIDAY, NOVEMBER 14, 2025</div>
              <h1>Good morning, {profile.name.split(" ")[0]} <span className="wave">✦</span></h1>
              <p className="welcome-subtitle">Here’s your personal health overview.</p>
            </div>
            <button className="button button-primary" onClick={() => showNotice("Adding records is disabled in this sample demo.")}>
              <Icon name="plus" size={17} /> Add a record
            </button>
          </section>

          <section className="profile-card" aria-label="Personal profile summary">
            <div className="profile-identity">
              <span className="avatar avatar-large">AM</span>
              <div><span className="eyebrow">PERSONAL HEALTH PROFILE</span><h2>{profile.name}</h2><p>Member since {profile.memberSince}</p></div>
            </div>
            <div className="profile-facts">
              <div className="profile-fact"><span>Date of birth</span><strong>{profile.dateOfBirth}</strong></div>
              <div className="profile-fact"><span>Blood type</span><strong>{profile.bloodType}</strong></div>
              <div className="profile-fact"><span>Primary care</span><strong>{profile.primaryCare}</strong></div>
            </div>
            <button className="text-button profile-edit" onClick={() => showNotice("Editing is disabled in this sample demo.")}>View profile <Icon name="arrow" size={15} /></button>
          </section>

          <section className="section-block">
            <div className="section-heading">
              <div><h2>Your health at a glance</h2><p>A quick summary of your health records</p></div>
              <button className="text-button" onClick={() => showNotice("Your records are sample information.")}>View all records <Icon name="arrow" size={15} /></button>
            </div>
            <div className="summary-grid">
              <SummaryCard icon="clipboard" tone="blue" label="Visits" value={String(visits.length).padStart(2, "0")} detail="Last visit · Oct 08, 2025" />
              <SummaryCard icon="heart" tone="rose" label="Diagnoses" value={String(diagnoses.length).padStart(2, "0")} detail={`${diagnoses.filter((condition) => condition.status !== "Resolved").length} current conditions`} />
              <SummaryCard icon="pill" tone="green" label="Medications" value={String(medications.length).padStart(2, "0")} detail="1 taken as needed" />
              <SummaryCard icon="shield" tone="amber" label="Allergies" value={String(allergies.length).padStart(2, "0")} detail="No severe allergies" />
            </div>
          </section>

          <div className="content-grid">
            <div className="left-column">
              <section className="panel">
                <div className="panel-heading"><div><h2>Upcoming appointments</h2><p>Your next scheduled care</p></div><button className="icon-button subtle" aria-label="More appointment options" onClick={() => showNotice("Appointment options are unavailable in this demo.")}><Icon name="dots" /></button></div>
                <div className="appointment-list">
                  {appointments.map((appointment) => (
                    <article className="appointment" key={appointment.id}>
                      <div className="date-tile"><span>{appointment.month}</span><strong>{appointment.day}</strong></div>
                      <div className="appointment-info"><div className="appointment-title-row"><h3>{appointment.title}</h3><span className={`visit-type ${appointment.kind}`}>{appointment.kind === "video" ? <Icon name="video" size={13} /> : <Icon name="location" size={13} />}{appointment.kind === "video" ? "Video" : "In person"}</span></div>
                        <p>{appointment.clinician}</p><div className="appointment-meta"><span><Icon name="clock" size={14} />{appointment.weekday}, {appointment.time}</span><span><Icon name={appointment.kind === "video" ? "video" : "location"} size={14} />{appointment.location}</span></div></div>
                      <button className="icon-button appointment-more" aria-label={`More details for ${appointment.title}`} onClick={() => showNotice(`${appointment.title} is sample appointment information.`)}><Icon name="chevron" size={17} /></button>
                    </article>
                  ))}
                </div>
                <button className="panel-footer" onClick={() => showNotice("All appointments shown are sample information.")}>View all appointments <Icon name="arrow" size={15} /></button>
              </section>

              <section className="panel visits-panel">
                <div className="panel-heading"><div><h2>Recent visits</h2><p>Your care history</p></div><button className="text-button" onClick={() => showNotice("All visits shown are sample information.")}>See all <Icon name="arrow" size={15} /></button></div>
                <div className="visit-list">
                  {visits.slice(0, 2).map((visit) => <article className="visit-row" key={visit.id}>
                    <span className="visit-icon"><Icon name="clipboard" size={17} /></span>
                    <div className="visit-details"><h3>{visit.title}</h3><p>{visit.clinician} <span>·</span> {visit.detail}</p></div>
                    <div className="visit-date"><span>{visit.date}</span><small>{visit.tag}</small></div>
                    <button className="icon-button subtle" aria-label={`Details for ${visit.title}`} onClick={() => showNotice(`${visit.title} is sample visit information.`)}><Icon name="chevron" size={16} /></button>
                  </article>)}
                </div>
              </section>
            </div>

            <div className="right-column">
              <section className="panel compact-panel">
                <div className="panel-heading"><div><h2>Medications</h2><p>Currently listed</p></div><span className="count-pill">{medications.length}</span></div>
                <div className="compact-list">
                  {medications.map((medication) => <article className="compact-item" key={medication.name}>
                    <span className="compact-icon medicine"><Icon name="pill" size={17} /></span>
                    <div><h3>{medication.name}</h3><p>{medication.dosage}</p><small>{medication.note}</small></div>
                  </article>)}
                </div>
                <button className="panel-footer" onClick={() => showNotice("Medication list contains sample information.")}>View medications <Icon name="arrow" size={15} /></button>
              </section>

              <section className="panel compact-panel">
                <div className="panel-heading"><div><h2>Diagnoses</h2><p>Health conditions on record</p></div><span className="count-pill">{diagnoses.length}</span></div>
                <div className="compact-list">
                  {diagnoses.map((condition) => <article className="diagnosis-item" key={condition.name}>
                    <div className="allergy-top"><h3>{condition.name}</h3><span className={`diagnosis-status ${condition.status.toLowerCase()}`}>{condition.status}</span></div>
                    <p>{condition.since}</p>
                  </article>)}
                </div>
                <button className="panel-footer" onClick={() => showNotice("Diagnosis list contains sample information.")}>View diagnoses <Icon name="arrow" size={15} /></button>
              </section>

              <section className="panel compact-panel allergy-panel">
                <div className="panel-heading"><div><h2>Allergies</h2><p>Known sensitivities</p></div><span className="count-pill allergy-count">{allergies.length}</span></div>
                <div className="compact-list">
                  {allergies.map((allergy) => <article className="allergy-item" key={allergy.name}>
                    <div className="allergy-top"><h3>{allergy.name}</h3><span className="severity">{allergy.severity}</span></div><p>{allergy.reaction}</p>
                  </article>)}
                </div>
                <button className="panel-footer" onClick={() => showNotice("Allergy list contains sample information.")}>View allergies <Icon name="arrow" size={15} /></button>
              </section>

              <div className="care-note"><span className="care-note-icon"><Icon name="heart" size={17} /></span><div><strong>A note about your records</strong><p>This demo is not a medical record system. For care decisions, speak with a qualified health professional.</p></div></div>
            </div>
          </div>

          <footer className="page-footer"><span>Personal health dashboard <span className="footer-separator">·</span> Sample data only</span><span>Designed for your wellbeing <span className="footer-heart">♥</span></span></footer>
        </div>
      </main>
      {notice && <div className="toast" role="status">{notice}</div>}
    </div>
  );
}

function SummaryCard({ icon, tone, label, value, detail }: { icon: IconName; tone: string; label: string; value: string; detail: string }) {
  return <article className="summary-card"><span className={`summary-icon ${tone}`}><Icon name={icon} size={18} /></span><span className="summary-label">{label}</span><strong className="summary-value">{value}</strong><span className="summary-detail">{detail}</span></article>;
}

export default App;
