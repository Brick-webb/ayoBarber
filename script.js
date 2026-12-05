// CONFIGURAZIONE BARBERIA E CREDENZIALI CEO:
const SHOP_CONFIG = {
  whatsappNumber: "393330000000", // WhatsApp della barberia (senza + né spazi)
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
    nav_shop: "Il Salone",
    nav_services: "Servizi",
    nav_gallery: "Tagli",
    nav_book: "Prenota",
    nav_contact: "Contatti",
    nav_ceo: "Area CEO",
    hero_badge: "VIA CANEPA 38 • ORISTANO",
    hero_desc: "Sfumature pulite, linee definite e cura del dettaglio nel cuore di Oristano. Scopri il salone di Stefano in Via Canepa 38, guarda dove siamo e prenota subito la tua seduta.",
    hero_where_lbl: "Dove ci trovi:",
    hero_open_maps: "Apri su Google Maps ↗",
    hero_cta_book: "Prenota Ora",
    hero_cta_shop: "Vedi Salone e Stefano",
    shop_title: "Il Salone & Stefano",
    shop_sub: "Conosci il locale da fuori, l'ambiente interno e Stefano, il parrucchiere di A-Yò Barber.",
    shop_ext_badge: "DA FUORI",
    shop_ext_title: "Ingresso in Via Canepa 38",
    shop_ext_desc: "Facile da raggiungere nel centro di Oristano. Riconosci subito l'insegna rosso-bianca di A-Yò Barber.",
    shop_int_badge: "DA DENTRO",
    shop_int_title: "Ambiente Curato & Accogliente",
    shop_int_desc: "Postazioni moderne, pulizia impeccabile e atmosfera rilassata per goderti il tuo taglio o la barba senza fretta.",
    shop_barber_badge: "IL PARRUCCHIERE",
    shop_barber_title: "Stefano",
    shop_barber_desc: "Passione per lo stile, precisione sulle sfumature e attenzione vera a ogni cliente: Stefano ascolta cosa vuoi e valorizza il tuo look.",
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
    gallery_sub: "Esempi di stili realizzati in salone da Stefano. Seguici su @ayo_barber_ per vedere gli ultimi tagli.",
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
    contact_sub: "Ti aspettiamo da Stefano in Via Canepa 38 a Oristano.",
    cnt_addr_title: "Indirizzo & Orari",
    cnt_addr_meta: "Mar–Sab: 10:00–13:00 / 16:00–20:30",
    cnt_phone_title: "Telefono / WhatsApp",
    cnt_ig_meta: "Foto tagli e novità",
    slot_free: "Libero",
    slot_pending: "In attesa",
    slot_booked: "Occupato",
    err_select_slot: "Seleziona prima un giorno valido (Mar–Sab) e un orario libero.",
    err_required: "Compila nome e telefono prima di inviare.",
    ok_submitted: "Richiesta inviata! Ora il CEO può aprirla dalla pagina Area CEO per accettarla o rifiutarla.",
    ceo_page_title: "PAGINA CEO • GESTIONE PRENOTAZIONI",
    ceo_page_sub: "Controlla gli appuntamenti richiesti, accetta o rifiuta e invia subito la notifica WhatsApp al cliente.",
    ceo_login_title: "Accesso Riservato CEO",
    ceo_login_desc: "Inserisci le credenziali del titolare per gestire le richieste di prenotazione.",
    ceo_user_lbl: "Username CEO",
    ceo_pass_lbl: "Password",
    ceo_login_btn: "Accedi alla Pagina CEO",
    ceo_hint: "Credenziali predefinite (modificabili in script.js): user ceo / pass ayobarber2026",
    ceo_logged_badge: "SESSIONE CEO ATTIVA",
    ceo_view_cal: "Vedi Calendario",
    ceo_logout: "Esci",
    ceo_bad_creds: "Credenziali CEO non valide.",
    ceo_empty: "Nessuna richiesta di prenotazione presente al momento.",
    ceo_accept: "Accetta & Invia WhatsApp",
    ceo_reject: "Rifiuta & Invia WhatsApp",
    ceo_reopen_wa: "Invia WhatsApp al cliente",
    status_pending_txt: "In attesa di approvazione",
    status_accepted_txt: "Accettata / Confermata",
    group_badge: "GRUPPO AMICI",
    people_word: "persone",
    wa_accepted_msg: (b) => `Ciao ${b.nome}! Il tuo appuntamento da A-Yò Barber (Via Canepa 38, Oristano) è stato ACCETTATO e confermato per il giorno ${b.date} alle ${b.slot}${b.people > 1 ? ` (${b.people} persone)` : ""} - Servizio: ${b.servizio}. A presto da Stefano!`,
    wa_rejected_msg: (b) => `Ciao ${b.nome}, purtroppo la richiesta di appuntamento da A-Yò Barber per il giorno ${b.date} alle ${b.slot} è stata RIFIUTATA perché l'orario non è disponibile. Puoi scegliere un altro orario sul sito o scriverci qui.`
  },
  en: {
    nav_shop: "The Shop",
    nav_services: "Services",
    nav_gallery: "Haircuts",
    nav_book: "Book",
    nav_contact: "Contact",
    nav_ceo: "CEO Area",
    hero_badge: "VIA CANEPA 38 • ORISTANO",
    hero_desc: "Clean fades, sharp line-ups, and attention to detail in Oristano. Check out Stefano's barbershop at Via Canepa 38, find us on the map, and book right away.",
    hero_where_lbl: "Find us at:",
    hero_open_maps: "Open in Google Maps ↗",
    hero_cta_book: "Book Now",
    hero_cta_shop: "See Shop & Stefano",
    shop_title: "The Shop & Stefano",
    shop_sub: "Take a look outside, step inside the barbershop, and meet Stefano, the barber at A-Yò Barber.",
    shop_ext_badge: "EXTERIOR",
    shop_ext_title: "Entrance at Via Canepa 38",
    shop_ext_desc: "Easy to find in central Oristano. Spot the red-and-white A-Yò Barber storefront right away.",
    shop_int_badge: "INTERIOR",
    shop_int_title: "Clean & Welcoming Space",
    shop_int_desc: "Modern stations, spotless hygiene, and a relaxed vibe so you can enjoy your cut or beard trim.",
    shop_barber_badge: "THE BARBER",
    shop_barber_title: "Stefano",
    shop_barber_desc: "Passionate about style, sharp fades, and genuine care for every client: Stefano listens to what you want.",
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
    gallery_sub: "Style examples crafted by Stefano. Follow @ayo_barber_ for the latest cuts.",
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
    contact_sub: "Visit Stefano at Via Canepa 38, Oristano.",
    cnt_addr_title: "Address & Hours",
    cnt_addr_meta: "Tue–Sat: 10:00–13:00 / 16:00–20:30",
    cnt_phone_title: "Phone / WhatsApp",
    cnt_ig_meta: "Haircut photos & news",
    slot_free: "Free",
    slot_pending: "Pending",
    slot_booked: "Booked",
    err_select_slot: "Please select a valid day (Tue–Sat) and an available time slot first.",
    err_required: "Please enter your name and phone number.",
    ok_submitted: "Request sent! The CEO can now open the CEO Page to accept or decline it.",
    ceo_page_title: "CEO PAGE • BOOKING MANAGEMENT",
    ceo_page_sub: "Review requested appointments, accept or decline, and send a WhatsApp notification to the client.",
    ceo_login_title: "CEO Restricted Login",
    ceo_login_desc: "Enter the owner credentials to manage booking requests.",
    ceo_user_lbl: "CEO Username",
    ceo_pass_lbl: "Password",
    ceo_login_btn: "Log in to CEO Page",
    ceo_hint: "Default credentials (editable in script.js): user ceo / pass ayobarber2026",
    ceo_logged_badge: "CEO SESSION ACTIVE",
    ceo_view_cal: "View Calendar",
    ceo_logout: "Log out",
    ceo_bad_creds: "Invalid CEO credentials.",
    ceo_empty: "No booking requests right now.",
    ceo_accept: "Accept & Send WhatsApp",
    ceo_reject: "Decline & Send WhatsApp",
    ceo_reopen_wa: "Send WhatsApp to client",
    status_pending_txt: "Pending approval",
    status_accepted_txt: "Accepted / Confirmed",
    group_badge: "FRIENDS GROUP",
    people_word: "people",
    wa_accepted_msg: (b) => `Hi ${b.nome}! Your appointment with Stefano at A-Yò Barber (Via Canepa 38, Oristano) has been ACCEPTED and confirmed for ${b.date} at ${b.slot}${b.people > 1 ? ` (${b.people} people)` : ""} - Service: ${b.servizio}. See you soon!`,
    wa_rejected_msg: (b) => `Hi ${b.nome}, unfortunately your appointment request at A-Yò Barber for ${b.date} at ${b.slot} was DECLINED because that time slot is unavailable. Feel free to pick another slot on the website or message us here.`
  },
  es: {
    nav_shop: "El Salón",
    nav_services: "Servicios",
    nav_gallery: "Cortes",
    nav_book: "Reservar",
    nav_contact: "Contacto",
    nav_ceo: "Área CEO",
    hero_badge: "VIA CANEPA 38 • ORISTANO",
    hero_desc: "Degradados limpios, líneas definidas y cuidado al detalle en Oristano. Conoce la barbería de Stefano en Via Canepa 38, mira el mapa y reserva tu cita.",
    hero_where_lbl: "Dónde estamos:",
    hero_open_maps: "Abrir en Google Maps ↗",
    hero_cta_book: "Reservar Ahora",
    hero_cta_shop: "Ver Salón y Stefano",
    shop_title: "El Salón y Stefano",
    shop_sub: "Conoce el local por fuera, el interior de la barbería y a Stefano, el peluquero de A-Yò Barber.",
    shop_ext_badge: "POR FUERA",
    shop_ext_title: "Entrada en Via Canepa 38",
    shop_ext_desc: "Fácil de encontrar en el centro de Oristano. Reconocerás al instante el rótulo rojo y blanco de A-Yò Barber.",
    shop_int_badge: "POR DENTRO",
    shop_int_title: "Ambiente Cuidado y Acogedor",
    shop_int_desc: "Puestos modernos, limpieza impecable y un ambiente relajado para disfrutar de tu corte o arreglo de barba.",
    shop_barber_badge: "EL PELUQUERO",
    shop_barber_title: "Stefano",
    shop_barber_desc: "Pasión por el estilo, precisión en los degradados y trato cercano con cada cliente: Stefano cuida tu imagen.",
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
    gallery_sub: "Ejemplos de estilos realizados por Stefano. Síguenos en @ayo_barber_.",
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
    contact_sub: "Te esperamos con Stefano en Via Canepa 38, Oristano.",
    cnt_addr_title: "Dirección y Horario",
    cnt_addr_meta: "Mar–Sáb: 10:00–13:00 / 16:00–20:30",
    cnt_phone_title: "Teléfono / WhatsApp",
    cnt_ig_meta: "Fotos de cortes y novedades",
    slot_free: "Libre",
    slot_pending: "Pendiente",
    slot_booked: "Ocupado",
    err_select_slot: "Selecciona primero un día válido (Mar–Sáb) y un horario libre.",
    err_required: "Completa tu nombre y teléfono antes de enviar.",
    ok_submitted: "¡Solicitud enviada! El CEO ya puede abrir la Página CEO para aceptarla o rechazarla.",
    ceo_page_title: "PÁGINA CEO • GESTIÓN DE RESERVAS",
    ceo_page_sub: "Revisa las citas solicitadas, acepta o rechaza y envía al instante el mensaje de WhatsApp al cliente.",
    ceo_login_title: "Acceso Privado CEO",
    ceo_login_desc: "Introduce las credenciales del CEO para gestionar las solicitudes de reserva.",
    ceo_user_lbl: "Usuario CEO",
    ceo_pass_lbl: "Contraseña",
    ceo_login_btn: "Entrar a la Página CEO",
    ceo_hint: "Credenciales por defecto (editables en script.js): usuario ceo / clave ayobarber2026",
    ceo_logged_badge: "SESIÓN CEO ACTIVA",
    ceo_view_cal: "Ver Calendario",
    ceo_logout: "Salir",
    ceo_bad_creds: "Credenciales CEO incorrectas.",
    ceo_empty: "No hay solicitudes de reserva por el momento.",
    ceo_accept: "Aceptar y Enviar WhatsApp",
    ceo_reject: "Rechazar y Enviar WhatsApp",
    ceo_reopen_wa: "Enviar WhatsApp al cliente",
    status_pending_txt: "Pendiente de aprobación",
    status_accepted_txt: "Aceptada / Confirmada",
    group_badge: "GRUPO AMIGOS",
    people_word: "personas",
    wa_accepted_msg: (b) => `¡Hola ${b.nome}! Tu cita con Stefano en A-Yò Barber (Via Canepa 38, Oristano) ha sido ACEPTADA y confirmada para el día ${b.date} a las ${b.slot}${b.people > 1 ? ` (${b.people} personas)` : ""} - Servicio: ${b.servizio}. ¡Nos vemos!`,
    wa_rejected_msg: (b) => `Hola ${b.nome}, lamentablemente tu solicitud de cita en A-Yò Barber para el día ${b.date} a las ${b.slot} ha sido RECHAZADA porque el horario no está disponible. Puedes elegir otro horario en la web o escribirnos por aquí.`
  }
};

const STORAGE_BOOKINGS_KEY = "ayo_barber_bookings_v1";
let currentLang = localStorage.getItem("ayo_lang") || "it";
let selectedSlot = "";
let isCeoLogged = sessionStorage.getItem("ayo_ceo_logged") === "true";

const themeToggle = document.getElementById("themeToggle");
const langButtons = document.querySelectorAll(".lang-btn");
const yearEl = document.getElementById("year");

const dateInput = document.getElementById("data");
const dayClosedNotice = document.getElementById("dayClosedNotice");
const slotsGrid = document.getElementById("slotsGrid");
const bookingForm = document.getElementById("bookingForm");
const personeSelect = document.getElementById("persone");
const friendsField = document.getElementById("friendsField");
const formFeedback = document.getElementById("formFeedback");
const whatsappBtn = document.getElementById("sendWhatsApp");

const ceoLoginBox = document.getElementById("ceoLoginBox");
const ceoDashboard = document.getElementById("ceoDashboard");
const ceoLoginSubmit = document.getElementById("ceoLoginSubmit");
const ceoLogoutBtn = document.getElementById("ceoLogoutBtn");
const ceoLoginError = document.getElementById("ceoLoginError");
const ceoBookingsList = document.getElementById("ceoBookingsList");
const ceoStats = document.getElementById("ceoStats");
const ceoActionBanner = document.getElementById("ceoActionBanner");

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

function normalizePhoneForWhatsApp(rawPhone) {
  let digits = (rawPhone || "").replace(/[^0-9]/g, "");
  if (!digits) return "";
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.length === 10 && digits.startsWith("3")) {
    digits = "39" + digits;
  }
  return digits;
}

function openClientWhatsApp(phone, text) {
  const cleanPhone = normalizePhoneForWhatsApp(phone);
  const url = cleanPhone
    ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
    : `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  return url;
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  if (themeToggle) themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("ayo_theme", theme);
}

if (themeToggle) {
  applyTheme(localStorage.getItem("ayo_theme") || "light");
  themeToggle.addEventListener("click", () => {
    applyTheme(document.body.classList.contains("dark-theme") ? "light" : "dark");
  });
}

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
  const dow = dt.getDay();
  return dow >= 2 && dow <= 6;
}

if (dateInput) {
  const todayStr = new Date().toISOString().split("T")[0];
  dateInput.min = todayStr;
  dateInput.value = getNextOpenDateStr();
}

function renderSlots() {
  if (!slotsGrid || !dateInput) return;
  const dict = TRANSLATIONS[currentLang];
  const dateStr = dateInput.value;
  slotsGrid.innerHTML = "";

  if (!isOpenDay(dateStr)) {
    if (dayClosedNotice) dayClosedNotice.hidden = false;
    selectedSlot = "";
    return;
  }

  if (dayClosedNotice) dayClosedNotice.hidden = true;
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
        if (formFeedback) formFeedback.textContent = "";
        renderSlots();
      });
    }

    slotsGrid.appendChild(btn);
  });
}

if (dateInput) {
  dateInput.addEventListener("change", () => {
    selectedSlot = "";
    if (formFeedback) formFeedback.textContent = "";
    renderSlots();
  });
}

if (personeSelect && friendsField) {
  personeSelect.addEventListener("change", () => {
    const count = Number(personeSelect.value);
    friendsField.hidden = count <= 1;
  });
}

if (bookingForm) {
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

    formFeedback.classList.add("success");
    formFeedback.textContent = dict.ok_submitted;
  });
}

if (whatsappBtn) {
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
      "Ciao Stefano (A-Yò Barber)! Richiesta prenotazione:",
      `• Giorno: ${dateInput.value}`,
      `• Orario: ${selectedSlot}`,
      `• Nome: ${nome}`,
      `• Telefono: ${telefono}`,
      `• Persone: ${people}${people > 1 ? " (Gruppo amici)" : ""}`,
      people > 1 && friendsNames ? `• Amici/Servizi: ${friendsNames}` : null,
      `• Servizio: ${servizio}`,
      note ? `• Note: ${note}` : null
    ].filter(Boolean);

    window.open(`https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("
"))}`, "_blank", "noopener,noreferrer");
  });
}

function updateCeoPageState() {
  if (!ceoLoginBox || !ceoDashboard) return;
  ceoLoginBox.hidden = isCeoLogged;
  ceoDashboard.hidden = !isCeoLogged;
  if (isCeoLogged) {
    renderCeoList();
  }
}

if (ceoLoginSubmit) {
  ceoLoginSubmit.addEventListener("click", () => {
    const dict = TRANSLATIONS[currentLang];
    const u = document.getElementById("ceoUser").value.trim();
    const p = document.getElementById("ceoPass").value;
    if (u === SHOP_CONFIG.ceoUsername && p === SHOP_CONFIG.ceoPassword) {
      isCeoLogged = true;
      sessionStorage.setItem("ayo_ceo_logged", "true");
      ceoLoginError.textContent = "";
      updateCeoPageState();
    } else {
      ceoLoginError.textContent = dict.ceo_bad_creds;
    }
  });
}

if (ceoLogoutBtn) {
  ceoLogoutBtn.addEventListener("click", () => {
    isCeoLogged = false;
    sessionStorage.removeItem("ayo_ceo_logged");
    updateCeoPageState();
  });
}

function renderCeoList() {
  if (!ceoBookingsList) return;
  const dict = TRANSLATIONS[currentLang];
  const allBookings = getBookings();
  const pendingCount = allBookings.filter((b) => b.status === "pending").length;
  const acceptedCount = allBookings.filter((b) => b.status === "accepted").length;

  if (ceoStats) {
    ceoStats.textContent = `In attesa: ${pendingCount} • Confermate: ${acceptedCount}`;
  }

  const sorted = [...allBookings].sort((a, b) => (a.date + a.slot).localeCompare(b.date + b.slot));
  ceoBookingsList.innerHTML = "";

  if (sorted.length === 0) {
    ceoBookingsList.innerHTML = `<p>${dict.ceo_empty}</p>`;
    return;
  }

  sorted.forEach((b) => {
    const item = document.createElement("div");
    item.className = "ceo-item";
    const isAccepted = b.status === "accepted";
    const waAcceptUrl = normalizePhoneForWhatsApp(b.telefono)
      ? `https://wa.me/${normalizePhoneForWhatsApp(b.telefono)}?text=${encodeURIComponent(dict.wa_accepted_msg(b))}`
      : `https://wa.me/?text=${encodeURIComponent(dict.wa_accepted_msg(b))}`;

    item.innerHTML = `
      <div class="ceo-item-top">
        <strong>📅 ${b.date} • ⏰ ${b.slot}</strong>
        <span class="status-pill ${isAccepted ? "status-accepted" : "status-pending"}">
          ${isAccepted ? dict.status_accepted_txt : dict.status_pending_txt}
        </span>
      </div>
      <div>
        <strong>${b.nome}</strong> • Tel: <a href="tel:${b.telefono}">${b.telefono}</a>
        ${b.people > 1 ? `<span class="group-tag">${dict.group_badge}: ${b.people} ${dict.people_word}</span>` : ""}
      </div>
      <div>${b.servizio}</div>
      ${b.friendsNames ? `<div><em>Amici: ${b.friendsNames}</em></div>` : ""}
      ${b.note ? `<div><small>Note: ${b.note}</small></div>` : ""}
      <div class="ceo-actions">
        ${!isAccepted ? `<button type="button" class="btn-small btn-accept" data-action="accept" data-id="${b.id}">${dict.ceo_accept}</button>` : `<a href="${waAcceptUrl}" target="_blank" rel="noopener noreferrer" class="wa-notify-link">${dict.ceo_reopen_wa}</a>`}
        <button type="button" class="btn-small btn-reject" data-action="reject" data-id="${b.id}">${dict.ceo_reject}</button>
      </div>
    `;

    ceoBookingsList.appendChild(item);
  });

  ceoBookingsList.querySelectorAll("button[data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const action = btn.getAttribute("data-action");
      const dictNow = TRANSLATIONS[currentLang];
      const target = getBookings().find((item) => item.id === id);
      if (!target) return;

      let updated = getBookings();
      if (action === "accept") {
        updated = updated.map((item) => (item.id === id ? { ...item, status: "accepted" } : item));
        saveBookings(updated);
        openClientWhatsApp(target.telefono, dictNow.wa_accepted_msg(target));
        if (ceoActionBanner) {
          ceoActionBanner.hidden = false;
          ceoActionBanner.textContent = `Appuntamento di ${target.nome} (${target.date} ${target.slot}) ACCETTATO. Aperta chat WhatsApp di conferma al numero ${target.telefono}.`;
        }
      } else if (action === "reject") {
        updated = updated.filter((item) => item.id !== id);
        saveBookings(updated);
        openClientWhatsApp(target.telefono, dictNow.wa_rejected_msg(target));
        if (ceoActionBanner) {
          ceoActionBanner.hidden = false;
          ceoActionBanner.textContent = `Appuntamento di ${target.nome} (${target.date} ${target.slot}) RIFIUTATO e slot liberato. Aperta chat WhatsApp di avviso al numero ${target.telefono}.`;
        }
      }

      renderCeoList();
    });
  });
}

function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "it";
  const dict = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] && typeof dict[key] === "string") el.textContent = dict[key];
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
  updateCeoPageState();
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.getAttribute("data-lang"));
  });
});

applyLanguage(currentLang);
