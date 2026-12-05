// CONFIGURAZIONE BARBERIA E CREDENZIALI CEO:
const SHOP_CONFIG = {
  whatsappNumber: "393330000000", // Formato internazionale senza + né spazi
  email: "info@ayobarber.it",
  ceoUsername: "ceo",
  ceoPassword: "ayobarber2026"
};

// Slot orari di 1 ora ciascuno dentro le fasce 10:00–13:00 e 16:00–20:30 (Mar–Sab)
const DAILY_SLOTS = [
  "10:00 - 11:00",
  "11:00 - 12:00",
  "12:00 - 13:00",
  "16:00 - 17:00",
  "17:00 - 18:00",
  "18:00 - 19:00",
  "19:00 - 20:00"
];

const TRANSLATIONS = {
  it: {
    nav_services: "Servizi",
    nav_gallery: "Tagli",
    nav_book: "Prenota",
    nav_contact: "Contatti",
    nav_ceo: "Area CEO",
    hero_badge: "VIA CANEPA 38 • ORISTANO",
    hero_desc: "Sfumature pulite, linee definite e cura del dettaglio nel cuore di Oristano. Scegli giorno, fascia oraria e servizio e prenota subito la tua seduta.",
    hero_cta_book: "Prenota Ora",
    hero_cta_cuts: "Vedi i Tagli",
    services_title: "Servizi & Listino",
    services_sub: "Prezzi ufficiali della barberia in Via Canepa 38, Oristano.",
    srv1_title: "Taglio Capelli",
    srv1_desc: "Consulenza, sfumatura (skin fade o taper), rifinitura e styling finale.",
    srv1_meta: "Slot orario: 1 ora",
    srv2_title: "Barba",
    srv2_desc: "Modellatura barba, rifinitura precisa a lama e cura finale.",
    srv2_meta: "Slot orario: 1 ora",
    srv3_title: "Taglio Capelli + Barba",
    srv3_desc: "Servizio completo taglio capelli (€15) e barba (€10) in un'unica seduta.",
    srv3_meta: "Slot orario: 1 ora",
    gallery_title: "I Nostri Tagli",
    gallery_sub: "Esempi di stili realizzati in salone. Seguici su @ayo_barber_ per vedere gli ultimi tagli.",
    cut1: "Skin Fade & Line-Up",
    cut2: "Taper Fade",
    cut3: "Crop & Texture",
    cut4: "Taglio + Barba",
    gallery_ig_btn: "Guarda tutti i tagli su Instagram @ayo_barber_",
    book_title: "Calendario Prenotazioni",
    book_sub: "Seleziona un giorno (Mar–Sab) e uno degli orari disponibili. C'è 1 posto all'ora: se vieni con i tuoi amici puoi prenotare lo stesso orario indicando quante persone siete e i loro nomi.",
    info_hours_lbl: "Orari apertura:",
    info_hours_val: "Martedì – Sabato: 10:00–13:00 e 16:00–20:30",
    info_closed_lbl: "Chiuso:",
    info_closed_val: "Domenica e Lunedì",
    info_addr_lbl: "Indirizzo:",
    leg_free: "Libero",
    leg_pending: "In attesa di conferma CEO",
    leg_booked: "Confermato / Occupato",
    lbl_date: "1. Scegli il giorno (Mar–Sab)",
    err_closed_day: "La barberia è chiusa Domenica e Lunedì. Seleziona un giorno da Martedì a Sabato.",
    lbl_slots: "2. Scegli l'orario (1 posto ogni ora)",
    lbl_name: "Il tuo nome e cognome",
    ph_name: "Es. Marco Rossi",
    lbl_phone: "Numero di telefono",
    lbl_people: "Quante persone siete?",
    opt_p1: "1 persona (solo io)",
    opt_p2: "2 persone (io + 1 amico)",
    opt_p3: "3 persone (io + 2 amici)",
    opt_p4: "4 persone (io + 3 amici)",
    opt_p5: "5 persone (gruppo amici)",
    lbl_friends: "Nomi degli amici e servizi richiesti",
    ph_friends: "Es. Luca (taglio), Andrea (taglio + barba)",
    lbl_service: "Servizio principale",
    opt_srv1: "Taglio Capelli (€15)",
    opt_srv2: "Barba (€10)",
    opt_srv3: "Taglio Capelli + Barba (€25)",
    lbl_notes: "Note aggiuntive (opzionale)",
    ph_notes: "Es. sfumatura bassa...",
    btn_submit_req: "Invia Richiesta Prenotazione",
    btn_wa: "Avvisa anche su WhatsApp",
    contact_title: "Dove Siamo & Contatti",
    contact_sub: "Ti aspettiamo in Via Canepa 38 a Oristano.",
    cnt_addr_title: "Indirizzo & Orari",
    cnt_addr_meta: "Mar–Sab: 10:00–13:00 / 16:00–20:30",
    cnt_phone_title: "Telefono / WhatsApp",
    cnt_ig_meta: "Foto tagli e novità",
    slot_free: "Libero",
    slot_pending: "In attesa",
    slot_booked: "Occupato",
    err_select_slot: "Seleziona prima un giorno valido (Mar–Sab) e un orario libero.",
    err_required: "Compila nome e telefono prima di inviare.",
    ok_submitted: "Richiesta inviata! Ora il CEO della barberia può accettarla dal pannello.",
    ceo_title: "Pannello CEO • Gestione Prenotazioni",
    ceo_login_desc: "Accedi con le credenziali CEO della barberia per accettare o rifiutare le richieste di prenotazione.",
    ceo_user_lbl: "Username CEO",
    ceo_pass_lbl: "Password",
    ceo_login_btn: "Accedi come CEO",
    ceo_hint: "Credenziali predefinite (modificabili in script.js): user ceo / pass ayobarber2026",
    ceo_logged_badge: "CONNESSO COME CEO",
    ceo_logout: "Esci",
    ceo_bad_creds: "Credenziali CEO non valide.",
    ceo_empty: "Nessuna prenotazione presente al momento.",
    ceo_accept: "Accetta richiesta",
    ceo_reject: "Rifiuta / Libera posto",
    status_pending_txt: "In attesa di approvazione",
    status_accepted_txt: "Confermata dal CEO",
    group_badge: "GRUPPO AMICI",
    people_word: "persone"
  },
  en: {
    nav_services: "Services",
    nav_gallery: "Haircuts",
    nav_book: "Book",
    nav_contact: "Contact",
    nav_ceo: "CEO Area",
    hero_badge: "VIA CANEPA 38 • ORISTANO",
    hero_desc: "Clean fades, sharp line-ups, and attention to detail in Oristano. Pick your day, hourly slot, and service to book right away.",
    hero_cta_book: "Book Now",
    hero_cta_cuts: "View Cuts",
    services_title: "Services & Prices",
    services_sub: "Official prices at Via Canepa 38, Oristano.",
    srv1_title: "Haircut",
    srv1_desc: "Consultation, skin fade or taper, scissor detailing, and styling.",
    srv1_meta: "Time slot: 1 hour",
    srv2_title: "Beard Trim",
    srv2_desc: "Beard shaping, straight-razor finish, and conditioning care.",
    srv2_meta: "Time slot: 1 hour",
    srv3_title: "Haircut + Beard",
    srv3_desc: "Full haircut (€15) and beard (€10) session in one booking.",
    srv3_meta: "Time slot: 1 hour",
    gallery_title: "Our Haircuts",
    gallery_sub: "Style examples from the shop. Follow @ayo_barber_ for the latest cuts.",
    cut1: "Skin Fade & Line-Up",
    cut2: "Taper Fade",
    cut3: "Crop & Texture",
    cut4: "Haircut + Beard",
    gallery_ig_btn: "See all cuts on Instagram @ayo_barber_",
    book_title: "Booking Calendar",
    book_sub: "Choose a day (Tue–Sat) and an available hourly slot (1 spot per hour). Coming with friends? Book the same slot and indicate total people and names.",
    info_hours_lbl: "Opening hours:",
    info_hours_val: "Tuesday – Saturday: 10:00–13:00 and 16:00–20:30",
    info_closed_lbl: "Closed:",
    info_closed_val: "Sunday and Monday",
    info_addr_lbl: "Address:",
    leg_free: "Available",
    leg_pending: "Pending CEO approval",
    leg_booked: "Confirmed / Booked",
    lbl_date: "1. Choose date (Tue–Sat)",
    err_closed_day: "The barbershop is closed on Sunday and Monday. Please pick Tuesday through Saturday.",
    lbl_slots: "2. Choose hourly slot (1 spot per hour)",
    lbl_name: "Your full name",
    ph_name: "e.g. John Smith",
    lbl_phone: "Phone number",
    lbl_people: "How many people?",
    opt_p1: "1 person (just me)",
    opt_p2: "2 people (me + 1 friend)",
    opt_p3: "3 people (me + 2 friends)",
    opt_p4: "4 people (me + 3 friends)",
    opt_p5: "5 people (group of friends)",
    lbl_friends: "Friends' names & requested services",
    ph_friends: "e.g. Luke (haircut), Andrew (haircut + beard)",
    lbl_service: "Main service",
    opt_srv1: "Haircut (€15)",
    opt_srv2: "Beard (€10)",
    opt_srv3: "Haircut + Beard (€25)",
    lbl_notes: "Additional notes (optional)",
    ph_notes: "e.g. low fade...",
    btn_submit_req: "Submit Booking Request",
    btn_wa: "Also notify on WhatsApp",
    contact_title: "Location & Contact",
    contact_sub: "Visit us at Via Canepa 38, Oristano.",
    cnt_addr_title: "Address & Hours",
    cnt_addr_meta: "Tue–Sat: 10:00–13:00 / 16:00–20:30",
    cnt_phone_title: "Phone / WhatsApp",
    cnt_ig_meta: "Haircut photos & news",
    slot_free: "Free",
    slot_pending: "Pending",
    slot_booked: "Booked",
    err_select_slot: "Please select a valid day (Tue–Sat) and an available time slot first.",
    err_required: "Please enter your name and phone number.",
    ok_submitted: "Request sent! The barbershop CEO can now accept it from the CEO dashboard.",
    ceo_title: "CEO Dashboard • Booking Requests",
    ceo_login_desc: "Log in with the barbershop CEO credentials to accept or decline booking requests.",
    ceo_user_lbl: "CEO Username",
    ceo_pass_lbl: "Password",
    ceo_login_btn: "Log in as CEO",
    ceo_hint: "Default credentials (editable in script.js): user ceo / pass ayobarber2026",
    ceo_logged_badge: "LOGGED IN AS CEO",
    ceo_logout: "Log out",
    ceo_bad_creds: "Invalid CEO credentials.",
    ceo_empty: "No bookings yet.",
    ceo_accept: "Accept request",
    ceo_reject: "Decline / Free slot",
    status_pending_txt: "Pending CEO approval",
    status_accepted_txt: "Confirmed by CEO",
    group_badge: "FRIENDS GROUP",
    people_word: "people"
  },
  es: {
    nav_services: "Servicios",
    nav_gallery: "Cortes",
    nav_book: "Reservar",
    nav_contact: "Contacto",
    nav_ceo: "Área CEO",
    hero_badge: "VIA CANEPA 38 • ORISTANO",
    hero_desc: "Degradados limpios, líneas definidas y cuidado al detalle en Oristano. Elige día, franja horaria y servicio para reservar tu cita.",
    hero_cta_book: "Reservar Ahora",
    hero_cta_cuts: "Ver Cortes",
    services_title: "Servicios y Tarifas",
    services_sub: "Precios oficiales en Via Canepa 38, Oristano.",
    srv1_title: "Corte de Pelo",
    srv1_desc: "Asesoría, degradado (skin fade o taper), acabado y peinado.",
    srv1_meta: "Franja horaria: 1 hora",
    srv2_title: "Barba",
    srv2_desc: "Arreglo de barba, perfilado a navaja y cuidado final.",
    srv2_meta: "Franja horaria: 1 hora",
    srv3_title: "Corte de Pelo + Barba",
    srv3_desc: "Servicio completo de corte (€15) y barba (€10) en una sola cita.",
    srv3_meta: "Franja horaria: 1 hora",
    gallery_title: "Nuestros Cortes",
    gallery_sub: "Ejemplos de estilos realizados en el salón. Síguenos en @ayo_barber_.",
    cut1: "Skin Fade y Line-Up",
    cut2: "Taper Fade",
    cut3: "Crop y Textura",
    cut4: "Corte + Barba",
    gallery_ig_btn: "Ver todos los cortes en Instagram @ayo_barber_",
    book_title: "Calendario de Reservas",
    book_sub: "Elige un día (Mar–Sáb) y un horario disponible (1 cupo por hora). Si vienes con amigos, reserva la misma hora indicando cuántas personas sois y sus nombres.",
    info_hours_lbl: "Horario:",
    info_hours_val: "Martes – Sábado: 10:00–13:00 y 16:00–20:30",
    info_closed_lbl: "Cerrado:",
    info_closed_val: "Domingo y Lunes",
    info_addr_lbl: "Dirección:",
    leg_free: "Libre",
    leg_pending: "Pendiente de aprobación CEO",
    leg_booked: "Confirmado / Ocupado",
    lbl_date: "1. Elige el día (Mar–Sáb)",
    err_closed_day: "La barbería cierra Domingo y Lunes. Selecciona un día de Martes a Sábado.",
    lbl_slots: "2. Elige el horario (1 cupo cada hora)",
    lbl_name: "Tu nombre y apellidos",
    ph_name: "Ej. Carlos Gómez",
    lbl_phone: "Número de teléfono",
    lbl_people: "¿Cuántas personas sois?",
    opt_p1: "1 persona (solo yo)",
    opt_p2: "2 personas (yo + 1 amigo)",
    opt_p3: "3 personas (yo + 2 amigos)",
    opt_p4: "4 personas (yo + 3 amigos)",
    opt_p5: "5 personas (grupo de amigos)",
    lbl_friends: "Nombres de los amigos y servicios",
    ph_friends: "Ej. Lucas (corte), Andrés (corte + barba)",
    lbl_service: "Servicio principal",
    opt_srv1: "Corte de Pelo (€15)",
    opt_srv2: "Barba (€10)",
    opt_srv3: "Corte de Pelo + Barba (€25)",
    lbl_notes: "Notas adicionales (opcional)",
    ph_notes: "Ej. degradado bajo...",
    btn_submit_req: "Enviar Solicitud de Reserva",
    btn_wa: "Avisar también por WhatsApp",
    contact_title: "Ubicación y Contacto",
    contact_sub: "Te esperamos en Via Canepa 38, Oristano.",
    cnt_addr_title: "Dirección y Horario",
    cnt_addr_meta: "Mar–Sáb: 10:00–13:00 / 16:00–20:30",
    cnt_phone_title: "Teléfono / WhatsApp",
    cnt_ig_meta: "Fotos de cortes y novedades",
    slot_free: "Libre",
    slot_pending: "Pendiente",
    slot_booked: "Ocupado",
    err_select_slot: "Selecciona primero un día válido (Mar–Sáb) y un horario libre.",
    err_required: "Completa tu nombre y teléfono antes de enviar.",
    ok_submitted: "¡Solicitud enviada! El CEO de la barbería ya puede aceptarla desde su panel.",
    ceo_title: "Panel CEO • Gestión de Reservas",
    ceo_login_desc: "Inicia sesión con las credenciales CEO para aceptar o rechazar solicitudes de reserva.",
    ceo_user_lbl: "Usuario CEO",
    ceo_pass_lbl: "Contraseña",
    ceo_login_btn: "Entrar como CEO",
    ceo_hint: "Credenciales por defecto (editables en script.js): usuario ceo / clave ayobarber2026",
    ceo_logged_badge: "CONECTADO COMO CEO",
    ceo_logout: "Salir",
    ceo_bad_creds: "Credenciales CEO incorrectas.",
    ceo_empty: "No hay reservas por el momento.",
    ceo_accept: "Aceptar solicitud",
    ceo_reject: "Rechazar / Liberar cupo",
    status_pending_txt: "Pendiente de aprobación",
    status_accepted_txt: "Confirmada por CEO",
    group_badge: "GRUPO AMIGOS",
    people_word: "personas"
  }
};

const STORAGE_BOOKINGS_KEY = "ayo_barber_bookings_v1";
let currentLang = localStorage.getItem("ayo_lang") || "it";
let selectedSlot = "";
let isCeoLogged = sessionStorage.getItem("ayo_ceo_logged") === "true";

// DOM Elements
const dateInput = document.getElementById("data");
const dayClosedNotice = document.getElementById("dayClosedNotice");
const slotsGrid = document.getElementById("slotsGrid");
const bookingForm = document.getElementById("bookingForm");
const personeSelect = document.getElementById("persone");
const friendsField = document.getElementById("friendsField");
const formFeedback = document.getElementById("formFeedback");
const whatsappBtn = document.getElementById("sendWhatsApp");
const themeToggle = document.getElementById("themeToggle");
const langButtons = document.querySelectorAll(".lang-btn");
const yearEl = document.getElementById("year");

// CEO Modal Elements
const ceoModal = document.getElementById("ceoModal");
const openCeoBtn = document.getElementById("openCeoBtn");
const closeCeoBtn = document.getElementById("closeCeoBtn");
const ceoLoginBox = document.getElementById("ceoLoginBox");
const ceoDashboard = document.getElementById("ceoDashboard");
const ceoLoginSubmit = document.getElementById("ceoLoginSubmit");
const ceoLogoutBtn = document.getElementById("ceoLogoutBtn");
const ceoLoginError = document.getElementById("ceoLoginError");
const ceoBookingsList = document.getElementById("ceoBookingsList");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

function getBookings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_BOOKINGS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveBookings(list) {
  localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(list));
}

// Find next open day (Tue=2 .. Sat=6)
function getNextOpenDateStr() {
  const d = new Date();
  while (d.getDay() === 0 || d.getDay() === 1) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split("T")[0];
}

function isOpenDay(dateStr) {
  if (!dateStr) return false;
  const [y, m, day] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, day);
  const dow = dt.getDay(); // 0=Sun, 1=Mon, 2=Tue..6=Sat
  return dow >= 2 && dow <= 6;
}

if (dateInput) {
  const todayStr = new Date().toISOString().split("T")[0];
  dateInput.min = todayStr;
  dateInput.value = getNextOpenDateStr();
}

// Theme
function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("ayo_theme", theme);
}

applyTheme(localStorage.getItem("ayo_theme") || "light");
themeToggle.addEventListener("click", () => {
  applyTheme(document.body.classList.contains("dark-theme") ? "light" : "dark");
});

// Render hourly slots for selected date
function renderSlots() {
  const dict = TRANSLATIONS[currentLang];
  const dateStr = dateInput.value;
  slotsGrid.innerHTML = "";

  if (!isOpenDay(dateStr)) {
    dayClosedNotice.hidden = false;
    selectedSlot = "";
    return;
  }

  dayClosedNotice.hidden = true;
  const bookings = getBookings().filter((b) => b.date === dateStr && b.status !== "rejected");

  DAILY_SLOTS.forEach((slot) => {
    const existing = bookings.find((b) => b.slot === slot);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "slot-btn";

    if (existing) {
      const isAccepted = existing.status === "accepted";
      btn.classList.add(isAccepted ? "booked" : "pending");
      btn.disabled = true;
      const statusLabel = isAccepted ? dict.slot_booked : dict.slot_pending;
      const groupBadge = existing.people > 1 ? ` (${existing.people}p)` : "";
      btn.innerHTML = `<span>${slot}</span><small>${statusLabel}${groupBadge}</small>`;
      if (selectedSlot === slot) selectedSlot = "";
    } else {
      btn.classList.add("free");
      if (selectedSlot === slot) btn.classList.add("selected");
      btn.innerHTML = `<span>${slot}</span><small>${dict.slot_free}</small>`;
      btn.addEventListener("click", () => {
        selectedSlot = slot;
        formFeedback.textContent = "";
        renderSlots();
      });
    }

    slotsGrid.appendChild(btn);
  });
}

dateInput.addEventListener("change", () => {
  selectedSlot = "";
  formFeedback.textContent = "";
  renderSlots();
});

// Show friends input if > 1 person
personeSelect.addEventListener("change", () => {
  const count = Number(personeSelect.value);
  friendsField.hidden = count <= 1;
});

// Submit booking request
bookingForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const dict = TRANSLATIONS[currentLang];
  formFeedback.classList.remove("success");

  if (!isOpenDay(dateInput.value) || !selectedSlot) {
    formFeedback.textContent = dict.err_select_slot;
    return;
  }

  const nome = document.getElementById("nome").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  if (!nome || !telefono) {
    formFeedback.textContent = dict.err_required;
    return;
  }

  const people = Number(personeSelect.value) || 1;
  const friendsNames = document.getElementById("amiciNomi").value.trim();
  const servizio = document.getElementById("servizio").value;
  const note = document.getElementById("note").value.trim();

  // Double check slot is still free
  const bookings = getBookings();
  if (bookings.some((b) => b.date === dateInput.value && b.slot === selectedSlot && b.status !== "rejected")) {
    formFeedback.textContent = dict.err_select_slot;
    renderSlots();
    return;
  }

  const newBooking = {
    id: Date.now().toString(),
    date: dateInput.value,
    slot: selectedSlot,
    nome,
    telefono,
    people,
    friendsNames: people > 1 ? friendsNames : "",
    servizio,
    note,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  bookings.push(newBooking);
  saveBookings(bookings);

  selectedSlot = "";
  bookingForm.reset();
  friendsField.hidden = true;
  renderSlots();
  renderCeoList();

  formFeedback.classList.add("success");
  formFeedback.textContent = dict.ok_submitted;
});

// Optional WhatsApp notification
whatsappBtn.addEventListener("click", () => {
  const dict = TRANSLATIONS[currentLang];
  const nome = document.getElementById("nome").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const people = Number(personeSelect.value) || 1;
  const friendsNames = document.getElementById("amiciNomi").value.trim();
  const servizio = document.getElementById("servizio").value;
  const note = document.getElementById("note").value.trim();

  if (!isOpenDay(dateInput.value) || !selectedSlot) {
    formFeedback.classList.remove("success");
    formFeedback.textContent = dict.err_select_slot;
    return;
  }
  if (!nome || !telefono) {
    formFeedback.classList.remove("success");
    formFeedback.textContent = dict.err_required;
    return;
  }

  const lines = [
    "Ciao A-Yò Barber! Richiesta prenotazione:",
    `• Giorno: ${dateInput.value}`,
    `• Orario: ${selectedSlot}`,
    `• Nome: ${nome}`,
    `• Telefono: ${telefono}`,
    `• Persone: ${people}${people > 1 ? " (Gruppo amici)" : ""}`,
    people > 1 && friendsNames ? `• Amici/Servizi: ${friendsNames}` : null,
    `• Servizio: ${servizio}`,
    note ? `• Note: ${note}` : null
  ].filter(Boolean);

  window.open(`https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
});

// CEO Modal & Approval System
function updateCeoModalState() {
  ceoLoginBox.hidden = isCeoLogged;
  ceoDashboard.hidden = !isCeoLogged;
  if (isCeoLogged) {
    renderCeoList();
  }
}

openCeoBtn.addEventListener("click", () => {
  ceoModal.hidden = false;
  ceoLoginError.textContent = "";
  updateCeoModalState();
});

closeCeoBtn.addEventListener("click", () => {
  ceoModal.hidden = true;
});

ceoModal.addEventListener("click", (e) => {
  if (e.target === ceoModal) ceoModal.hidden = true;
});

ceoLoginSubmit.addEventListener("click", () => {
  const dict = TRANSLATIONS[currentLang];
  const u = document.getElementById("ceoUser").value.trim();
  const p = document.getElementById("ceoPass").value;
  if (u === SHOP_CONFIG.ceoUsername && p === SHOP_CONFIG.ceoPassword) {
    isCeoLogged = true;
    sessionStorage.setItem("ayo_ceo_logged", "true");
    ceoLoginError.textContent = "";
    updateCeoModalState();
  } else {
    ceoLoginError.textContent = dict.ceo_bad_creds;
  }
});

ceoLogoutBtn.addEventListener("click", () => {
  isCeoLogged = false;
  sessionStorage.removeItem("ayo_ceo_logged");
  updateCeoModalState();
});

function renderCeoList() {
  const dict = TRANSLATIONS[currentLang];
  const bookings = getBookings().sort((a, b) => (a.date + a.slot).localeCompare(b.date + b.slot));
  ceoBookingsList.innerHTML = "";

  if (bookings.length === 0) {
    ceoBookingsList.innerHTML = `<p>${dict.ceo_empty}</p>`;
    return;
  }

  bookings.forEach((b) => {
    const item = document.createElement("div");
    item.className = "ceo-item";
    const isAccepted = b.status === "accepted";

    item.innerHTML = `
      <div class="ceo-item-top">
        <strong>📅 ${b.date} • ⏰ ${b.slot}</strong>
        <span class="status-pill ${isAccepted ? "status-accepted" : "status-pending"}">
          ${isAccepted ? dict.status_accepted_txt : dict.status_pending_txt}
        </span>
      </div>
      <div>
        <strong>${b.nome}</strong> (${b.telefono})
        ${b.people > 1 ? `<span class="group-tag">${dict.group_badge}: ${b.people} ${dict.people_word}</span>` : ""}
      </div>
      <div>${b.servizio}</div>
      ${b.friendsNames ? `<div><em>Amici: ${b.friendsNames}</em></div>` : ""}
      ${b.note ? `<div><small>Note: ${b.note}</small></div>` : ""}
      <div class="ceo-actions">
        ${!isAccepted ? `<button type="button" class="btn-small btn-accept" data-action="accept" data-id="${b.id}">${dict.ceo_accept}</button>` : ""}
        <button type="button" class="btn-small btn-reject" data-action="reject" data-id="${b.id}">${dict.ceo_reject}</button>
      </div>
    `;

    ceoBookingsList.appendChild(item);
  });

  ceoBookingsList.querySelectorAll("button[data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const action = btn.getAttribute("data-action");
      let list = getBookings();
      if (action === "accept") {
        list = list.map((item) => (item.id === id ? { ...item, status: "accepted" } : item));
      } else if (action === "reject") {
        list = list.filter((item) => item.id !== id);
      }
      saveBookings(list);
      renderCeoList();
      renderSlots();
    });
  });
}

// Language switching
function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "it";
  const dict = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
  });

  localStorage.setItem("ayo_lang", currentLang);
  renderSlots();
  if (isCeoLogged) renderCeoList();
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.getAttribute("data-lang"));
  });
});

applyLanguage(currentLang);
