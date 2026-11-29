import { useEffect, useMemo, useState, type ReactNode } from "react";

type Page =
  | "home"
  | "register"
  | "institution-register"
  | "citizen"
  | "parent"
  | "hospital"
  | "record"
  | "laboratory"
  | "admin"
  | "audit"
  | "subscription";

type IconName =
  | "grid"
  | "users"
  | "record"
  | "shield"
  | "exchange"
  | "building"
  | "lab"
  | "settings"
  | "search"
  | "bell"
  | "chevron"
  | "arrow"
  | "check"
  | "plus"
  | "lock"
  | "clock"
  | "heart"
  | "fingerprint"
  | "alert"
  | "location"
  | "download"
  | "eye"
  | "calendar"
  | "card"
  | "activity"
  | "menu"
  | "x"
  | "logout"
  | "link"
  | "plane";

const iconPaths: Record<IconName, ReactNode> = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  record: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M9 13h6M9 17h6M9 9h1" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  exchange: (
    <>
      <path d="M7 7h11l-3-3M17 17H6l3 3" />
      <path d="M18 7l-3 3M6 17l3-3" />
    </>
  ),
  building: (
    <>
      <path d="M3 21h18M6 21V7l6-4 6 4v14M9 10h1M14 10h1M9 14h1M14 14h1M10 21v-3h4v3" />
    </>
  ),
  lab: (
    <>
      <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
      <path d="M7.5 15h9" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1v.1h-4v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1-.4h-.1v-4H3A1.7 1.7 0 0 0 4.6 8.5a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1v-.1h4V3a1.7 1.7 0 0 0 1.1 1.6 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9c.4.2.75.53 1 .94.2.3.3.67.3 1v.1h.1v4h-.1a1.7 1.7 0 0 0-1.3 1Z" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  heart: (
    <>
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
      <path d="M3.7 12h4l1.5-3 2.8 6 1.8-3h6.5" />
    </>
  ),
  fingerprint: (
    <>
      <path d="M12 11a2 2 0 0 1 2 2c0 2-.4 4-1 6M8.1 21c.6-1.4 1-3.4.9-5.5M5 17c.3-1.2.2-2.6.1-4A7 7 0 0 1 19 12c0 2.7-.4 5.3-1.2 7.8M4.5 8.8A9 9 0 0 1 21 13M8 7.5a5 5 0 0 1 9 3.2" />
    </>
  ),
  alert: (
    <>
      <path d="M10.3 3.6 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  location: (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  card: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20M6 15h4" />
    </>
  ),
  activity: (
    <>
      <path d="M3 12h4l2-7 4 14 2-7h6" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  x: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),
  logout: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
    </>
  ),
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2" />
      <path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2" />
    </>
  ),
  plane: (
    <>
      <path d="M22 2 9.6 14.4" />
      <path d="m22 2-7.9 20-4.5-7.6L2 9.9 22 2Z" />
    </>
  ),
};

function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="logo">
      <div className="logo-mark">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
      <div>
        <strong className={light ? "text-white" : ""}>NDHRI</strong>
        <small className={light ? "text-white/60" : ""}>National Health Record</small>
      </div>
    </div>
  );
}

function HealthNatureMotion({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <div className={`health-nature-motion motion-${variant}`} aria-hidden="true">
      <div className="nature-orbit orbit-one"></div>
      <div className="nature-orbit orbit-two"></div>
      <div className="living-stem">
        <i className="leaf leaf-one"></i>
        <i className="leaf leaf-two"></i>
        <i className="leaf leaf-three"></i>
        <i className="leaf leaf-four"></i>
      </div>
      <div className="health-pulse">
        <span></span>
      </div>
      <div className="network-points">
        <i></i>
        <i></i>
        <i></i>
      </div>
    </div>
  );
}

const Button = ({
  children,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) => (
  <button
    type={type}
    className={`btn btn-${variant} ${className}`}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
  </button>
);

function Pill({
  children,
  tone = "green",
}: {
  children: ReactNode;
  tone?: "green" | "amber" | "red" | "blue" | "neutral";
}) {
  return <span className={`pill pill-${tone}`}>{children}</span>;
}

const photo =
  "https://images.unsplash.com/photo-1666886573301-b5d526cfd518?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1600";

function Landing({ go }: { go: (p: Page) => void }) {
  return (
    <div className="landing">
      <header className="public-nav">
        <Logo />
        <nav>
          <a href="#infrastructure">Infrastructure</a>
          <a href="#trust">Trust & security</a>
          <a href="#partners">For institutions</a>
          <a href="#about">About</a>
        </nav>
        <div className="nav-actions">
          <button className="text-btn" onClick={() => go("citizen")}>
            Sign in
          </button>
          <Button onClick={() => go("register")}>
            Create health ID <Icon name="arrow" />
          </Button>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span></span> Nigeria's connected health infrastructure
            </div>
            <h1>
              One citizen.
              <br />
              One medical history.
              <br />
              <em>Anywhere, anytime.</em>
            </h1>
            <p>
              NDHRI securely connects citizens, healthcare providers, laboratories and regulators to
              a trusted national health record—without replacing the systems they already use.
            </p>
            <div className="hero-actions">
              <Button onClick={() => go("register")}>
                Create your health ID <Icon name="arrow" />
              </Button>
              <Button variant="secondary" onClick={() => go("institution-register")}>
                Register an institution
              </Button>
            </div>
            <div className="trust-row">
              <div className="trust-faces">
                <span>AO</span>
                <span>IK</span>
                <span>FM</span>
              </div>
              <div>
                <strong>Built for every Nigerian</strong>
                <small>Designed for 200M+ connected health journeys</small>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <HealthNatureMotion />
            <div className="hero-image">
              <img src={photo} alt="Healthcare professional using a digital tablet" />
              <div className="image-overlay"></div>
              <div className="hero-vitals" aria-hidden="true">
                <div className="vital-label">
                  <span></span>
                  <small>Life signal</small>
                  <strong>72 BPM</strong>
                </div>
                <svg viewBox="0 0 360 80" preserveAspectRatio="none">
                  <path
                    className="vital-base"
                    d="M0 44h72l14-18 18 42 18-56 20 32h55l14-15 15 30 18-15h116"
                  />
                  <path
                    className="vital-live"
                    d="M0 44h72l14-18 18 42 18-56 20 32h55l14-15 15 30 18-15h116"
                  />
                </svg>
              </div>
            </div>
            <div className="floating-card identity-card">
              <div className="card-icon">
                <Icon name="shield" />
              </div>
              <div>
                <small>National Health ID</small>
                <strong>Verified identity</strong>
              </div>
              <Pill>Active</Pill>
            </div>
            <div className="floating-card exchange-card">
              <div className="route-heading">
                <span className="live-indicator"></span>
                <small>Live record transit</small>
                <b>1.2 sec</b>
              </div>
              <div
                className="route-flight"
                aria-label="Live encrypted record route from Abuja to Kano"
              >
                <span className="route-city route-abuja">
                  <i></i>
                  Abuja
                </span>
                <svg viewBox="0 0 210 58" preserveAspectRatio="none" aria-hidden="true">
                  <path className="route-path" d="M18 43 C70 -4 139 -3 192 20" />
                  <path className="route-path-live" d="M18 43 C70 -4 139 -3 192 20" />
                </svg>
                <span className="route-plane">
                  <Icon name="plane" size={15} />
                </span>
                <span className="route-city route-kano">
                  <i></i>
                  Kano
                </span>
              </div>
              <p>Encrypted clinical package in motion</p>
            </div>
            <div className="hero-stat">
              <strong>99.98%</strong>
              <span>Network availability</span>
            </div>
          </div>
        </section>
        <section className="national-strip">
          <div>
            <strong>36 + FCT</strong>
            <span>National coverage</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>Emergency access</span>
          </div>
          <div>
            <strong>FHIR</strong>
            <span>Interoperability standard</span>
          </div>
          <div>
            <strong>NDPR</strong>
            <span>Privacy aligned</span>
          </div>
        </section>
        <section id="infrastructure" className="platform-section">
          <div className="section-heading">
            <div>
              <span className="kicker">A national trust layer</span>
              <h2>Healthcare continuity, by design.</h2>
            </div>
            <p>
              NDHRI is the secure connective tissue between citizens and the healthcare ecosystem—so
              critical information follows the patient, with consent.
            </p>
          </div>
          <div className="feature-grid">
            {[
              [
                "users",
                "Universal health identity",
                "A verified, portable identity that resolves patient records across connected institutions.",
              ],
              [
                "exchange",
                "Secure record exchange",
                "Standards-based access between hospitals, clinics and laboratories in real time.",
              ],
              [
                "shield",
                "Citizen-controlled consent",
                "People decide who can see their information, what they can see and for how long.",
              ],
              [
                "activity",
                "National health intelligence",
                "Privacy-preserving insights help authorities plan services and respond faster.",
              ],
            ].map(([i, t, d], n) => (
              <article className={`feature feature-${n}`} key={t}>
                <div className="feature-no">0{n + 1}</div>
                <div className="feature-icon">
                  <Icon name={i as IconName} />
                </div>
                <h3>{t}</h3>
                <p>{d}</p>
                <button onClick={() => go(n === 2 ? "citizen" : n === 3 ? "admin" : "hospital")}>
                  Explore capability <Icon name="arrow" size={15} />
                </button>
              </article>
            ))}
          </div>
        </section>
        <section id="trust" className="continuity">
          <div className="continuity-map">
            <div className="map-ring ring-one"></div>
            <div className="map-ring ring-two"></div>
            <div className="map-city abuja">
              <span></span>
              <strong>Abuja</strong>
              <small>Source record</small>
            </div>
            <div className="map-city kano">
              <span></span>
              <strong>Kano</strong>
              <small>New provider</small>
            </div>
            <svg viewBox="0 0 500 270">
              <path
                d="M130 188 C230 20 330 20 395 98"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="6 7"
              />
              <circle cx="260" cy="65" r="5" />
            </svg>
            <div className="map-status">
              <Icon name="check" />
              <div>
                <strong>Record continuity confirmed</strong>
                <small>Consent verified • 1.2 sec</small>
              </div>
            </div>
          </div>
          <div className="continuity-copy">
            <span className="kicker">Care without borders</span>
            <h2>Your history moves with you.</h2>
            <p>
              When Amina relocates from Abuja to Kano, her new clinician can securely request the
              history she has chosen to share. No repeated tests. No paper folders. No lost context.
            </p>
            <div className="mini-steps">
              <span>
                01 <b>Identity matched</b>
              </span>
              <span>
                02 <b>Consent granted</b>
              </span>
              <span>
                03 <b>Record available</b>
              </span>
            </div>
            <Button onClick={() => go("record")}>
              See Amina's journey <Icon name="arrow" />
            </Button>
          </div>
        </section>
        <section id="partners" className="partner-cta">
          <div>
            <span className="kicker light">Connect your institution</span>
            <h2>Join Nigeria’s trusted health network.</h2>
            <p>For hospitals, clinics, diagnostic laboratories and public health agencies.</p>
          </div>
          <Button variant="secondary" onClick={() => go("institution-register")}>
            Begin institutional onboarding <Icon name="arrow" />
          </Button>
        </section>
      </main>
      <footer>
        <Logo light />
        <p>
          Building connected, trusted and citizen-centred healthcare infrastructure for Nigeria.
        </p>
        <div>
          <button>Privacy</button>
          <button>Security</button>
          <button>Standards</button>
          <button>Contact</button>
        </div>
        <small>© 2025 NDHRI. Demonstration prototype — fictional data only.</small>
      </footer>
    </div>
  );
}

function Registration({
  go,
  institution = false,
}: {
  go: (p: Page) => void;
  institution?: boolean;
}) {
  const [step, setStep] = useState(1);
  const max = institution ? 4 : 3;
  const next = () => (step < max ? setStep(step + 1) : go(institution ? "hospital" : "citizen"));
  const labels = institution
    ? ["Institution", "Compliance", "Administrator", "Review"]
    : ["Your identity", "Verification", "Health ID"];
  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <Logo light />
        <div className="auth-message">
          <span className="kicker light">
            {institution ? "Institutional onboarding" : "Citizen registration"}
          </span>
          <h1>
            {institution
              ? "Connect your facility to a national network of care."
              : "Your health history, securely within reach."}
          </h1>
          <p>
            {institution
              ? "A guided accreditation process for licensed healthcare organisations."
              : "Create a verified National Health ID to access and control your longitudinal record."}
          </p>
        </div>
        <div className="auth-assurance">
          <Icon name="shield" />
          <span>
            <strong>Privacy by design</strong>
            <small>Encrypted, consent-led and NDPR aligned</small>
          </span>
        </div>
      </aside>
      <main className="auth-main">
        <button className="close-auth" onClick={() => go("home")}>
          <Icon name="x" />
        </button>
        <div className="stepper">
          {labels.map((label, i) => (
            <div
              className={`${step > i ? "active" : ""} ${step === i + 1 ? "current" : ""}`}
              key={label}
            >
              <span>{step > i + 1 ? <Icon name="check" size={14} /> : i + 1}</span>
              <small>{label}</small>
            </div>
          ))}
        </div>
        <div className="form-card">
          {institution ? <InstitutionStep step={step} /> : <CitizenStep step={step} />}
          <div className="form-actions">
            {step > 1 && (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            )}
            <Button onClick={next}>
              {step === max
                ? institution
                  ? "Enter institution portal"
                  : "Go to my health record"
                : "Continue securely"}{" "}
              <Icon name="arrow" />
            </Button>
          </div>
          <p className="simulation-note">
            <Icon name="lock" size={13} /> Secure demonstration. No real personal information is
            collected.
          </p>
        </div>
      </main>
    </div>
  );
}

function Field({
  label,
  value,
  placeholder,
  wide = false,
}: {
  label: string;
  value?: string;
  placeholder?: string;
  wide?: boolean;
}) {
  return (
    <label className={wide ? "field-wide" : ""}>
      <span>{label}</span>
      <input defaultValue={value} placeholder={placeholder} />
    </label>
  );
}

function CitizenStep({ step }: { step: number }) {
  if (step === 1)
    return (
      <>
        <span className="form-kicker">Step 1 of 3</span>
        <h2>Let’s confirm who you are</h2>
        <p>Enter your information exactly as it appears on your government-issued identity.</p>
        <div className="form-grid">
          <Field label="First name" value="Amina" />
          <Field label="Surname" value="Yusuf" />
          <Field label="Date of birth" value="14 May 1991" />
          <Field label="Sex" value="Female" />
          <Field label="National Identification Number (NIN)" value="**** **** *821" />
          <Field label="Mobile number" value="+234 803 555 0182" />
        </div>
      </>
    );
  if (step === 2)
    return (
      <>
        <span className="form-kicker">Step 2 of 3</span>
        <h2>Verify your mobile number</h2>
        <p>We sent a one-time code to +234 803 ••• 0182.</p>
        <div className="otp">
          <input defaultValue="6" />
          <input defaultValue="2" />
          <input defaultValue="9" />
          <input defaultValue="1" />
          <input defaultValue="4" />
          <input defaultValue="8" />
        </div>
        <div className="verified-box">
          <Icon name="check" />
          <div>
            <strong>Identity match found</strong>
            <small>Your demographic details match the national identity register.</small>
          </div>
        </div>
      </>
    );
  return (
    <div className="success-step">
      <div className="success-orbit">
        <Icon name="check" size={30} />
      </div>
      <span className="form-kicker">Registration complete</span>
      <h2>Your National Health ID is ready</h2>
      <p>Use this ID to securely link your health records across connected providers.</p>
      <div className="health-id">
        <small>NATIONAL DIGITAL HEALTH RECORD</small>
        <strong>Amina Yusuf</strong>
        <div>
          <span>NDHRI ID</span>
          <b>NG-7284-1936-AY</b>
        </div>
        <div className="id-bars"></div>
      </div>
    </div>
  );
}

function InstitutionStep({ step }: { step: number }) {
  if (step === 1)
    return (
      <>
        <span className="form-kicker">Step 1 of 4</span>
        <h2>Tell us about your institution</h2>
        <p>We’ll use these details to initiate licensing and facility verification.</p>
        <div className="form-grid">
          <Field label="Registered institution name" value="Northgate Specialist Hospital" wide />
          <Field label="Institution type" value="Private tertiary hospital" />
          <Field label="Facility registration number" value="HEFAMAA/NG/04218" />
          <Field label="State" value="Kano" />
          <Field label="Local government area" value="Nassarawa" />
        </div>
      </>
    );
  if (step === 2)
    return (
      <>
        <span className="form-kicker">Step 2 of 4</span>
        <h2>Compliance & accreditation</h2>
        <p>Provide your current healthcare and data protection credentials.</p>
        <div className="upload-box">
          <Icon name="record" size={28} />
          <strong>Facility operating licence.pdf</strong>
          <small>PDF • 2.4 MB • Uploaded</small>
          <Pill>Verified</Pill>
        </div>
        <div className="upload-box">
          <Icon name="shield" size={28} />
          <strong>Data protection policy.pdf</strong>
          <small>PDF • 1.1 MB • Uploaded</small>
          <Pill>Verified</Pill>
        </div>
      </>
    );
  if (step === 3)
    return (
      <>
        <span className="form-kicker">Step 3 of 4</span>
        <h2>Primary administrator</h2>
        <p>This person will manage access, users and your organisation’s integration.</p>
        <div className="form-grid">
          <Field label="Full name" value="Dr. Chinedu Okafor" />
          <Field label="Role" value="Chief Medical Information Officer" />
          <Field label="Work email" value="c.okafor@northgate.ng" />
          <Field label="Mobile number" value="+234 809 442 1099" />
        </div>
      </>
    );
  return (
    <>
      <span className="form-kicker">Step 4 of 4</span>
      <h2>Ready for network review</h2>
      <p>Review the organisation profile before submitting the onboarding request.</p>
      <div className="review-list">
        <div>
          <span>Institution</span>
          <strong>Northgate Specialist Hospital</strong>
        </div>
        <div>
          <span>Location</span>
          <strong>Kano, Nigeria</strong>
        </div>
        <div>
          <span>Verification</span>
          <Pill>Documents verified</Pill>
        </div>
        <div>
          <span>Integration</span>
          <strong>FHIR R4 • Sandbox first</strong>
        </div>
      </div>
      <label className="checkbox">
        <input type="checkbox" defaultChecked />
        <span>I confirm that I am authorised to register this institution.</span>
      </label>
    </>
  );
}

const roleMeta: Record<string, { title: string; sub: string; initials: string }> = {
  citizen: { title: "Amina Yusuf", sub: "Citizen • NG-7284-1936-AY", initials: "AY" },
  parent: { title: "Amina Yusuf", sub: "Parent & verified guardian", initials: "AY" },
  hospital: { title: "Dr. Chinedu Okafor", sub: "Northgate Specialist Hospital", initials: "CO" },
  laboratory: { title: "Halima Bello", sub: "PrimePath Diagnostics", initials: "HB" },
  admin: { title: "Damilola Adeyemi", sub: "National Operations", initials: "DA" },
};

const navByRole: Record<string, [IconName, string, Page][]> = {
  citizen: [
    ["grid", "Overview", "citizen"],
    ["record", "My health record", "record"],
    ["shield", "Consent & access", "citizen"],
    ["exchange", "Connected providers", "citizen"],
    ["users", "Emergency contacts", "citizen"],
  ],
  parent: [
    ["grid", "Family overview", "parent"],
    ["users", "Children & dependants", "parent"],
    ["record", "Child health records", "parent"],
    ["shield", "Shared emergency access", "parent"],
    ["calendar", "Vaccinations & screening", "parent"],
  ],
  hospital: [
    ["grid", "Overview", "hospital"],
    ["users", "Patient access", "hospital"],
    ["record", "Clinical records", "record"],
    ["exchange", "Record exchange", "hospital"],
    ["shield", "Consent requests", "hospital"],
    ["card", "Subscription", "subscription"],
  ],
  laboratory: [
    ["grid", "Overview", "laboratory"],
    ["lab", "Test orders", "laboratory"],
    ["record", "Results delivery", "laboratory"],
    ["exchange", "Connected providers", "laboratory"],
    ["card", "Subscription", "subscription"],
  ],
  admin: [
    ["grid", "National overview", "admin"],
    ["building", "Institutions", "admin"],
    ["users", "Identity registry", "admin"],
    ["exchange", "Exchange network", "admin"],
    ["shield", "Security monitoring", "audit"],
    ["record", "Audit & compliance", "audit"],
  ],
};

type NotificationKind = "appointment" | "record" | "access" | "security" | "network";
type NotificationItem = {
  id: string;
  kind: NotificationKind;
  title: string;
  message: string;
  time: string;
  target: Page;
  read: boolean;
};
type NotificationState = { items: NotificationItem[]; dismissed: string[] };

const notificationSeeds: Record<string, NotificationItem[]> = {
  citizen: [
    { id: "citizen-appointment", kind: "appointment", title: "Appointment confirmed", message: "Dr. Chinedu Okafor · Northgate Specialist Hospital, Thu 27 Mar at 10:30 AM.", time: "Today · 9:18 AM", target: "citizen", read: false },
    { id: "citizen-record", kind: "record", title: "Your medical record was updated", message: "New blood count and metabolic panel results from PrimePath Diagnostics are ready.", time: "Today · 8:42 AM", target: "record", read: false },
    { id: "citizen-access", kind: "access", title: "Consent request received", message: "Northgate Specialist Hospital requested access to your clinical summary.", time: "Yesterday · 4:16 PM", target: "citizen", read: false },
    { id: "citizen-security", kind: "security", title: "New sign-in to your account", message: "A sign-in was recorded from Kano, Nigeria. Contact support if this wasn’t you.", time: "24 Mar · 7:05 PM", target: "citizen", read: true },
  ],
  parent: [
    { id: "parent-appointment", kind: "appointment", title: "Zara’s appointment is confirmed", message: "Paediatric wellness review · Northgate Specialist Hospital, Thu 27 Mar at 10:30 AM.", time: "Today · 9:18 AM", target: "parent", read: false },
    { id: "parent-record", kind: "record", title: "Idris’s health record was updated", message: "Kano Municipal Child Health Clinic added a vaccination record.", time: "Today · 8:42 AM", target: "parent", read: false },
    { id: "parent-access", kind: "access", title: "Emergency access reminder", message: "Greenfield Primary School’s emergency summary access expires on 31 Jul 2025.", time: "Yesterday · 4:16 PM", target: "parent", read: false },
    { id: "parent-security", kind: "security", title: "Guardian account verified", message: "Your guardian relationship and dependant links remain active.", time: "24 Mar · 7:05 PM", target: "parent", read: true },
  ],
  hospital: [
    { id: "hospital-access", kind: "access", title: "New patient access request", message: "Amina Yusuf requested a review of her clinical summary access.", time: "Today · 9:18 AM", target: "hospital", read: false },
    { id: "hospital-consent", kind: "access", title: "3 consent requests need review", message: "Patients are waiting for your team to respond to their record requests.", time: "Today · 8:42 AM", target: "hospital", read: false },
    { id: "hospital-record", kind: "record", title: "Record exchange completed", message: "A verified discharge summary was delivered to an authorised care team.", time: "Today · 8:16 AM", target: "record", read: false },
    { id: "hospital-network", kind: "network", title: "FHIR endpoint operational", message: "Northgate Specialist Hospital’s secure endpoint is connected.", time: "24 Mar · 7:05 PM", target: "hospital", read: true },
  ],
  laboratory: [
    { id: "lab-order", kind: "record", title: "New diagnostic order received", message: "A consented blood panel order is ready for PrimePath Diagnostics.", time: "Today · 9:18 AM", target: "laboratory", read: false },
    { id: "lab-result", kind: "record", title: "Results shared with care team", message: "A completed panel was delivered to Northgate Specialist Hospital.", time: "Today · 8:42 AM", target: "laboratory", read: false },
    { id: "lab-consent", kind: "access", title: "Patient consent required", message: "One result is waiting for patient authorisation before sharing.", time: "Today · 8:16 AM", target: "laboratory", read: false },
    { id: "lab-network", kind: "network", title: "Laboratory connection healthy", message: "PrimePath Diagnostics is connected to the national exchange network.", time: "24 Mar · 7:05 PM", target: "laboratory", read: true },
  ],
  admin: [
    { id: "admin-institution", kind: "access", title: "Institution onboarding update", message: "A new hospital application is ready for verification review.", time: "Today · 9:18 AM", target: "admin", read: false },
    { id: "admin-security", kind: "security", title: "Security event needs attention", message: "An unusual access pattern was detected and added to the audit queue.", time: "Today · 8:42 AM", target: "audit", read: false },
    { id: "admin-network", kind: "network", title: "National exchange network healthy", message: "All core services are operational at 99.98% availability.", time: "Today · 8:16 AM", target: "admin", read: false },
    { id: "admin-audit", kind: "record", title: "Daily compliance summary ready", message: "The latest access and exchange audit summary is available.", time: "24 Mar · 7:05 PM", target: "audit", read: true },
  ],
};

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isStoredNotificationState(value: unknown): value is { read: string[]; dismissed: string[] } {
  return (
    typeof value === "object" &&
    value !== null &&
    "read" in value &&
    "dismissed" in value &&
    isStringArray(value.read) &&
    isStringArray(value.dismissed)
  );
}

function loadNotificationState(role: string): NotificationState {
  const initial = notificationSeeds[role];
  if (!initial) throw new Error(`Missing notification feed for role "${role}".`);
  const stored = sessionStorage.getItem(`ndhri-notifications:${role}`);
  if (!stored) return { items: initial, dismissed: [] };
  const parsed: unknown = JSON.parse(stored);
  if (!isStoredNotificationState(parsed)) {
    throw new Error(`Invalid saved notification state for role "${role}".`);
  }
  const read = new Set(parsed.read);
  const dismissed = new Set(parsed.dismissed);
  return {
    items: initial.filter((item) => !dismissed.has(item.id)).map((item) => ({ ...item, read: read.has(item.id) })),
    dismissed: parsed.dismissed,
  };
}

function saveNotificationState(role: string, state: NotificationState) {
  sessionStorage.setItem(
    `ndhri-notifications:${role}`,
    JSON.stringify({
      read: state.items.filter((item) => item.read).map((item) => item.id),
      dismissed: state.dismissed,
    }),
  );
}

function AppShell({
  role,
  page,
  go,
  children,
}: {
  role: keyof typeof roleMeta;
  page: Page;
  go: (p: Page) => void;
  children: ReactNode;
}) {
  const [mobile, setMobile] = useState(false);
  const [switcher, setSwitcher] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notificationState, setNotificationState] = useState(() => loadNotificationState(role));
  const meta = roleMeta[role];
  const unreadCount = notificationState.items.filter((item) => !item.read).length;
  const updateNotifications = (next: NotificationState) => {
    saveNotificationState(role, next);
    setNotificationState(next);
  };
  const openNotification = (item: NotificationItem) => {
    if (!item.read) {
      updateNotifications({
        ...notificationState,
        items: notificationState.items.map((notification) =>
          notification.id === item.id ? { ...notification, read: true } : notification,
        ),
      });
    }
    setNotificationsOpen(false);
    go(item.target);
  };
  const dismissNotification = (id: string) => {
    updateNotifications({
      items: notificationState.items.filter((item) => item.id !== id),
      dismissed: [...notificationState.dismissed, id],
    });
  };
  const markAllNotificationsRead = () => {
    updateNotifications({
      ...notificationState,
      items: notificationState.items.map((item) => ({ ...item, read: true })),
    });
  };
  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobile ? "sidebar-open" : ""}`}>
        <div className="sidebar-logo">
          <Logo light />
          <button onClick={() => setMobile(false)}>
            <Icon name="x" />
          </button>
        </div>
        <div className="workspace-label">Workspace</div>
        <nav className="side-nav">
          {navByRole[role].map(([icon, label, target], i) => (
            <button
              key={label}
              className={page === target && (i === 0 || page !== "citizen") ? "active" : ""}
              onClick={() => {
                go(target);
                setMobile(false);
              }}
            >
              <Icon name={icon} />
              <span>{label}</span>
              {label === "Consent requests" && <b>3</b>}
            </button>
          ))}
        </nav>
        {role === "hospital" && (
          <button
            className="emergency-side"
            onClick={() => window.dispatchEvent(new Event("open-emergency"))}
          >
            <Icon name="alert" />
            <span>
              <strong>Emergency access</strong>
              <small>Break-glass protocol</small>
            </span>
          </button>
        )}
        <div className="side-bottom">
          <button>
            <Icon name="settings" />
            Settings
          </button>
          <button onClick={() => go("home")}>
            <Icon name="logout" />
            Sign out
          </button>
          <div className="network-status">
            <span></span>
            <div>
              <strong>National network</strong>
              <small>All systems operational</small>
            </div>
          </div>
        </div>
      </aside>
      <main className="workspace">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobile(true)}>
            <Icon name="menu" />
          </button>
          <div className="facility-breadcrumb">
            <span>
              {role === "citizen"
                ? "Personal health record"
                : role === "parent"
                  ? "Family health record"
                  : role === "admin"
                    ? "Federal health operations"
                    : meta.sub}
            </span>
            <Pill>Verified</Pill>
          </div>
          <div className="top-actions">
            <button className="icon-button">
              <Icon name="search" />
            </button>
            <div className="notification-wrap">
              <button
                className="icon-button notification-trigger"
                aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
                aria-expanded={notificationsOpen}
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setSwitcher(false);
                }}
              >
                <Icon name="bell" />
                {unreadCount > 0 && <span className="notification-badge">{unreadCount > 9 ? "9+" : unreadCount}</span>}
              </button>
              {notificationsOpen && (
                <section className="notification-panel" aria-label="Notifications">
                  <header className="notification-header">
                    <div>
                      <h2>Notifications</h2>
                      <span>{unreadCount ? `${unreadCount} unread` : "You’re all caught up"}</span>
                    </div>
                    <button onClick={markAllNotificationsRead} disabled={!unreadCount}>Mark all as read</button>
                  </header>
                  <div className="notification-list">
                    {notificationState.items.length ? notificationState.items.map((item) => (
                      <article className={`notification-item ${item.read ? "is-read" : "is-unread"}`} key={item.id}>
                        <button className="notification-content" onClick={() => openNotification(item)}>
                          <span className={`notification-icon ${item.kind}`}><Icon name={item.kind === "appointment" ? "calendar" : item.kind === "record" ? "record" : item.kind === "access" ? "shield" : item.kind === "security" ? "lock" : "activity"} size={17} /></span>
                          <span className="notification-copy">
                            <span className="notification-title">{item.title}{!item.read && <i />}</span>
                            <span className="notification-message">{item.message}</span>
                            <span className="notification-time">{item.time}</span>
                          </span>
                        </button>
                        <button className="notification-dismiss" aria-label={`Dismiss ${item.title}`} onClick={() => dismissNotification(item.id)}><Icon name="x" size={14} /></button>
                      </article>
                    )) : <p className="notifications-empty">No notifications. New activity will appear here.</p>}
                  </div>
                  <footer className="notification-footer">Activity for {meta.title} · Demo data</footer>
                </section>
              )}
            </div>
            <div className="profile-wrap">
              <button className="profile" onClick={() => setSwitcher(!switcher)}>
                <span>{meta.initials}</span>
                <div>
                  <strong>{meta.title}</strong>
                  <small>{meta.sub}</small>
                </div>
                <Icon name="chevron" size={14} />
              </button>
              {switcher && (
                <DemoSwitcher
                  go={(p) => {
                    go(p);
                    setSwitcher(false);
                  }}
                />
              )}
            </div>
          </div>
        </header>
        <div className="workspace-content">{children}</div>
      </main>
    </div>
  );
}

function DemoSwitcher({ go }: { go: (p: Page) => void }) {
  return (
    <div className="demo-switcher">
      <small>Switch demo workspace</small>
      <button onClick={() => go("citizen")}>
        <span>AY</span>
        <div>
          <strong>Citizen portal</strong>
          <small>Amina Yusuf</small>
        </div>
      </button>
      <button onClick={() => go("parent")}>
        <span>ZY</span>
        <div>
          <strong>Parent & guardian portal</strong>
          <small>Zara Yusuf’s record</small>
        </div>
      </button>
      <button onClick={() => go("hospital")}>
        <span>NS</span>
        <div>
          <strong>Provider portal</strong>
          <small>Northgate Hospital</small>
        </div>
      </button>
      <button onClick={() => go("laboratory")}>
        <span>PP</span>
        <div>
          <strong>Laboratory portal</strong>
          <small>PrimePath Diagnostics</small>
        </div>
      </button>
      <button onClick={() => go("admin")}>
        <span>NO</span>
        <div>
          <strong>National operations</strong>
          <small>Platform administration</small>
        </div>
      </button>
      <button onClick={() => go("home")}>
        <Icon name="eye" />
        <div>
          <strong>Public website</strong>
          <small>Return to landing page</small>
        </div>
      </button>
    </div>
  );
}

function PageTitle({
  eyebrow,
  title,
  text,
  action,
}: {
  eyebrow?: string;
  title: string;
  text: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-title">
      <div>
        {eyebrow && <span>{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      {action}
    </div>
  );
}

const timeline = [
  {
    date: "18 MAR 2025",
    icon: "building" as IconName,
    title: "Outpatient consultation",
    place: "Northgate Specialist Hospital, Kano",
    doctor: "Dr. Chinedu Okafor",
    body: "Routine follow-up after relocation. Asthma remains well-controlled. Continued current treatment plan.",
    tag: "New in Kano",
  },
  {
    date: "02 MAR 2025",
    icon: "lab" as IconName,
    title: "Full blood count & metabolic panel",
    place: "PrimePath Diagnostics, Kano",
    doctor: "Ordered by Dr. C. Okafor",
    body: "All values within reference range. Hb 13.2 g/dL • WBC 6.4 × 10⁹/L.",
    tag: "Lab result",
  },
  {
    date: "12 DEC 2024",
    icon: "heart" as IconName,
    title: "Respiratory review",
    place: "National Hospital, Abuja",
    doctor: "Dr. Ijeoma Eze",
    body: "Stable mild persistent asthma. No acute exacerbations in preceding six months.",
    tag: "Abuja record",
  },
  {
    date: "04 JUN 2022",
    icon: "record" as IconName,
    title: "Emergency department visit",
    place: "National Hospital, Abuja",
    doctor: "Dr. S. Mohammed",
    body: "Treated for acute asthma exacerbation. Discharged stable with updated action plan.",
    tag: "Emergency",
  },
];

function CitizenDashboard({ go }: { go: (p: Page) => void }) {
  const [consent, setConsent] = useState(true);
  return (
    <AppShell role="citizen" page="citizen" go={go}>
      <PageTitle
        eyebrow="Tuesday, 25 March 2025"
        title="Good morning, Amina."
        text="Your connected health record is up to date."
        action={
          <Button onClick={() => go("record")}>
            View full health record <Icon name="arrow" />
          </Button>
        }
      />
      <div className="identity-banner">
        <HealthNatureMotion variant="dark" />
        <div className="avatar-lg">
          AY
          <span>
            <Icon name="check" size={12} />
          </span>
        </div>
        <div>
          <small>VERIFIED NATIONAL HEALTH ID</small>
          <h3>Amina Yusuf</h3>
          <p>
            NG-7284-1936-AY{" "}
            <button>
              <Icon name="card" size={14} /> View digital ID
            </button>
          </p>
        </div>
        <div className="identity-facts">
          <div>
            <small>Blood group</small>
            <strong>O+</strong>
          </div>
          <div>
            <small>Genotype</small>
            <strong>AA</strong>
          </div>
          <div>
            <small>Allergies</small>
            <strong>Penicillin</strong>
          </div>
          <div>
            <small>Current location</small>
            <strong>
              <Icon name="location" size={14} /> Kano
            </strong>
          </div>
        </div>
      </div>
      <div className="stats-grid citizen-stats">
        <Stat icon="record" label="Health encounters" value="24" note="Across 5 institutions" />
        <Stat icon="building" label="Connected providers" value="5" note="+1 since relocation" />
        <Stat icon="shield" label="Active consents" value="3" note="You are in control" />
        <Stat icon="clock" label="Last updated" value="Today" note="09:42 WAT" />
      </div>
      <div className="dashboard-columns">
        <section className="panel timeline-panel">
          <PanelHead
            title="Recent health history"
            text="Your longitudinal record across Nigeria"
            action={
              <button onClick={() => go("record")}>
                View all <Icon name="arrow" size={14} />
              </button>
            }
          />
          <div className="timeline-mini">
            {timeline.slice(0, 3).map((item, i) => (
              <div key={item.title}>
                <span className="time-icon">
                  <Icon name={item.icon} />
                </span>
                <div>
                  <small>{item.date}</small>
                  <strong>{item.title}</strong>
                  <p>{item.place}</p>
                </div>
                <Pill tone={i === 0 ? "green" : "neutral"}>{item.tag}</Pill>
              </div>
            ))}
          </div>
        </section>
        <aside className="panel consent-panel">
          <PanelHead title="Privacy & access" text="Who can access your record" />
          <div className="privacy-score">
            <div>
              <Icon name="shield" size={30} />
            </div>
            <span>
              <strong>Your record is protected</strong>
              <small>All access is logged and visible to you.</small>
            </span>
          </div>
          <div className="access-row">
            <span className="org-avatar">NS</span>
            <div>
              <strong>Northgate Specialist Hospital</strong>
              <small>Full clinical record • Until 18 Jun 2025</small>
            </div>
            <label className="switch">
              <input type="checkbox" checked={consent} onChange={() => setConsent(!consent)} />
              <span></span>
            </label>
          </div>
          <div className="access-row">
            <span className="org-avatar purple">PP</span>
            <div>
              <strong>PrimePath Diagnostics</strong>
              <small>Lab orders & results • Ongoing</small>
            </div>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span></span>
            </label>
          </div>
          <Button variant="secondary" className="w-full">
            Manage all permissions
          </Button>
        </aside>
      </div>
      <div className="relocation-callout">
        <div>
          <Icon name="exchange" size={28} />
        </div>
        <div>
          <span>CONTINUITY OF CARE</span>
          <h3>Your Abuja records are now available in Kano</h3>
          <p>
            12 years of verified medical history connected securely to your new provider—with your
            approval.
          </p>
        </div>
        <Button variant="secondary" onClick={() => go("record")}>
          See connected history <Icon name="arrow" />
        </Button>
      </div>
    </AppShell>
  );
}

function Stat({
  icon,
  label,
  value,
  note,
  trend,
}: {
  icon: IconName;
  label: string;
  value: string;
  note: string;
  trend?: string;
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>
          <Icon name={icon} />
        </span>
        {trend && <Pill>{trend}</Pill>}
      </div>
      <small>{label}</small>
      <strong>{value}</strong>
      <p>{note}</p>
    </div>
  );
}

function PanelHead({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="panel-head">
      <div>
        <h3>{title}</h3>
        {text && <p>{text}</p>}
      </div>
      {action}
    </div>
  );
}

const dependentProfiles = [
  {
    initials: "ZY",
    name: "Zara Yusuf",
    relation: "Daughter",
    age: "7 years",
    id: "NG-CH-4812-ZY",
    dob: "08 February 2018",
    blood: "O+",
    genotype: "AA",
    allergy: "Peanuts",
    condition: "Mild asthma",
    birthDocument: "Birth certificate • FCT-2018-44082",
    screening: "Newborn metabolic screening — no abnormality detected",
    vaccine: "School-age schedule current",
    lastUpdate: "18 Mar 2025",
  },
  {
    initials: "IY",
    name: "Idris Yusuf",
    relation: "Son",
    age: "8 months",
    id: "NG-CH-9036-IY",
    dob: "12 July 2024",
    blood: "O+",
    genotype: "AA",
    allergy: "None known",
    condition: "No active condition",
    birthDocument: "Birth certificate • KN-2024-11804",
    screening: "Newborn metabolic screening — no abnormality detected",
    vaccine: "Infant schedule current",
    lastUpdate: "04 Mar 2025",
  },
];

function ParentDashboard({ go }: { go: (p: Page) => void }) {
  const [activeChild, setActiveChild] = useState(0);
  const [accessOpen, setAccessOpen] = useState(false);
  const child = dependentProfiles[activeChild];

  return (
    <AppShell role="parent" page="parent" go={go}>
      <PageTitle
        eyebrow="Parent & guardian workspace"
        title="Your family health record"
        text="Manage verified child records and safe, time-limited emergency access."
        action={
          <div className="title-actions">
            <Button variant="secondary">
              <Icon name="plus" /> Add a dependant
            </Button>
            <Button onClick={() => setAccessOpen(true)}>
              <Icon name="shield" /> Share emergency access
            </Button>
          </div>
        }
      />
      <div className="guardian-assurance">
        <div>
          <Icon name="shield" />
          <span>
            <strong>Verified guardian relationship</strong>
            <small>
              Access is linked to your identity and changes as the child reaches legal independence.
            </small>
          </span>
        </div>
        <Pill>2 dependants connected</Pill>
      </div>

      <div className="dependent-selector">
        {dependentProfiles.map((profile, index) => (
          <button
            className={activeChild === index ? "active" : ""}
            onClick={() => setActiveChild(index)}
            key={profile.id}
          >
            <span>{profile.initials}</span>
            <div>
              <strong>{profile.name}</strong>
              <small>
                {profile.relation} • {profile.age}
              </small>
            </div>
            {activeChild === index && <Icon name="check" size={14} />}
          </button>
        ))}
        <button className="add-dependent">
          <Icon name="plus" />
          <div>
            <strong>Add child or dependant</strong>
            <small>Verify a guardian relationship</small>
          </div>
        </button>
      </div>

      <section className="child-identity-card">
        <div className="child-avatar">{child.initials}</div>
        <div className="child-name">
          <span>VERIFIED DEPENDANT HEALTH ID</span>
          <h2>{child.name}</h2>
          <p>
            {child.id} • Born {child.dob}
          </p>
        </div>
        <div className="child-clinical-facts">
          <div>
            <small>Blood group</small>
            <strong>{child.blood}</strong>
          </div>
          <div>
            <small>Genotype</small>
            <strong>{child.genotype}</strong>
          </div>
          <div className={child.allergy === "None known" ? "" : "critical"}>
            <small>Allergies</small>
            <strong>{child.allergy}</strong>
          </div>
          <div>
            <small>Current condition</small>
            <strong>{child.condition}</strong>
          </div>
        </div>
      </section>

      <div className="stats-grid family-stats">
        <Stat
          icon="record"
          label="Health records"
          value={activeChild === 0 ? "18" : "9"}
          note="From birth to present"
        />
        <Stat icon="calendar" label="Vaccinations" value="Current" note={child.vaccine} />
        <Stat
          icon="shield"
          label="Active access grants"
          value={activeChild === 0 ? "1" : "0"}
          note="Revocable at any time"
        />
        <Stat
          icon="clock"
          label="Record updated"
          value={child.lastUpdate}
          note="Verified provider entry"
        />
      </div>

      <div className="family-grid">
        <section className="panel child-foundation">
          <PanelHead
            title="Health foundation"
            text="Identity, birth and early-life clinical information"
            action={
              <button>
                View complete profile <Icon name="arrow" size={14} />
              </button>
            }
          />
          <div className="foundation-list">
            <div>
              <span className="foundation-icon">
                <Icon name="record" />
              </span>
              <p>
                <strong>Birth registration</strong>
                <small>{child.birthDocument}</small>
              </p>
              <Pill>Verified</Pill>
            </div>
            <div>
              <span className="foundation-icon">
                <Icon name="lab" />
              </span>
              <p>
                <strong>Newborn screening</strong>
                <small>{child.screening}</small>
              </p>
              <Pill>Complete</Pill>
            </div>
            <div>
              <span className="foundation-icon">
                <Icon name="activity" />
              </span>
              <p>
                <strong>Inherited & metabolic conditions</strong>
                <small>No known inherited metabolic disorder recorded</small>
              </p>
              <Pill tone="neutral">No alert</Pill>
            </div>
            <div>
              <span className="foundation-icon">
                <Icon name="calendar" />
              </span>
              <p>
                <strong>Vaccination record</strong>
                <small>{child.vaccine} • Next review 12 Jun 2025</small>
              </p>
              <Pill>Current</Pill>
            </div>
          </div>
        </section>

        <aside className="panel emergency-sharing">
          <PanelHead
            title="Emergency access sharing"
            text="Minimum-necessary information for child safety"
          />
          {activeChild === 0 ? (
            <div className="access-pass">
              <div className="access-pass-head">
                <span>GF</span>
                <div>
                  <strong>Greenfield Primary School</strong>
                  <small>School health & safeguarding team</small>
                </div>
                <Pill>Active</Pill>
              </div>
              <div className="access-scope">
                <span>
                  <Icon name="eye" /> Emergency summary only
                </span>
                <span>
                  <Icon name="clock" /> Expires 31 Jul 2025
                </span>
                <span>
                  <Icon name="shield" /> Every view is logged
                </span>
              </div>
              <div className="access-actions">
                <button>Review access</button>
                <button className="revoke">Revoke</button>
              </div>
            </div>
          ) : (
            <div className="empty-access">
              <Icon name="shield" size={30} />
              <strong>No active access grants</strong>
              <p>
                Only you and authorised healthcare providers can currently access Idris’s record.
              </p>
            </div>
          )}
          <Button variant="secondary" className="w-full" onClick={() => setAccessOpen(true)}>
            <Icon name="plus" /> Create emergency access pass
          </Button>
        </aside>
      </div>

      <section className="panel child-timeline">
        <PanelHead title="Recent child health history" text={`Verified events for ${child.name}`} />
        <div className="child-events">
          {[
            [
              "18 Mar 2025",
              "Paediatric wellness review",
              "Northgate Specialist Hospital, Kano",
              "Growth and development appropriate for age",
              "heart",
            ],
            [
              "04 Mar 2025",
              "Vaccination record updated",
              "Kano Municipal Child Health Clinic",
              child.vaccine,
              "calendar",
            ],
            [
              "12 Jan 2025",
              "School emergency plan reviewed",
              "Greenfield Primary School",
              "Asthma plan and allergy response confirmed",
              "shield",
            ],
          ].map(([date, title, place, text, icon]) => (
            <div key={title}>
              <span>
                <Icon name={icon as IconName} />
              </span>
              <div>
                <small>{date}</small>
                <strong>{title}</strong>
                <p>
                  {place} • {text}
                </p>
              </div>
              <button>
                <Icon name="chevron" size={15} />
              </button>
            </div>
          ))}
        </div>
      </section>
      {accessOpen && <ChildAccessModal child={child.name} close={() => setAccessOpen(false)} />}
    </AppShell>
  );
}

function ChildAccessModal({ child, close }: { child: string; close: () => void }) {
  const [step, setStep] = useState(1);
  return (
    <div className="modal-backdrop">
      <div className="modal child-access-modal">
        <div className="modal-head">
          <div>
            <span>Guardian-controlled sharing</span>
            <h2>{step === 1 ? "Create emergency access pass" : "Access pass is ready"}</h2>
          </div>
          <button onClick={close}>
            <Icon name="x" />
          </button>
        </div>
        {step === 1 ? (
          <div className="modal-body">
            <div className="child-share-summary">
              <span>ZY</span>
              <div>
                <strong>{child}</strong>
                <small>Emergency summary • Minimum necessary data</small>
              </div>
              <Pill>Guardian verified</Pill>
            </div>
            <div className="form-grid">
              <label className="field-wide">
                <span>Organisation receiving access</span>
                <input defaultValue="Greenfield Primary School" />
              </label>
              <label>
                <span>Organisation type</span>
                <select defaultValue="school">
                  <option value="school">School</option>
                  <option>Church / faith organisation</option>
                  <option>Childcare provider</option>
                  <option>Sports or playground programme</option>
                </select>
              </label>
              <label>
                <span>Access duration</span>
                <select>
                  <option>Until end of school term</option>
                  <option>24 hours</option>
                  <option>7 days</option>
                </select>
              </label>
            </div>
            <div className="share-scope">
              <strong>Emergency information included</strong>
              <div>
                {[
                  "Identity & guardian contact",
                  "Blood group & genotype",
                  "Allergies & adverse reactions",
                  "Active conditions & emergency plan",
                ].map((item) => (
                  <span key={item}>
                    <Icon name="check" size={13} /> {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="secure-hint">
              <Icon name="shield" />
              <span>
                <strong>Not the complete medical record</strong>
                <small>
                  Every view requires an authorised staff identity and appears in your access log.
                </small>
              </span>
            </div>
          </div>
        ) : (
          <div className="modal-body pass-success">
            <div className="success-orbit">
              <Icon name="check" size={30} />
            </div>
            <Pill>ACCESS PASS ACTIVE</Pill>
            <h3>Emergency access shared safely</h3>
            <p>
              Greenfield Primary School can view {child}’s minimum-necessary emergency summary until
              31 July 2025.
            </p>
            <div className="pass-code">
              <small>SECURE ACCESS REFERENCE</small>
              <strong>CHILD-SAFE-4821</strong>
              <span>Views will notify you immediately</span>
            </div>
          </div>
        )}
        <div className="modal-footer">
          {step === 1 ? (
            <>
              <Button variant="ghost" onClick={close}>
                Cancel
              </Button>
              <Button onClick={() => setStep(2)}>
                Confirm & create pass <Icon name="arrow" />
              </Button>
            </>
          ) : (
            <Button onClick={close}>Done</Button>
          )}
        </div>
      </div>
    </div>
  );
}

function HospitalDashboard({ go }: { go: (p: Page) => void }) {
  const [requestOpen, setRequestOpen] = useState(false);
  const [requestStep, setRequestStep] = useState(1);
  const [emergency, setEmergency] = useState(false);
  useEffect(() => {
    const open = () => setEmergency(true);
    window.addEventListener("open-emergency", open);
    return () => window.removeEventListener("open-emergency", open);
  }, []);
  return (
    <AppShell role="hospital" page="hospital" go={go}>
      <PageTitle
        eyebrow="Provider workspace"
        title="Clinical network overview"
        text="Northgate Specialist Hospital • Kano"
        action={
          <div className="title-actions">
            <Button variant="danger" onClick={() => setEmergency(true)}>
              <Icon name="alert" /> Emergency access
            </Button>
            <Button onClick={() => setRequestOpen(true)}>
              <Icon name="plus" /> Request patient access
            </Button>
          </div>
        }
      />
      <div className="provider-status">
        <div>
          <span></span>
          <strong>Connected to NDHRI National Exchange</strong>
          <small>FHIR endpoint healthy • Last sync 42 seconds ago</small>
        </div>
        <button>
          View integration health <Icon name="chevron" size={14} />
        </button>
      </div>
      <div className="stats-grid">
        <Stat
          icon="users"
          label="Active patient records"
          value="1,284"
          note="Under current consent"
          trend="+8.2%"
        />
        <Stat icon="shield" label="Pending requests" value="12" note="4 awaiting patient action" />
        <Stat
          icon="exchange"
          label="Records exchanged"
          value="386"
          note="This month"
          trend="+14.6%"
        />
        <Stat icon="clock" label="Median retrieval time" value="1.2s" note="National network" />
      </div>
      <div className="dashboard-columns provider-cols">
        <section className="panel">
          <PanelHead
            title="Recent patient activity"
            text="Authorised records accessed by your care teams"
            action={
              <button>
                View all activity <Icon name="arrow" size={14} />
              </button>
            }
          />
          <div className="patient-table">
            <div className="table-head">
              <span>Patient</span>
              <span>Access status</span>
              <span>Last activity</span>
              <span>Clinician</span>
              <span></span>
            </div>
            {[
              ["AY", "Amina Yusuf", "NG-7284-1936", "Authorised", "12 min ago", "Dr. C. Okafor"],
              ["IB", "Ibrahim Bello", "NG-5391-8820", "Authorised", "36 min ago", "Dr. A. Musa"],
              ["CN", "Chiamaka Nwosu", "NG-1094-6207", "Pending", "1 hr ago", "Dr. C. Okafor"],
              ["TO", "Tunde Ojo", "NG-6671-2004", "Expiring", "Yesterday", "Dr. H. Lawal"],
            ].map((r, i) => (
              <button className="table-row" key={r[1]} onClick={() => i === 0 && go("record")}>
                <span className="patient-name">
                  <b>{r[0]}</b>
                  <i>
                    <strong>{r[1]}</strong>
                    <small>{r[2]}</small>
                  </i>
                </span>
                <span>
                  <Pill
                    tone={r[3] === "Authorised" ? "green" : r[3] === "Pending" ? "amber" : "red"}
                  >
                    {r[3]}
                  </Pill>
                </span>
                <span>{r[4]}</span>
                <span>{r[5]}</span>
                <Icon name="chevron" size={15} />
              </button>
            ))}
          </div>
        </section>
        <aside className="panel exchange-feed">
          <PanelHead title="National exchange" text="Live interoperability activity" />
          <div className="exchange-graphic">
            <div className="hub">
              NS<small>Northgate</small>
            </div>
            {["NH", "PP", "AK"].map((x, i) => (
              <span className={`satellite sat-${i}`} key={x}>
                {x}
              </span>
            ))}
          </div>
          <div className="feed-list">
            <div>
              <span></span>
              <p>
                <strong>Record package received</strong>
                <small>National Hospital Abuja • A. Yusuf</small>
              </p>
              <time>09:42</time>
            </div>
            <div>
              <span></span>
              <p>
                <strong>Lab result delivered</strong>
                <small>PrimePath Diagnostics • I. Bello</small>
              </p>
              <time>09:18</time>
            </div>
            <div>
              <span></span>
              <p>
                <strong>Consent renewed</strong>
                <small>Citizen portal • T. Ojo</small>
              </p>
              <time>08:51</time>
            </div>
          </div>
        </aside>
      </div>
      {requestOpen && (
        <AccessRequestModal
          step={requestStep}
          setStep={setRequestStep}
          close={() => {
            setRequestOpen(false);
            setRequestStep(1);
          }}
          go={go}
        />
      )}
      {emergency && <EmergencyModal close={() => setEmergency(false)} go={go} />}
    </AppShell>
  );
}

function AccessRequestModal({
  step,
  setStep,
  close,
  go,
}: {
  step: number;
  setStep: (n: number) => void;
  close: () => void;
  go: (p: Page) => void;
}) {
  return (
    <div className="modal-backdrop">
      <div className="modal request-modal">
        <div className="modal-head">
          <div>
            <span>Secure record request</span>
            <h2>
              {step === 1
                ? "Find a patient"
                : step === 2
                  ? "Confirm patient & scope"
                  : "Request sent to patient"}
            </h2>
          </div>
          <button onClick={close}>
            <Icon name="x" />
          </button>
        </div>
        {step === 1 && (
          <div className="modal-body">
            <p>
              Search using a National Health ID. Access requires the patient’s explicit consent.
            </p>
            <label className="search-field">
              <Icon name="search" />
              <input defaultValue="NG-7284-1936-AY" autoFocus />
              <button onClick={() => setStep(2)}>Search</button>
            </label>
            <div className="secure-hint">
              <Icon name="shield" />
              <span>
                <strong>Privacy-preserving search</strong>
                <small>Demographics are hidden until a confident identity match is found.</small>
              </span>
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="modal-body">
            <div className="matched-patient">
              <div className="avatar-lg">AY</div>
              <div>
                <Pill>Identity verified</Pill>
                <h3>Amina Yusuf</h3>
                <p>Female • 33 years • Kano • NG-7284-1936-AY</p>
              </div>
            </div>
            <div className="form-grid">
              <label className="field-wide">
                <span>Clinical purpose</span>
                <select defaultValue="continuity">
                  <option value="continuity">Continuity of care after relocation</option>
                  <option>Specialist consultation</option>
                  <option>Diagnostic investigation</option>
                </select>
              </label>
              <label>
                <span>Record scope</span>
                <select>
                  <option>Complete longitudinal record</option>
                </select>
              </label>
              <label>
                <span>Access duration</span>
                <select>
                  <option>90 days</option>
                </select>
              </label>
            </div>
            <div className="scope-list">
              <span>
                <Icon name="check" /> Encounters & diagnoses
              </span>
              <span>
                <Icon name="check" /> Medications & allergies
              </span>
              <span>
                <Icon name="check" /> Laboratory & imaging
              </span>
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="modal-body request-success">
            <div className="success-orbit">
              <Icon name="check" size={30} />
            </div>
            <h3>Consent request delivered</h3>
            <p>
              Amina has received a secure request in her citizen portal and by SMS. You’ll be
              notified when she responds.
            </p>
            <div>
              <span>Request ID</span>
              <strong>REQ-2025-0318-8472</strong>
            </div>
            <small>Request expires in 24 hours</small>
          </div>
        )}
        <div className="modal-footer">
          {step < 3 ? (
            <>
              <Button variant="ghost" onClick={step === 1 ? close : () => setStep(1)}>
                {step === 1 ? "Cancel" : "Back"}
              </Button>
              <Button onClick={() => setStep(step + 1)}>
                {step === 1 ? "Search patient" : "Send consent request"} <Icon name="arrow" />
              </Button>
            </>
          ) : (
            <Button
              onClick={() => {
                close();
                go("record");
              }}
            >
              Open demonstration record
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function EmergencyModal({ close, go }: { close: () => void; go: (p: Page) => void }) {
  const [step, setStep] = useState(1);
  const [scan, setScan] = useState(false);
  const nextScan = () => {
    setScan(true);
    setTimeout(() => {
      setScan(false);
      setStep(3);
    }, 1400);
  };
  return (
    <div className="modal-backdrop emergency-bg">
      <div className="modal emergency-modal">
        <div className="emergency-head">
          <div>
            <span>
              <Icon name="alert" />
            </span>
            <div>
              <small>BREAK-GLASS PROTOCOL</small>
              <h2>Emergency patient access</h2>
            </div>
          </div>
          <button onClick={close}>
            <Icon name="x" />
          </button>
        </div>
        <div className="emergency-progress">
          {["Identify", "Verify", "Justify", "Access"].map((x, i) => (
            <div className={step >= i + 1 ? "active" : ""} key={x}>
              <span>{step > i + 1 ? <Icon name="check" size={13} /> : i + 1}</span>
              <small>{x}</small>
            </div>
          ))}
        </div>
        <div className="modal-body">
          {step === 1 && (
            <>
              <h3>Patient is unconscious or unable to consent</h3>
              <p>
                Use an available identifier to locate the patient. This action is monitored and will
                trigger an immediate security review.
              </p>
              <div className="emergency-options">
                <button onClick={() => setStep(2)}>
                  <Icon name="fingerprint" size={30} />
                  <strong>Simulated fingerprint</strong>
                  <small>Demonstration verification only</small>
                  <Icon name="chevron" />
                </button>
                <button onClick={() => setStep(2)}>
                  <Icon name="card" size={30} />
                  <strong>Scan health ID</strong>
                  <small>Card, wristband or QR code</small>
                  <Icon name="chevron" />
                </button>
                <button>
                  <Icon name="search" size={30} />
                  <strong>Demographic search</strong>
                  <small>Name, date of birth and contact</small>
                  <Icon name="chevron" />
                </button>
              </div>
            </>
          )}
          {step === 2 && (
            <div className="fingerprint-step">
              <div className={`fingerprint-scan ${scan ? "scanning" : ""}`}>
                <Icon name="fingerprint" size={92} />
                <span></span>
              </div>
              <h3>
                {scan
                  ? "Matching encrypted identity template…"
                  : "Place patient’s finger on scanner"}
              </h3>
              <p>
                This is a simulated biometric interaction for prototype demonstration. No biometric
                data is captured or processed.
              </p>
              <Pill tone="amber">SIMULATION ONLY — NOT A REAL BIOMETRIC SYSTEM</Pill>
              <Button onClick={nextScan} disabled={scan}>
                {scan ? "Verifying…" : "Simulate fingerprint verification"}
              </Button>
            </div>
          )}
          {step === 3 && (
            <>
              <div className="matched-patient emergency-match">
                <div className="avatar-lg">AY</div>
                <div>
                  <Pill>Identity matched</Pill>
                  <h3>Amina Yusuf</h3>
                  <p>NG-7284-1936-AY • O+ • Genotype AA • Penicillin allergy</p>
                </div>
              </div>
              <div className="critical-alert">
                <Icon name="alert" />
                <span>
                  <strong>Severe penicillin allergy</strong>
                  <small>Anaphylactic reaction recorded 17 August 2017</small>
                </span>
              </div>
              <label>
                <span>Emergency justification (required)</span>
                <textarea defaultValue="Patient arrived unconscious following a road traffic accident. Immediate access required to identify allergies, active conditions and current medications." />
              </label>
              <label className="checkbox">
                <input type="checkbox" defaultChecked />
                <span>
                  I confirm this access is necessary to prevent serious harm and understand it will
                  be audited.
                </span>
              </label>
            </>
          )}
          {step === 4 && (
            <div className="override-success">
              <div className="success-orbit red">
                <Icon name="lock" size={28} />
              </div>
              <Pill tone="red">Emergency override active</Pill>
              <h3>Time-limited critical record access</h3>
              <p>
                Access is restricted to emergency-critical data for 30 minutes. The citizen, Privacy
                Officer and national security team have been notified.
              </p>
              <div className="countdown">
                <span>29:42</span>
                <small>Access remaining</small>
              </div>
              <div className="critical-data">
                <div>
                  <small>Blood group</small>
                  <strong>O+</strong>
                </div>
                <div>
                  <small>Genotype</small>
                  <strong>AA</strong>
                </div>
                <div>
                  <small>Critical allergy</small>
                  <strong>Penicillin</strong>
                </div>
                <div>
                  <small>Active condition</small>
                  <strong>Asthma</strong>
                </div>
              </div>
            </div>
          )}
        </div>
        {step >= 3 && (
          <div className="modal-footer">
            <Button variant="ghost" onClick={close}>
              Cancel
            </Button>
            <Button
              variant={step === 3 ? "danger" : "primary"}
              onClick={() => (step === 3 ? setStep(4) : go("record"))}
            >
              {step === 3 ? "Activate emergency override" : "Open critical record"}{" "}
              <Icon name="arrow" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function MedicalRecord({ go }: { go: (p: Page) => void }) {
  const [tab, setTab] = useState("Timeline");
  return (
    <AppShell role="hospital" page="record" go={go}>
      <div className="record-top">
        <button onClick={() => go("hospital")}>
          <Icon name="arrow" className="flip" /> Back to patients
        </button>
        <div>
          <Pill>
            <Icon name="lock" size={12} /> Authorised access
          </Pill>
          <button>
            <Icon name="download" /> Export summary
          </button>
        </div>
      </div>
      <section className="record-identity">
        <div className="avatar-xl">AY</div>
        <div className="record-name">
          <span>VERIFIED NATIONAL HEALTH ID</span>
          <h1>Amina Yusuf</h1>
          <p>NG-7284-1936-AY • Female • 33 years • Kano State</p>
        </div>
        <div className="record-critical">
          <div>
            <span>Blood group</span>
            <strong>O+</strong>
          </div>
          <div>
            <span>Genotype</span>
            <strong>AA</strong>
          </div>
          <div className="allergy">
            <span>Critical allergy</span>
            <strong>
              <Icon name="alert" /> Penicillin
            </strong>
          </div>
          <div>
            <span>Consent expires</span>
            <strong>18 Jun 2025</strong>
          </div>
        </div>
      </section>
      <div className="record-origin">
        <Icon name="exchange" />
        <p>
          <strong>Longitudinal record connected across 5 institutions</strong>
          <span>
            Includes verified encounters from Abuja and Kano • Last reconciled today at 09:42
          </span>
        </p>
        <button>View provenance</button>
      </div>
      <div className="record-tabs">
        {[
          "Summary",
          "Timeline",
          "Conditions",
          "Medications",
          "Investigations",
          "Documents",
          "Access log",
        ].map((x) => (
          <button className={tab === x ? "active" : ""} onClick={() => setTab(x)} key={x}>
            {x}
            {x === "Access log" && <span>8</span>}
          </button>
        ))}
      </div>
      {tab === "Timeline" && (
        <div className="record-layout">
          <aside className="filter-panel">
            <h3>Filter history</h3>
            <label className="search-field">
              <Icon name="search" />
              <input placeholder="Search record" />
            </label>
            <strong>Location</strong>
            <label className="checkbox">
              <input type="checkbox" defaultChecked /> All locations
            </label>
            <label className="checkbox">
              <input type="checkbox" /> Abuja (18)
            </label>
            <label className="checkbox">
              <input type="checkbox" /> Kano (6)
            </label>
            <strong>Record type</strong>
            {["Encounters", "Laboratory", "Medications", "Imaging"].map((x) => (
              <label className="checkbox" key={x}>
                <input type="checkbox" defaultChecked /> {x}
              </label>
            ))}
          </aside>
          <section className="full-timeline">
            {timeline.map((item, i) => (
              <article key={item.title}>
                <div className="timeline-date">
                  {item.date}
                  <span></span>
                </div>
                <div className="timeline-card">
                  <div className="timeline-card-head">
                    <span>
                      <Icon name={item.icon} />
                    </span>
                    <div>
                      <Pill tone={i === 0 ? "green" : i === 3 ? "red" : "neutral"}>{item.tag}</Pill>
                      <h3>{item.title}</h3>
                      <p>
                        <Icon name="building" size={13} /> {item.place} • {item.doctor}
                      </p>
                    </div>
                    <button>
                      <Icon name="chevron" />
                    </button>
                  </div>
                  <p>{item.body}</p>
                  {i === 0 && (
                    <div className="clinical-chips">
                      <span>Condition: Asthma</span>
                      <span>Medication: Salbutamol</span>
                      <span>Follow-up: 6 months</span>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </section>
        </div>
      )}
      {tab === "Access log" && <AuditTable compact />}
      {tab !== "Timeline" && tab !== "Access log" && (
        <div className="record-placeholder">
          <Icon
            name={tab === "Investigations" ? "lab" : tab === "Medications" ? "heart" : "record"}
            size={38}
          />
          <h3>{tab}</h3>
          <p>Verified data from Amina’s connected longitudinal record.</p>
          <div className="placeholder-grid">
            <div>
              <strong>
                {tab === "Summary" ? "Mild persistent asthma" : "Current and verified"}
              </strong>
              <small>Updated 18 Mar 2025</small>
            </div>
            <div>
              <strong>No unresolved alerts</strong>
              <small>Across 5 connected institutions</small>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}

function LaboratoryDashboard({ go }: { go: (p: Page) => void }) {
  const [delivered, setDelivered] = useState(false);
  return (
    <AppShell role="laboratory" page="laboratory" go={go}>
      <PageTitle
        eyebrow="Laboratory workspace"
        title="Good morning, Halima."
        text="PrimePath Diagnostics • Kano Central"
        action={
          <Button>
            <Icon name="plus" /> New walk-in order
          </Button>
        }
      />
      <div className="stats-grid">
        <Stat
          icon="lab"
          label="Orders today"
          value="84"
          note="12 awaiting collection"
          trend="+9.4%"
        />
        <Stat icon="clock" label="Pending results" value="18" note="3 marked urgent" />
        <Stat
          icon="check"
          label="Delivered results"
          value={delivered ? "67" : "66"}
          note="Today via NDHRI"
        />
        <Stat icon="exchange" label="Connected providers" value="29" note="Across 4 states" />
      </div>
      <div className="dashboard-columns provider-cols">
        <section className="panel">
          <PanelHead
            title="Active test orders"
            text="National Health ID matched orders"
            action={
              <button>
                View all orders <Icon name="arrow" size={14} />
              </button>
            }
          />
          <div className="patient-table lab-table">
            <div className="table-head">
              <span>Order / patient</span>
              <span>Tests</span>
              <span>Priority</span>
              <span>Status</span>
              <span></span>
            </div>
            {[
              ["LAB-04821", "Amina Yusuf", "FBC + Metabolic panel", "Routine", "Ready"],
              ["LAB-04822", "Ibrahim Bello", "Lipid profile", "Routine", "Processing"],
              ["LAB-04823", "Chiamaka Nwosu", "Troponin I", "Urgent", "Review"],
              ["LAB-04824", "Tunde Ojo", "HbA1c", "Routine", "Collected"],
            ].map((r, i) => (
              <div className="table-row" key={r[0]}>
                <span className="patient-name">
                  <b>
                    {r[1]
                      .split(" ")
                      .map((x) => x[0])
                      .join("")}
                  </b>
                  <i>
                    <strong>{r[1]}</strong>
                    <small>{r[0]}</small>
                  </i>
                </span>
                <span>{r[2]}</span>
                <span>
                  <Pill tone={r[3] === "Urgent" ? "red" : "neutral"}>{r[3]}</Pill>
                </span>
                <span>
                  <Pill tone={r[4] === "Ready" ? "green" : r[4] === "Review" ? "amber" : "blue"}>
                    {r[4]}
                  </Pill>
                </span>
                {i === 0 ? (
                  <button className="deliver-button" onClick={() => setDelivered(true)}>
                    {delivered ? "Delivered" : "Deliver"}{" "}
                    <Icon name={delivered ? "check" : "arrow"} size={14} />
                  </button>
                ) : (
                  <Icon name="chevron" size={14} />
                )}
              </div>
            ))}
          </div>
        </section>
        <aside className="panel">
          <PanelHead title="Delivery integrity" text="Results distributed through NDHRI" />
          <div className="delivery-chart">
            <div className="donut">
              <strong>98.7%</strong>
              <small>On time</small>
            </div>
            <div>
              <span>
                <i></i>Delivered to provider <b>49</b>
              </span>
              <span>
                <i></i>Delivered to citizen <b>15</b>
              </span>
              <span>
                <i></i>Awaiting review <b>2</b>
              </span>
            </div>
          </div>
          <div className="secure-hint">
            <Icon name="shield" />
            <span>
              <strong>Results are digitally signed</strong>
              <small>
                Every delivery includes provenance, integrity verification and a complete access
                trail.
              </small>
            </span>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

function AdminDashboard({ go }: { go: (p: Page) => void }) {
  return (
    <AppShell role="admin" page="admin" go={go}>
      <PageTitle
        eyebrow="National operations centre"
        title="Infrastructure overview"
        text="Live, privacy-preserving network intelligence • Nigeria"
        action={
          <div className="last-live">
            <span></span> Live systems • 10:24 WAT
          </div>
        }
      />
      <div className="national-summary">
        <div>
          <span>CONNECTED CITIZENS</span>
          <strong>48.2M</strong>
          <small>+142,840 this month</small>
        </div>
        <div>
          <span>VERIFIED INSTITUTIONS</span>
          <strong>8,416</strong>
          <small>Across 36 states + FCT</small>
        </div>
        <div>
          <span>RECORD EXCHANGES TODAY</span>
          <strong>1.84M</strong>
          <small>Peak 27,420 / min</small>
        </div>
        <div>
          <span>PLATFORM AVAILABILITY</span>
          <strong>99.98%</strong>
          <small>30-day rolling</small>
        </div>
      </div>
      <div className="admin-grid">
        <section className="panel map-panel">
          <PanelHead
            title="National network activity"
            text="Connected institutions and record exchange volume"
          />
          <div className="nigeria-map">
            <div className="abstract-map"></div>
            {[
              ["Kano", "1,104 facilities", "64%", "top-[18%] left-[48%]"],
              ["FCT Abuja", "842 facilities", "52%", "top-[48%] left-[52%]"],
              ["Lagos", "1,680 facilities", "78%", "top-[70%] left-[22%]"],
              ["Rivers", "604 facilities", "44%", "top-[78%] left-[48%]"],
            ].map((x) => (
              <div className={`map-label ${x[3]}`} key={x[0]}>
                <span></span>
                <strong>{x[0]}</strong>
                <small>
                  {x[1]} • {x[2]}
                </small>
              </div>
            ))}
          </div>
          <div className="map-legend">
            <span>
              <i></i>High activity
            </span>
            <span>
              <i></i>Moderate
            </span>
            <span>
              <i></i>Expanding
            </span>
          </div>
        </section>
        <aside className="panel health-panel">
          <PanelHead title="Platform health" text="Core service status" />
          {[
            ["Identity resolution", "99.99%", "38ms"],
            ["Consent service", "100%", "42ms"],
            ["Record exchange", "99.98%", "112ms"],
            ["Audit ledger", "100%", "24ms"],
            ["Notification service", "99.94%", "184ms"],
          ].map((x) => (
            <div className="health-row" key={x[0]}>
              <span></span>
              <div>
                <strong>{x[0]}</strong>
                <small>Operational</small>
              </div>
              <b>{x[1]}</b>
              <time>{x[2]}</time>
            </div>
          ))}
          <Button variant="secondary" className="w-full">
            Open systems console
          </Button>
        </aside>
      </div>
      <div className="dashboard-columns provider-cols">
        <section className="panel">
          <PanelHead
            title="Institution onboarding"
            text="Accreditation and connection pipeline"
            action={
              <button>
                Manage institutions <Icon name="arrow" size={14} />
              </button>
            }
          />
          <div className="onboarding-funnel">
            {[
              ["Applications", "148", "100%"],
              ["License verified", "112", "76%"],
              ["Security review", "86", "58%"],
              ["Integration sandbox", "54", "36%"],
              ["Ready to activate", "28", "19%"],
            ].map((x) => (
              <div key={x[0]}>
                <span>{x[0]}</span>
                <div>
                  <i style={{ width: x[2] }}></i>
                </div>
                <strong>{x[1]}</strong>
              </div>
            ))}
          </div>
        </section>
        <section className="panel security-panel">
          <PanelHead
            title="Security & compliance"
            text="24-hour monitored events"
            action={
              <button onClick={() => go("audit")}>
                Open audit centre <Icon name="arrow" size={14} />
              </button>
            }
          />
          <div className="security-score">
            <div>
              98<small>/100</small>
            </div>
            <span>
              <strong>National trust posture</strong>
              <Pill>Strong</Pill>
            </span>
          </div>
          {[
            ["Emergency overrides", "12", "All reviewed"],
            ["Unusual access prevented", "34", "Auto-blocked"],
            ["Consent violations", "0", "No incidents"],
          ].map((x, i) => (
            <div className="security-item" key={x[0]}>
              <Icon name={i === 0 ? "alert" : i === 1 ? "shield" : "check"} />
              <span>
                <strong>{x[0]}</strong>
                <small>{x[2]}</small>
              </span>
              <b>{x[1]}</b>
            </div>
          ))}
        </section>
      </div>
    </AppShell>
  );
}

const auditRows = [
  [
    "Today, 09:42:18",
    "Dr. Chinedu Okafor",
    "Northgate Hospital, Kano",
    "Viewed clinical summary",
    "Patient consent",
    "Success",
  ],
  [
    "Today, 09:41:52",
    "NDHRI Exchange Service",
    "National infrastructure",
    "Retrieved Abuja record package",
    "Active consent",
    "Success",
  ],
  [
    "18 Mar, 14:08",
    "Dr. Chinedu Okafor",
    "Northgate Hospital, Kano",
    "Viewed longitudinal timeline",
    "Patient consent",
    "Success",
  ],
  [
    "12 Mar, 08:22",
    "Halima Bello",
    "PrimePath Diagnostics",
    "Delivered laboratory result",
    "Care relationship",
    "Success",
  ],
  [
    "04 Mar, 22:18",
    "Dr. Abdul Musa",
    "Northgate Emergency Dept.",
    "Emergency override accessed",
    "Break-glass",
    "Reviewed",
  ],
];

function AuditTable({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`panel audit-table ${compact ? "compact-audit" : ""}`}>
      <div className="table-head">
        <span>Date & time</span>
        <span>Actor</span>
        <span>Institution</span>
        <span>Action</span>
        <span>Authority</span>
        <span>Outcome</span>
      </div>
      {auditRows.map((r) => (
        <div className="table-row" key={r[0]}>
          <span>{r[0]}</span>
          <span>
            <strong>{r[1]}</strong>
          </span>
          <span>{r[2]}</span>
          <span>{r[3]}</span>
          <span>{r[4]}</span>
          <span>
            <Pill tone={r[5] === "Success" ? "green" : "amber"}>{r[5]}</Pill>
            <button>
              <Icon name="eye" size={15} />
            </button>
          </span>
        </div>
      ))}
    </div>
  );
}

function AuditDashboard({ go }: { go: (p: Page) => void }) {
  return (
    <AppShell role="admin" page="audit" go={go}>
      <PageTitle
        eyebrow="Trust & security"
        title="Audit and security centre"
        text="Immutable, end-to-end access accountability across the national network."
        action={
          <Button variant="secondary">
            <Icon name="download" /> Export audit report
          </Button>
        }
      />
      <div className="audit-alert">
        <Icon name="shield" />
        <div>
          <strong>Audit ledger integrity verified</strong>
          <p>
            All access events are cryptographically signed and append-only. Last independent
            verification: today at 09:00 WAT.
          </p>
        </div>
        <Pill>Integrity confirmed</Pill>
      </div>
      <div className="stats-grid">
        <Stat
          icon="eye"
          label="Access events today"
          value="2.41M"
          note="Across 8,416 institutions"
        />
        <Stat icon="alert" label="Emergency overrides" value="12" note="12 reviewed • 0 pending" />
        <Stat
          icon="shield"
          label="Threats prevented"
          value="34"
          note="Automated policy enforcement"
        />
        <Stat icon="clock" label="Review SLA" value="8m" note="Median response time" />
      </div>
      <div className="audit-filters">
        <label className="search-field">
          <Icon name="search" />
          <input placeholder="Search actor, institution, patient ID or event" />
        </label>
        <button>
          <Icon name="calendar" /> Last 24 hours <Icon name="chevron" size={13} />
        </button>
        <button>
          All event types <Icon name="chevron" size={13} />
        </button>
        <button>
          All outcomes <Icon name="chevron" size={13} />
        </button>
      </div>
      <AuditTable />
    </AppShell>
  );
}

function Subscription({ go }: { go: (p: Page) => void }) {
  const [annual, setAnnual] = useState(true);
  return (
    <AppShell role="hospital" page="subscription" go={go}>
      <PageTitle
        eyebrow="Institution account"
        title="Subscription & network usage"
        text="Northgate Specialist Hospital • Enterprise provider plan"
      />
      <div className="billing-hero">
        <div>
          <Pill>Active subscription</Pill>
          <h2>National Provider — Enterprise</h2>
          <p>Secure exchange access for multi-department tertiary healthcare providers.</p>
          <div>
            <strong>₦2,400,000</strong>
            <span>/ year</span>
          </div>
        </div>
        <div>
          <span>CURRENT BILLING PERIOD</span>
          <strong>01 Jan — 31 Dec 2025</strong>
          <small>Next invoice: 15 Dec 2025</small>
          <Button variant="secondary">Manage billing details</Button>
        </div>
      </div>
      <div className="usage-grid">
        <section className="panel">
          <PanelHead title="Monthly network usage" text="March 2025 • 68% of plan allowance" />
          <div className="usage-bar">
            <i></i>
          </div>
          <div className="usage-numbers">
            <strong>
              68,420 <small>exchanges used</small>
            </strong>
            <span>100,000 included</span>
          </div>
          <div className="usage-split">
            <div>
              <Icon name="download" />
              <span>
                <strong>41,280</strong>
                <small>Inbound records</small>
              </span>
            </div>
            <div>
              <Icon name="exchange" />
              <span>
                <strong>27,140</strong>
                <small>Outbound records</small>
              </span>
            </div>
          </div>
        </section>
        <aside className="panel invoice">
          <PanelHead title="Recent invoices" action={<button>View all</button>} />
          {[
            ["INV-2025-001", "Annual subscription", "₦2,400,000", "Paid"],
            ["INV-2024-012", "Overage — December", "₦84,200", "Paid"],
          ].map((x) => (
            <div key={x[0]}>
              <Icon name="record" />
              <span>
                <strong>{x[1]}</strong>
                <small>{x[0]}</small>
              </span>
              <b>{x[2]}</b>
              <Pill>{x[3]}</Pill>
            </div>
          ))}
        </aside>
      </div>
      <section className="panel plans">
        <div className="panel-head">
          <div>
            <h3>Compare institutional plans</h3>
            <p>Flexible infrastructure access for every level of care.</p>
          </div>
          <label className="billing-toggle">
            <span>Monthly</span>
            <input type="checkbox" checked={annual} onChange={() => setAnnual(!annual)} />
            <i></i>
            <span>
              Annual <b>Save 15%</b>
            </span>
          </label>
        </div>
        <div className="plan-grid">
          {[
            ["Clinic", "For primary care practices", "₦45,000", "5,000"],
            ["Provider", "For hospitals & specialist centres", "₦200,000", "100,000"],
            ["Network", "For multi-facility health groups", "Custom", "Unlimited"],
          ].map((x, i) => (
            <article className={i === 1 ? "current" : ""} key={x[0]}>
              {i === 1 && <Pill>Current plan</Pill>}
              <h3>{x[0]}</h3>
              <p>{x[1]}</p>
              <strong>
                {x[2]}
                <small>{x[2] !== "Custom" ? "/month" : ""}</small>
              </strong>
              <ul>
                <li>
                  <Icon name="check" /> {x[3]} monthly exchanges
                </li>
                <li>
                  <Icon name="check" /> FHIR API connection
                </li>
                <li>
                  <Icon name="check" /> Consent & audit services
                </li>
                <li>
                  <Icon name="check" /> {i === 0 ? "Standard" : i === 1 ? "Priority" : "Dedicated"}{" "}
                  support
                </li>
              </ul>
              <Button variant={i === 1 ? "secondary" : "primary"}>
                {i === 1 ? "Current plan" : "Select plan"}
              </Button>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>("home");
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);
  const go = (p: Page) => setPage(p);
  const screen = useMemo(() => {
    if (page === "home") return <Landing go={go} />;
    if (page === "register") return <Registration go={go} />;
    if (page === "institution-register") return <Registration go={go} institution />;
    if (page === "citizen") return <CitizenDashboard go={go} />;
    if (page === "parent") return <ParentDashboard go={go} />;
    if (page === "hospital") return <HospitalDashboard go={go} />;
    if (page === "record") return <MedicalRecord go={go} />;
    if (page === "laboratory") return <LaboratoryDashboard go={go} />;
    if (page === "admin") return <AdminDashboard go={go} />;
    if (page === "audit") return <AuditDashboard go={go} />;
    return <Subscription go={go} />;
  }, [page]);
  return (
    <>
      {screen}
      <div className="demo-label">
        <span></span> DEMO ENVIRONMENT • Fictional data
      </div>
    </>
  );
}
