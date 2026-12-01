"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Role = "Patient" | "Doctor";
type Appointment = { id: string; patient: string; doctor: string; specialty: string; date: string; time: string; status: string };
type Report = { id: string; name: string; type: string; size: number; date: string };
type Prescription = { id: string; patient: string; doctor: string; diagnosis: string; medicines: string; advice: string; date: string };
type Language = "English" | "Tamil" | "Hindi";

const doctors = [
  { name: "Dr. Ananya Sharma", specialty: "General Physician", fee: "₹400", hours: "10:00 AM – 2:00 PM" },
  { name: "Dr. Rahul Kumar", specialty: "Cardiologist", fee: "₹700", hours: "2:00 PM – 5:00 PM" },
  { name: "Dr. Priya Menon", specialty: "Dermatologist", fee: "₹500", hours: "4:00 PM – 7:00 PM" },
  { name: "Dr. Arjun Iyer", specialty: "Pediatrician", fee: "₹450", hours: "9:00 AM – 1:00 PM" }
];

const copy = {
  English: { home: "Overview", doctors: "Find Doctors", book: "Appointments", records: "Medical Reports", prescriptions: "Prescriptions", video: "Video Visit", login: "Demo Login", welcome: "Healthcare without distance.", subtitle: "A multilingual telemedicine portal connecting patients and doctors.", bookNow: "Book an appointment", services: "Your care, in one place", upcoming: "Appointments", reports: "Medical reports", rx: "Prescriptions", quick: "Quick actions", choose: "Choose a module from the sidebar to demonstrate the workflow.", name: "Patient name", doctor: "Doctor", date: "Date", time: "Time", specialty: "Specialty", confirm: "Book appointment", status: "Status", upload: "Upload medical report", createRx: "Create prescription", patient: "Patient", diagnosis: "Diagnosis / notes", medicines: "Medicines and dosage", advice: "Advice / follow-up", download: "Download prescription PDF", startVideo: "Start camera preview", stopVideo: "Stop camera", role: "Demo role", language: "Language", logout: "Exit demo", loginButton: "Enter demo", patientRole: "Patient", doctorRole: "Doctor", noAppointments: "No appointments yet. Book one to see it here.", noReports: "No reports uploaded yet.", noRx: "No prescriptions created yet.", cancel: "Cancel", search: "Search doctors or specialties", callNotice: "Camera preview only. A real remote call requires a signaling/video service and a second connected user.", demo: "DEMO MODE — Do not enter real patient data.", privacy: "Prototype data is stored in this browser only; it is not a secure medical record system." },
  Tamil: { home: "முகப்பு", doctors: "மருத்துவர்கள்", book: "சந்திப்புகள்", records: "மருத்துவ அறிக்கைகள்", prescriptions: "மருந்துச் சீட்டுகள்", video: "வீடியோ சந்திப்பு", login: "டெமோ உள்நுழைவு", welcome: "தொலைவைத் தாண்டிய மருத்துவம்.", subtitle: "நோயாளிகளையும் மருத்துவர்களையும் இணைக்கும் பல்மொழி தளம்.", bookNow: "சந்திப்பைப் பதிவு செய்க", services: "உங்கள் மருத்துவ சேவை ஒரே இடத்தில்", upcoming: "சந்திப்புகள்", reports: "மருத்துவ அறிக்கைகள்", rx: "மருந்துச் சீட்டுகள்", quick: "விரைவு செயல்கள்", choose: "செயல்முறையை விளக்க பக்கப்பட்டியில் ஒரு பகுதியைத் தேர்ந்தெடுக்கவும்.", name: "நோயாளியின் பெயர்", doctor: "மருத்துவர்", date: "தேதி", time: "நேரம்", specialty: "சிறப்புப் பிரிவு", confirm: "சந்திப்பைப் பதிவு செய்க", status: "நிலை", upload: "மருத்துவ அறிக்கையைப் பதிவேற்றவும்", createRx: "மருந்துச் சீட்டை உருவாக்கவும்", patient: "நோயாளர்", diagnosis: "நோய் கண்டறிதல் / குறிப்புகள்", medicines: "மருந்துகள் மற்றும் அளவு", advice: "ஆலோசனை / அடுத்த சந்திப்பு", download: "PDF மருந்துச் சீட்டைப் பதிவிறக்கவும்", startVideo: "கேமரா முன்னோட்டத்தைத் தொடங்கு", stopVideo: "கேமராவை நிறுத்து", role: "டெமோ பங்கு", language: "மொழி", logout: "வெளியேறு", loginButton: "டெமோவில் நுழைக", patientRole: "நோயாளர்", doctorRole: "மருத்துவர்", noAppointments: "சந்திப்புகள் இல்லை. ஒன்றைப் பதிவு செய்யவும்.", noReports: "அறிக்கைகள் பதிவேற்றப்படவில்லை.", noRx: "மருந்துச் சீட்டுகள் உருவாக்கப்படவில்லை.", cancel: "ரத்து செய்", search: "மருத்துவர் அல்லது சிறப்புப் பிரிவைத் தேடவும்", callNotice: "இது கேமரா முன்னோட்டம் மட்டுமே. உண்மையான தொலைநிலை அழைப்புக்கு வீடியோ சேவை தேவை.", demo: "டெமோ — உண்மையான நோயாளர் தகவலை உள்ளிட வேண்டாம்.", privacy: "தரவு இந்த உலாவியில் மட்டுமே; இது பாதுகாப்பான மருத்துவப் பதிவு அமைப்பு அல்ல." },
  Hindi: { home: "अवलोकन", doctors: "डॉक्टर खोजें", book: "अपॉइंटमेंट", records: "मेडिकल रिपोर्ट", prescriptions: "प्रिस्क्रिप्शन", video: "वीडियो विज़िट", login: "डेमो लॉगिन", welcome: "दूरी के बिना स्वास्थ्य सेवा।", subtitle: "मरीज़ों और डॉक्टरों को जोड़ने वाला बहुभाषी पोर्टल।", bookNow: "अपॉइंटमेंट बुक करें", services: "आपकी देखभाल, एक जगह", upcoming: "अपॉइंटमेंट", reports: "मेडिकल रिपोर्ट", rx: "प्रिस्क्रिप्शन", quick: "त्वरित कार्य", choose: "प्रक्रिया दिखाने के लिए साइडबार से मॉड्यूल चुनें।", name: "मरीज़ का नाम", doctor: "डॉक्टर", date: "तारीख", time: "समय", specialty: "विशेषज्ञता", confirm: "अपॉइंटमेंट बुक करें", status: "स्थिति", upload: "मेडिकल रिपोर्ट अपलोड करें", createRx: "प्रिस्क्रिप्शन बनाएं", patient: "मरीज़", diagnosis: "निदान / नोट्स", medicines: "दवाएं और खुराक", advice: "सलाह / फॉलो-अप", download: "प्रिस्क्रिप्शन PDF डाउनलोड करें", startVideo: "कैमरा प्रीव्यू शुरू करें", stopVideo: "कैमरा बंद करें", role: "डेमो भूमिका", language: "भाषा", logout: "डेमो से बाहर", loginButton: "डेमो में प्रवेश करें", patientRole: "मरीज़", doctorRole: "डॉक्टर", noAppointments: "अभी कोई अपॉइंटमेंट नहीं है।", noReports: "कोई रिपोर्ट अपलोड नहीं है।", noRx: "कोई प्रिस्क्रिप्शन नहीं है।", cancel: "रद्द करें", search: "डॉक्टर या विशेषज्ञता खोजें", callNotice: "यह केवल कैमरा प्रीव्यू है। वास्तविक कॉल के लिए वीडियो सेवा चाहिए।", demo: "डेमो मोड — वास्तविक मरीज़ का डेटा न डालें।", privacy: "डेटा केवल इस ब्राउज़र में है; यह सुरक्षित मेडिकल रिकॉर्ड सिस्टम नहीं है।" }
};


const patientNavItems = [
  ["home", "⌂"],
  ["doctors", "⚕"],
  ["book", "▦"],
  ["records", "▤"],
  ["prescriptions", "℞"],
  ["video", "◉"]
] as const;

const doctorNavItems = [
  ["home", "⌂"],
  ["book", "▦"],
  ["records", "▤"],
  ["prescriptions", "℞"],
  ["video", "◉"]
] as const;


export default function Home() {
  const [role, setRole] = useState<Role>("Patient");
  const [signedIn, setSignedIn] = useState(false);
  const [displayName, setDisplayName] = useState("Demo User");
  const [doctorIdentity, setDoctorIdentity] = useState(doctors[0].name);
  const [language, setLanguage] = useState<Language>("English");
  const [active, setActive] = useState("home");
  const [search, setSearch] = useState("");
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [patientName, setPatientName] = useState("Demo Patient");
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0].name);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00 AM");
  const [reportLabel, setReportLabel] = useState("");
  const [rxPatient, setRxPatient] = useState("Demo Patient");
  const [diagnosis, setDiagnosis] = useState("");
  const [medicines, setMedicines] = useState("");
  const [advice, setAdvice] = useState("");
  const [notice, setNotice] = useState("");
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const t = copy[language];

  useEffect(() => {
    try {
      setAppointments(JSON.parse(localStorage.getItem("mc_appointments") || "[]"));
      setReports(JSON.parse(localStorage.getItem("mc_reports") || "[]"));
      setPrescriptions(JSON.parse(localStorage.getItem("mc_prescriptions") || "[]"));
    } catch { /* ignore invalid demo data */ }
  }, []);

  useEffect(() => { localStorage.setItem("mc_appointments", JSON.stringify(appointments)); }, [appointments]);
  useEffect(() => { localStorage.setItem("mc_reports", JSON.stringify(reports)); }, [reports]);
  useEffect(() => { localStorage.setItem("mc_prescriptions", JSON.stringify(prescriptions)); }, [prescriptions]);

  const filteredDoctors = useMemo(() => doctors.filter(d =>
    `${d.name} ${d.specialty}`.toLowerCase().includes(search.toLowerCase())), [search]);

  function bookAppointment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = doctors.find(x => x.name === selectedDoctor);
    if (!d || !patientName.trim() || !date) return;
    setAppointments(prev => [{ id: crypto.randomUUID(), patient: patientName.trim(), doctor: d.name, specialty: d.specialty, date, time, status: "Booked" }, ...prev]);
    setNotice("Appointment booked in demo storage.");
  }

  function handleReport(file?: File) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { setNotice("Please choose a file smaller than 5 MB."); return; }
    const item = { id: crypto.randomUUID(), name: file.name, type: file.type || "Unknown file", size: file.size, date: new Date().toLocaleDateString() };
    setReports(prev => [item, ...prev]);
    setReportLabel(file.name);
    setNotice("Report listed in this browser demo. The file itself is not uploaded to a server.");
  }

  
  async function startCamera() {
    setCameraError("");

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error(
          "Camera access is unavailable. Use localhost or HTTPS."
        );
      }

      // Request camera and microphone access.
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: true,
      });

      streamRef.current = stream;
      setCameraOn(true);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "";

      setCameraError(
        message ||
          "Camera access failed. Allow camera and microphone permissions in Chrome."
      );

      streamRef.current?.getTracks().forEach((track) => {
        track.stop();
      });

      streamRef.current = null;
      setCameraOn(false);
    }
  }

  // Attach the stream after React renders the video element.
  useEffect(() => {
    if (!cameraOn || !videoRef.current || !streamRef.current) {
      return;
    }

    const video = videoRef.current;
    video.srcObject = streamRef.current;

    video.play().catch(() => {
      setCameraError(
        "Video playback failed. Refresh the page and try again."
      );
    });
  }, [cameraOn]);

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => {
      track.stop();
    });

    streamRef.current = null;

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraOn(false);
  }

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => {
        track.stop();
      });
    };
  }, []);

  function stopCamera() {
    streamRef.current?.getTracks().forEach(track => track.stop());
    streamRef.current = null;
    setCameraOn(false);
  }
  useEffect(() => () => { streamRef.current?.getTracks().forEach(track => track.stop()); }, []);

  async function downloadPrescription(rx: Prescription) {
    const { jsPDF } = await import("jspdf");
    const pdf = new jsPDF();
    pdf.setFontSize(20); pdf.text("MediConnect — Demo Prescription", 18, 20);
    pdf.setFontSize(11);
    pdf.text(`Patient: ${rx.patient}`, 18, 36);
    pdf.text(`Doctor: ${rx.doctor}`, 18, 44);
    pdf.text(`Date: ${rx.date}`, 18, 52);
    pdf.text("Diagnosis / notes:", 18, 66);
    pdf.text(pdf.splitTextToSize(rx.diagnosis || "-", 170), 18, 74);
    pdf.text("Medicines and dosage:", 18, 100);
    pdf.text(pdf.splitTextToSize(rx.medicines || "-", 170), 18, 108);
    pdf.text("Advice / follow-up:", 18, 140);
    pdf.text(pdf.splitTextToSize(rx.advice || "-", 170), 18, 148);
    pdf.setFontSize(9); pdf.text("DEMO ONLY — not a valid medical prescription.", 18, 280);
    pdf.save(`demo-prescription-${rx.id.slice(0, 6)}.pdf`);
  }

  function createPrescription(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const rx = { id: crypto.randomUUID(), patient: rxPatient, doctor: displayName.startsWith("Dr.") ? displayName : "Dr. Demo", diagnosis, medicines, advice, date: new Date().toLocaleDateString() };
    setPrescriptions(prev => [rx, ...prev]);
    setNotice("Demo prescription created. It is not a valid medical prescription.");
  }

  if (!signedIn) return (
    <main className="login-screen">
      <section className="login-card">
        <div className="logo-mark">✚</div><p className="kicker">MEDICONNECT · TELEMEDICINE</p>
        <h1>Welcome to MediConnect</h1>
        <p className="muted">Sign in to explore the student project demonstration.</p>
        <label>{t.role}</label>
        <select
          value={role}
          onChange={e => {
            const nextRole = e.target.value as Role;
            setRole(nextRole);
            if (nextRole === "Doctor") setDisplayName(doctorIdentity);
            else if (doctors.some(d => d.name === displayName)) setDisplayName("Demo Patient");
          }}
        >
          <option value="Patient">{t.patientRole}</option>
          <option value="Doctor">{t.doctorRole}</option>
        </select>
        {role === "Patient" ? (
          <>
            <label>Your display name</label>
            <input value={displayName} onChange={e => setDisplayName(e.target.value)} placeholder="Enter demo patient name" />
          </>
        ) : (
          <>
            <label>Select doctor account</label>
            <select
              value={doctorIdentity}
              onChange={e => {
                setDoctorIdentity(e.target.value);
                setDisplayName(e.target.value);
              }}
            >
              {doctors.map(d => (
                <option key={d.name} value={d.name}>{d.name} — {d.specialty}</option>
              ))}
            </select>
            <small>The selected doctor account will see appointments booked with that doctor.</small>
          </>
        )}
        <label>{t.language}</label>
        <select value={language} onChange={e => setLanguage(e.target.value as Language)}><option>English</option><option>Tamil</option><option>Hindi</option></select>
        <button className="btn primary wide" onClick={() => { setSignedIn(true); setNotice(""); }}> {t.loginButton} → </button>
        <p className="demo-warning">{t.demo}</p>
        <small>This is a role-selection demo, not real authentication.</small>
      </section>
    </main>
  );

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={e => { e.preventDefault(); setActive("home"); }}><span className="logo-mark small">✚</span><span>MediConnect<small>CARE CONNECTED</small></span></a>
        <div className="profile-mini"><div className="avatar">{role === "Doctor" ? "👨‍⚕️" : "🧑"}</div><div><b>{displayName}</b><small>{role} · Demo</small></div></div>

<nav>
  {(role === "Patient" ? patientNavItems : doctorNavItems).map(
    ([key, icon]) => (
      <button
        key={key}
        className={`nav-button ${active === key ? "active" : ""}`}
        onClick={() => {
          setActive(key);
          setNotice("");
        }}
      >
        <span>{icon}</span>
        {(t as any)[key]}
      </button>
    )
  )}
</nav>

<button
  className="nav-button"
  onClick={() => {
    stopCamera();
    setNotice("");
    setSearch("");
    setActive("home");
    setCameraError("");
    setSignedIn(false);
  }}
>
  ↪ {t.logout}
</button>
      </aside>

      <section className="main-area">
        <header className="topbar"><div><span className="muted">Patient & Doctor Portal</span><h2>{(t as any)[active] || t.home}</h2></div><div className="top-actions"><span className="live-dot">● Demo mode</span><div className="avatar">{role === "Doctor" ? "👨‍⚕️" : "🧑"}</div></div></header>
        <div className="content">
          <div className="demo-banner">⚠ {t.demo} <span>{t.privacy}</span></div>
          {notice && <div className="notice" role="status">{notice}<button onClick={() => setNotice("")}>×</button></div>}

          
{active === "home" && role === "Patient" && <>
  <section className="hero-panel">
    <div>
      <span className="kicker">YOUR HEALTH, OUR PRIORITY</span>
      <h1>{t.welcome}</h1>
      <p>{t.subtitle}</p>
      <button className="btn primary" onClick={() => setActive("book")}>
        {t.bookNow} →
      </button>
    </div>
    <div className="hero-emoji">🩺</div>
  </section>

  <div className="stats-grid">
    <Stat title={t.upcoming} value={appointments.filter(a => a.patient === displayName).length} icon="▦" />
    <Stat title={t.reports} value={reports.length} icon="▤" />
    <Stat title={t.rx} value={prescriptions.filter(rx => rx.patient === displayName).length} icon="℞" />
  </div>

  <h3 className="section-title">{t.quick}</h3>
  <div className="quick-grid">
    <Quick title={t.doctors} desc="Search specialties and select a doctor" icon="⚕" onClick={() => setActive("doctors")} />
    <Quick title={t.book} desc="Create and manage appointments" icon="▦" onClick={() => setActive("book")} />
    <Quick title={t.records} desc="Upload a medical report" icon="▤" onClick={() => setActive("records")} />
    <Quick title={t.prescriptions} desc="View and download prescriptions" icon="℞" onClick={() => setActive("prescriptions")} />
  </div>
</>}

{active === "home" && role === "Doctor" && <>
  <div className="page-intro">
    <h1>Doctor Dashboard</h1>
    <p>Welcome, {displayName}. Review appointments assigned to you.</p>
  </div>

  <div className="stats-grid">
    <Stat title="Assigned appointments" value={appointments.filter(a => a.doctor === doctorIdentity).length} icon="▦" />
    <Stat title="Patient reports" value={reports.length} icon="▤" />
    <Stat title="Prescriptions" value={prescriptions.length} icon="℞" />
  </div>

  <div className="panel">
    <h3>Assigned Appointments</h3>
    {appointments.filter(a => a.doctor === doctorIdentity).length === 0
      ? <p className="muted">No appointments assigned to you yet. Book a test appointment as a patient with {doctorIdentity}.</p>
      : appointments.filter(a => a.doctor === doctorIdentity).map(a => (
        <div className="list-row" key={a.id}>
          <div>
            <b>{a.patient}</b>
            <p>{a.date} · {a.time} · {a.status}</p>
          </div>
          <button className="btn primary" onClick={() => setActive("records")}>
            Review reports
          </button>
        </div>
      ))
    }
  </div>
</>}


          {active === "doctors" && <><div className="page-intro"><h1>{t.doctors}</h1><p>Search sample doctor profiles by name or specialty.</p></div><input className="search-input" value={search} onChange={e => setSearch(e.target.value)} placeholder={t.search}/><div className="doctor-grid">{filteredDoctors.map(d => <article className="doctor-card" key={d.name}><div className="doctor-symbol">👩‍⚕️</div><span className="tag">Sample profile</span><h3>{d.name}</h3><p>{d.specialty}</p><p className="muted">Hours: {d.hours}</p><div className="doctor-bottom"><b>{d.fee}</b><button className="btn primary" onClick={() => { setSelectedDoctor(d.name); setActive("book"); }}>Book</button></div></article>)}</div>{filteredDoctors.length === 0 && <p>No matching doctors.</p>}</>}


{active === "book" && role === "Patient" && (
  <>
    <div className="page-intro">
      <h1>{t.book}</h1>
      <p>Choose a doctor and schedule your consultation.</p>
    </div>

    <div className="two-col">
      <form
        className="panel form-panel"
        onSubmit={bookAppointment}
      >
        <h3>Appointment details</h3>

        <label>{t.name}</label>
        <input
          required
          value={patientName}
          onChange={e => setPatientName(e.target.value)}
        />

        <label>{t.doctor}</label>
        <select
          value={selectedDoctor}
          onChange={e => setSelectedDoctor(e.target.value)}
        >
          {doctors.map(d => (
            <option key={d.name} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>

        <label>{t.date}</label>
        <input
          type="date"
          required
          min={new Date().toLocaleDateString("en-CA")}
          value={date}
          onChange={e => setDate(e.target.value)}
        />

        <label>{t.time}</label>
        <select
          value={time}
          onChange={e => setTime(e.target.value)}
        >
          {[
            "09:00 AM",
            "10:00 AM",
            "11:00 AM",
            "12:00 PM",
            "02:00 PM",
            "03:00 PM",
            "04:00 PM",
            "05:00 PM"
          ].map(x => (
            <option key={x} value={x}>{x}</option>
          ))}
        </select>

        <button
          className="btn primary wide"
          type="submit"
        >
          {t.confirm}
        </button>
      </form>

      <div className="panel">
        <h3>My Appointments</h3>

        {appointments.filter(
          a => a.patient === patientName
        ).length === 0 ? (
          <p className="muted">
            {t.noAppointments}
          </p>
        ) : (
          appointments
            .filter(a => a.patient === patientName)
            .map(a => (
              <div className="list-row" key={a.id}>
                <div>
                  <b>{a.doctor}</b>
                  <p>{a.date} · {a.time}</p>
                  <span className="tag">{a.status}</span>
                </div>

                <button
                  className="btn danger"
                  onClick={() =>
                    setAppointments(prev =>
                      prev.filter(x => x.id !== a.id)
                    )
                  }
                >
                  {t.cancel}
                </button>
              </div>
            ))
        )}
      </div>
    </div>
  </>
)}

{active === "book" && role === "Doctor" && (
  <>
    <div className="page-intro">
      <h1>Doctor Appointment Dashboard</h1>
      <p>Review appointments booked by your patients.</p>
    </div>

    <div className="panel">
      <h3>Assigned Appointments</h3>

      {appointments.filter(
        a => a.doctor === doctorIdentity
      ).length === 0 ? (
        <p className="muted">
          No appointments assigned to you yet.
          Patients can book an appointment with {doctorIdentity}.
        </p>
      ) : (
        appointments
          .filter(a => a.doctor === doctorIdentity)
          .map(a => (
            <div className="list-row" key={a.id}>
              <div>
                <b>Patient: {a.patient}</b>
                <p>{a.date} · {a.time}</p>
                <span className="tag">{a.status}</span>
              </div>

              <button
                className="btn primary"
                onClick={() => setActive("records")}
              >
                Review reports
              </button>
            </div>
          ))
      )}
    </div>
  </>
)}

          {active === "records" && <><div className="page-intro"><h1>{t.records}</h1><p>Choose a PDF, image, or document up to 5 MB to demonstrate the report workflow.</p></div><div className="panel upload-panel"><div className="upload-icon">⇧</div><h3>{t.upload}</h3><p className="muted">PDF, JPG, PNG, DOC/DOCX · Maximum 5 MB</p><input type="file" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" onChange={e => handleReport(e.target.files?.[0])}/><p className="demo-warning">Prototype note: this records file metadata only. It does not upload the file to a secure server.</p></div><div className="panel"><h3>Report list</h3>{reports.length === 0 ? <p className="muted">{t.noReports}</p> : reports.map(r => <div className="list-row" key={r.id}><div><b>📄 {r.name}</b><p>{r.type} · {(r.size/1024).toFixed(1)} KB · {r.date}</p></div><button className="btn danger" onClick={() => setReports(prev => prev.filter(x => x.id !== r.id))}>Remove</button></div>)}</div></>}

          {active === "prescriptions" && <><div className="page-intro"><h1>{t.prescriptions}</h1><p>Doctor-role demo: create a sample prescription and export it as PDF.</p></div><div className="two-col"><form className="panel form-panel" onSubmit={createPrescription}><h3>{t.createRx}</h3><label>{t.patient}</label><input required value={rxPatient} onChange={e => setRxPatient(e.target.value)}/><label>{t.diagnosis}</label><textarea required rows={3} value={diagnosis} onChange={e => setDiagnosis(e.target.value)}/><label>{t.medicines}</label><textarea required rows={3} value={medicines} onChange={e => setMedicines(e.target.value)}/><label>{t.advice}</label><textarea rows={3} value={advice} onChange={e => setAdvice(e.target.value)}/><button className="btn primary wide" type="submit">{t.createRx}</button></form><div className="panel"><h3>{t.rx}</h3>{prescriptions.length === 0 ? <p className="muted">{t.noRx}</p> : prescriptions.map(rx => <div className="rx-card" key={rx.id}><span className="tag">Demo document</span><h3>{rx.patient}</h3><p>{rx.doctor} · {rx.date}</p><p><b>Diagnosis:</b> {rx.diagnosis}</p><p><b>Medicines:</b> {rx.medicines}</p><button className="btn primary" onClick={() => downloadPrescription(rx)}>{t.download}</button></div>)}</div></div></>}

          {active === "video" && <><div className="page-intro"><h1>{t.video}</h1><p>Camera and microphone permission test for the consultation workflow.</p></div><div className="video-layout"><div className="panel video-panel">{cameraOn ? <video ref={videoRef} autoPlay muted playsInline/> : <div className="video-placeholder">📹<p>Camera preview will appear here</p></div>}<div className="video-controls">{!cameraOn ? <button className="btn primary" onClick={startCamera}>{t.startVideo}</button> : <button className="btn danger" onClick={stopCamera}>{t.stopVideo}</button>}</div>{cameraError && <p className="error">{cameraError}</p>}</div><div className="panel"><h3>Consultation checklist</h3><p>✓ Select an appointment before a real consultation.</p><p>✓ Ask the user for camera and microphone permission.</p><p>✓ Use a secure video provider for remote participants.</p><p className="demo-warning">{t.callNotice}</p></div></div></>}

        </div>
        <footer className="app-footer">MediConnect · Software Engineering Lab prototype · Not for emergency care</footer>
      </section>
    </main>
  );
}

function Stat({ title, value, icon }: { title: string; value: number; icon: string }) {
  return <div className="stat-card"><span className="stat-icon">{icon}</span><div><p>{title}</p><strong>{value}</strong></div></div>;
}
function Quick({ title, desc, icon, onClick }: { title: string; desc: string; icon: string; onClick: () => void }) {
  return <button className="quick-card" onClick={onClick}><span className="stat-icon">{icon}</span><div><b>{title}</b><p>{desc}</p></div><span className="arrow">→</span></button>;
}
