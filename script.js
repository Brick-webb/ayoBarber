const SHOP_WHATSAPP = "393298930339";

const CEO_EMAIL = "ceo@ayobarber.it";
// Solo l'hash SHA-256 della password ("ayo-barber::" + password): la password non è più leggibile nel sorgente.
// ATTENZIONE: senza un backend questa resta una protezione debole (vedi note di consegna).
const CEO_PASS_HASH = "e4323cd04bb164a51be197d0cb8dea79b3817db659a4f560364175589aa81146";
const CEO_NAME = "Stefano (CEO)";
const PASS_SALT = "ayo-barber::";

const STORAGE_KEY = "ayo_barber_bookings_v2";
const USERS_KEY = "ayo_barber_users_v1";
const CURRENT_USER_KEY = "ayo_barber_current_user_v2";
const LANG_KEY = "ayo_barber_lang_v1";
const THEME_KEY = "ayo_barber_theme_v1";

const TIME_SLOTS = [
  "10:00", "11:00", "12:00",
  "16:00", "17:00", "18:00", "19:00", "20:00"
];

const TRANSLATIONS = {
  it: {
    nav_shop: "Il Salone",
    nav_services: "Servizi",
    nav_gallery: "Tagli",
    nav_book: "Prenota",
    nav_contact: "Contatti",
    nav_account: "Accedi / Registrati",
    nav_my_account: "Account ({name})",
    nav_ceo_account: "Pannello CEO",
    mbb_book: "Prenota Ora",
    mbb_map: "Mappa",
    mbb_account: "Account",
    mbb_home: "Sito",
    hero_badge: "VIA CANEPA 38 • ORISTANO",
    hero_desc: "Sfumature pulite, linee definite e cura del dettaglio nel cuore di Oristano. Scopri il salone di Stefano in Via Canepa 38, guarda dove siamo e prenota subito la tua seduta da telefono o PC.",
    hero_where_lbl: "Dove ci trovi:",
    hero_open_maps: "Apri su Google Maps ↗",
    hero_cta_book: "Prenota Ora",
    hero_cta_account: "Crea Account / Accedi",
    hero_cta_profile: "Il Mio Profilo",
    hero_cta_ceo: "Gestisci Prenotazioni",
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
    book_sub: "Seleziona un giorno (Mar–Sab) e uno degli orari disponibili. Ogni ora c'è un solo posto: una prenotazione vale per una persona.",
    info_hours_lbl: "Orari apertura:",
    info_hours_val: "Martedì – Sabato: 10:00–13:00 e 16:00–20:30",
    info_closed_lbl: "Chiuso:",
    info_closed_val: "Domenica e Lunedì",
    info_addr_lbl: "Indirizzo:",
    leg_free: "Libero",
    leg_pending: "In attesa di conferma",
    leg_booked: "Confermato / Occupato",
    lbl_date: "1. Scegli il giorno (Mar–Sab)",
    err_closed_day: "La barberia è chiusa Domenica e Lunedì. Seleziona un giorno da Martedì a Sabato.",
    lbl_slots: "2. Scegli l'orario (1 posto ogni ora)",
    slot_none_selected: "Orario selezionato: nessuno (clicca su un orario libero)",
    slot_selected_prefix: "Orario selezionato:",
    slot_free: "Libero",
    slot_pending: "In attesa",
    slot_booked: "Occupato",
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
    lbl_service: "Servizio",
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
    booking_guest_notice: "Vuoi salvare e seguire le tue prenotazioni?",
    booking_guest_link: "Accedi o Registrati",
    booking_logged_notice: "Stai prenotando come {name} ({email})",
    booking_logged_link: "Vai al tuo profilo",
    acc_page_title: "AREA ACCOUNT A-YÒ BARBER",
    acc_page_sub: "Accedi al tuo profilo o registrati per gestire le prenotazioni da Stefano.",
    ceo_heading_title: "GESTIONE PRENOTAZIONI • CEO",
    ceo_heading_sub: "Controlla gli appuntamenti richiesti, accetta o rifiuta e invia subito la notifica WhatsApp al cliente.",
    acc_tab_login: "Accedi",
    acc_tab_register: "Registrati",
    acc_login_title: "Accedi al tuo Account",
    acc_login_desc: "Inserisci email e password per entrare nella tua area personale.",
    acc_reg_title: "Crea un Nuovo Account",
    acc_reg_desc: "Registrati gratuitamente per prenotare più velocemente e seguire i tuoi appuntamenti.",
    acc_name_lbl: "Nome e Cognome",
    acc_email_lbl: "Email",
    acc_phone_lbl: "Numero di Telefono",
    acc_pass_lbl: "Password",
    acc_pass2_lbl: "Conferma Password",
    acc_login_btn: "Accedi",
    acc_reg_btn: "Completa Registrazione",
    acc_logged_badge: "ACCOUNT CLIENTE",
    acc_book_now_btn: "+ Nuova Prenotazione",
    acc_logout_btn: "Esci dall'Account",
    acc_bookings_count_lbl: "Le tue prenotazioni",
    acc_my_bookings_title: "I Miei Appuntamenti",
    acc_no_bookings: "Non hai ancora effettuato nessuna prenotazione con questo account.",
    acc_cancel_booking: "Annulla",
    err_reg_fields: "Compila tutti i campi per creare l'account.",
    err_reg_pass_short: "La password deve avere almeno 6 caratteri.",
    err_reg_pass_match: "Le due password non coincidono.",
    err_reg_exists: "Esiste già un account registrato con questa email. Fai l'accesso.",
    err_reg_reserved: "Questa email è riservata all'amministrazione.",
    msg_reg_ok: "Registrazione completata! Accesso effettuato.",
    err_login_invalid: "Email o password non corretti.",
    ceo_logged_badge: "PANNELLO CEO • STEFANO",
    ceo_view_cal: "Vedi Calendario",
    err_pick_date_slot: "Seleziona prima un giorno aperto (Mar–Sab) e un orario libero.",
    err_fill_fields: "Compila nome e telefono per inviare la richiesta.",
    err_slot_taken: "Questo orario non è più libero per la data scelta.",
    msg_req_sent: "Richiesta inviata per il {date} alle {time}! Riceverai conferma a breve.",
    msg_wa_opened: "WhatsApp aperto con il riepilogo della prenotazione.",
    ceo_no_bookings: "Nessuna prenotazione presente al momento.",
    ceo_accept: "Accetta",
    ceo_reject: "Rifiuta",
    ceo_wa_client: "Notifica WhatsApp Cliente",
    ceo_delete: "Elimina",
    ceo_status_pending: "In attesa",
    ceo_status_confirmed: "Confermato",
    ceo_status_rejected: "Rifiutato",
    ceo_stats_txt: "Totale: {total} • In attesa: {pending} • Confermati: {confirmed}",
    ceo_banner_confirmed: "Prenotazione CONFERMATA per {name} ({date} ore {time}). Puoi inviare la notifica WhatsApp al cliente.",
    ceo_banner_rejected: "Prenotazione RIFIUTATA per {name} ({date} ore {time}). Puoi inviare la notifica WhatsApp al cliente.",
    ceo_banner_deleted: "Prenotazione eliminata dall'archivio."
  },
  en: {
    nav_shop: "The Shop",
    nav_services: "Services",
    nav_gallery: "Cuts",
    nav_book: "Book Now",
    nav_contact: "Contact",
    nav_account: "Log In / Register",
    nav_my_account: "Account ({name})",
    nav_ceo_account: "CEO Panel",
    mbb_book: "Book Now",
    mbb_map: "Map",
    mbb_account: "Account",
    mbb_home: "Site",
    hero_badge: "VIA CANEPA 38 • ORISTANO",
    hero_desc: "Clean fades, sharp line-ups and real attention to detail in Oristano. Discover Stefano's barbershop at Via Canepa 38, check our location and book your spot from phone or PC.",
    hero_where_lbl: "Find us at:",
    hero_open_maps: "Open in Google Maps ↗",
    hero_cta_book: "Book Now",
    hero_cta_account: "Create Account / Log In",
    hero_cta_profile: "My Profile",
    hero_cta_ceo: "Manage Bookings",
    shop_title: "The Shop & Stefano",
    shop_sub: "See the storefront from outside, the interior vibe and Stefano, the barber at A-Yò Barber.",
    shop_ext_badge: "OUTSIDE",
    shop_ext_title: "Entrance at Via Canepa 38",
    shop_ext_desc: "Easy to reach in central Oristano. Spot the red-and-white A-Yò Barber sign right away.",
    shop_int_badge: "INSIDE",
    shop_int_title: "Clean & Welcoming Space",
    shop_int_desc: "Modern stations, spotless hygiene and a relaxed vibe so you can enjoy your cut or beard without rush.",
    shop_barber_badge: "THE BARBER",
    shop_barber_title: "Stefano",
    shop_barber_desc: "Passion for style, precision on fades and genuine care for every client: Stefano listens to what you want and elevates your look.",
    services_title: "Services & Prices",
    services_sub: "Official prices at Via Canepa 38, Oristano.",
    srv1_title: "Haircut",
    srv1_desc: "Consultation, fade (skin fade or taper), line-up and styling.",
    srv1_meta: "Time slot: 1 hour",
    srv2_title: "Beard Trim",
    srv2_desc: "Beard shaping, razor-sharp detailing and finishing care.",
    srv2_meta: "Time slot: 1 hour",
    srv3_title: "Haircut + Beard",
    srv3_desc: "Complete haircut (€15) and beard (€10) service in one session.",
    srv3_meta: "Time slot: 1 hour",
    gallery_title: "Our Cuts",
    gallery_sub: "Examples of cuts by Stefano in the shop. Follow @ayo_barber_ for the latest styles.",
    cut1: "Skin Fade & Line-Up",
    cut2: "Taper Fade",
    cut3: "Crop & Texture",
    cut4: "Haircut + Beard",
    gallery_ig_btn: "See all cuts on Instagram @ayo_barber_",
    book_title: "Booking Calendar",
    book_sub: "Pick a day (Tue–Sat) and an available time slot. There is one spot per hour: each booking is for one person.",
    info_hours_lbl: "Opening hours:",
    info_hours_val: "Tuesday – Saturday: 10:00–13:00 and 16:00–20:30",
    info_closed_lbl: "Closed:",
    info_closed_val: "Sunday and Monday",
    info_addr_lbl: "Address:",
    leg_free: "Available",
    leg_pending: "Pending approval",
    leg_booked: "Confirmed / Taken",
    lbl_date: "1. Choose a day (Tue–Sat)",
    err_closed_day: "The shop is closed on Sunday and Monday. Please choose Tuesday to Saturday.",
    lbl_slots: "2. Choose a time slot (1 slot per hour)",
    slot_none_selected: "Selected time: none (click an available slot)",
    slot_selected_prefix: "Selected time:",
    slot_free: "Free",
    slot_pending: "Pending",
    slot_booked: "Booked",
    lbl_name: "Your full name",
    ph_name: "e.g. Marco Rossi",
    lbl_phone: "Phone number",
    lbl_people: "How many people?",
    opt_p1: "1 person (just me)",
    opt_p2: "2 people (me + 1 friend)",
    opt_p3: "3 people (me + 2 friends)",
    opt_p4: "4 people (me + 3 friends)",
    opt_p5: "5 people (group of friends)",
    lbl_friends: "Friends' names and requested services",
    ph_friends: "e.g. Luca (haircut), Andrea (haircut + beard)",
    lbl_service: "Service",
    opt_srv1: "Haircut (€15)",
    opt_srv2: "Beard Trim (€10)",
    opt_srv3: "Haircut + Beard (€25)",
    lbl_notes: "Extra notes (optional)",
    ph_notes: "e.g. low skin fade...",
    btn_submit_req: "Send Booking Request",
    btn_wa: "Also Notify via WhatsApp",
    contact_title: "Location & Contact",
    contact_sub: "We're waiting for you with Stefano at Via Canepa 38, Oristano.",
    cnt_addr_title: "Address & Hours",
    cnt_addr_meta: "Tue–Sat: 10:00–13:00 / 16:00–20:30",
    cnt_phone_title: "Phone / WhatsApp",
    cnt_ig_meta: "Cuts & news",
    booking_guest_notice: "Want to save and track your bookings?",
    booking_guest_link: "Log In or Register",
    booking_logged_notice: "Booking as {name} ({email})",
    booking_logged_link: "Go to your profile",
    acc_page_title: "A-YÒ BARBER ACCOUNT AREA",
    acc_page_sub: "Log in to your profile or register to manage your bookings with Stefano.",
    ceo_heading_title: "BOOKING MANAGEMENT • CEO",
    ceo_heading_sub: "Review requested appointments, accept or reject, and send instant WhatsApp updates to the client.",
    acc_tab_login: "Log In",
    acc_tab_register: "Register",
    acc_login_title: "Log In to Your Account",
    acc_login_desc: "Enter your email and password to access your personal area.",
    acc_reg_title: "Create a New Account",
    acc_reg_desc: "Register for free to book faster and track your appointments.",
    acc_name_lbl: "Full Name",
    acc_email_lbl: "Email",
    acc_phone_lbl: "Phone Number",
    acc_pass_lbl: "Password",
    acc_pass2_lbl: "Confirm Password",
    acc_login_btn: "Log In",
    acc_reg_btn: "Complete Registration",
    acc_logged_badge: "CLIENT ACCOUNT",
    acc_book_now_btn: "+ New Booking",
    acc_logout_btn: "Log Out",
    acc_bookings_count_lbl: "Your bookings",
    acc_my_bookings_title: "My Appointments",
    acc_no_bookings: "You haven't made any bookings with this account yet.",
    acc_cancel_booking: "Cancel",
    err_reg_fields: "Please fill in all fields to create your account.",
    err_reg_pass_short: "Password must be at least 6 characters long.",
    err_reg_pass_match: "Passwords do not match.",
    err_reg_exists: "An account with this email already exists. Please log in.",
    err_reg_reserved: "This email is reserved for administration.",
    msg_reg_ok: "Registration complete! You are now logged in.",
    err_login_invalid: "Incorrect email or password.",
    ceo_logged_badge: "CEO PANEL • STEFANO",
    ceo_view_cal: "View Calendar",
    err_pick_date_slot: "Please select an open day (Tue–Sat) and an available time slot first.",
    err_fill_fields: "Please fill in your name and phone number.",
    err_slot_taken: "This time slot is no longer available for the chosen date.",
    msg_req_sent: "Request sent for {date} at {time}! You will receive confirmation shortly.",
    msg_wa_opened: "WhatsApp opened with your booking summary.",
    ceo_no_bookings: "No bookings yet.",
    ceo_accept: "Accept",
    ceo_reject: "Reject",
    ceo_wa_client: "Notify Client on WhatsApp",
    ceo_delete: "Delete",
    ceo_status_pending: "Pending",
    ceo_status_confirmed: "Confirmed",
    ceo_status_rejected: "Rejected",
    ceo_stats_txt: "Total: {total} • Pending: {pending} • Confirmed: {confirmed}",
    ceo_banner_confirmed: "Booking CONFIRMED for {name} ({date} at {time}). You can notify the client via WhatsApp.",
    ceo_banner_rejected: "Booking REJECTED for {name} ({date} at {time}). You can notify the client via WhatsApp.",
    ceo_banner_deleted: "Booking removed from archive."
  },
  es: {
    nav_shop: "La Barbería",
    nav_services: "Servicios",
    nav_gallery: "Cortes",
    nav_book: "Reservar",
    nav_contact: "Contacto",
    nav_account: "Entrar / Registrarse",
    nav_my_account: "Cuenta ({name})",
    nav_ceo_account: "Panel CEO",
    mbb_book: "Reservar",
    mbb_map: "Mapa",
    mbb_account: "Cuenta",
    mbb_home: "Inicio",
    hero_badge: "VIA CANEPA 38 • ORISTANO",
    hero_desc: "Degradados limpios, líneas definidas y detalle real en Oristano. Conoce la barbería de Stefano en Via Canepa 38, mira nuestra ubicación y reserva tu cita desde móvil o PC.",
    hero_where_lbl: "Encuéntranos en:",
    hero_open_maps: "Abrir en Google Maps ↗",
    hero_cta_book: "Reservar Ahora",
    hero_cta_account: "Crear Cuenta / Entrar",
    hero_cta_profile: "Mi Perfil",
    hero_cta_ceo: "Gestionar Reservas",
    shop_title: "La Barbería & Stefano",
    shop_sub: "Mira el local por fuera, el interior y a Stefano, el barbero de A-Yò Barber.",
    shop_ext_badge: "POR FUERA",
    shop_ext_title: "Entrada en Via Canepa 38",
    shop_ext_desc: "Fácil de ubicar en el centro de Oristano. Reconoce al instante el cartel rojo y blanco de A-Yò Barber.",
    shop_int_badge: "POR DENTRO",
    shop_int_title: "Espacio Cuidado & Acogedor",
    shop_int_desc: "Sillones modernos, limpieza impecable y buen ambiente para disfrutar tu corte o barba sin prisas.",
    shop_barber_badge: "EL BARBERO",
    shop_barber_title: "Stefano",
    shop_barber_desc: "Pasión por el estilo, precisión en los degradados y atención real a cada cliente: Stefano escucha lo que buscas y potencia tu look.",
    services_title: "Servicios & Tarifas",
    services_sub: "Precios oficiales en Via Canepa 38, Oristano.",
    srv1_title: "Corte de Pelo",
    srv1_desc: "Asesoría, degradado (skin fade o taper), perfilado y peinado final.",
    srv1_meta: "Turno: 1 hora",
    srv2_title: "Barba",
    srv2_desc: "Perfilado de barba, acabado a navaja y cuidado final.",
    srv2_meta: "Turno: 1 hora",
    srv3_title: "Corte de Pelo + Barba",
    srv3_desc: "Servicio completo de corte (€15) y barba (€10) en una sola cita.",
    srv3_meta: "Turno: 1 hora",
    gallery_title: "Nuestros Cortes",
    gallery_sub: "Ejemplos de estilos hechos por Stefano en el local. Síguenos en @ayo_barber_ para ver más.",
    cut1: "Skin Fade & Line-Up",
    cut2: "Taper Fade",
    cut3: "Crop & Texture",
    cut4: "Corte + Barba",
    gallery_ig_btn: "Ver todos los cortes en Instagram @ayo_barber_",
    book_title: "Calendario de Reservas",
    book_sub: "Elige un día (Mar–Sáb) y un horario libre. Hay un solo turno por hora: cada reserva es para una persona.",
    info_hours_lbl: "Horario:",
    info_hours_val: "Martes – Sábado: 10:00–13:00 y 16:00–20:30",
    info_closed_lbl: "Cerrado:",
    info_closed_val: "Domingo y Lunes",
    info_addr_lbl: "Dirección:",
    leg_free: "Libre",
    leg_pending: "Pendiente",
    leg_booked: "Confirmado / Ocupado",
    lbl_date: "1. Elige el día (Mar–Sáb)",
    err_closed_day: "Cerramos Domingo y Lunes. Selecciona un día de Martes a Sábado.",
    lbl_slots: "2. Elige la hora (1 turno cada hora)",
    slot_none_selected: "Hora elegida: ninguna (pulsa un horario libre)",
    slot_selected_prefix: "Hora elegida:",
    slot_free: "Libre",
    slot_pending: "Pendiente",
    slot_booked: "Ocupado",
    lbl_name: "Tu nombre y apellido",
    ph_name: "Ej. Marco Rossi",
    lbl_phone: "Teléfono",
    lbl_people: "¿Cuántas personas sois?",
    opt_p1: "1 persona (solo yo)",
    opt_p2: "2 personas (yo + 1 amigo)",
    opt_p3: "3 personas (yo + 2 amigos)",
    opt_p4: "4 personas (yo + 3 amigos)",
    opt_p5: "5 personas (grupo de amigos)",
    lbl_friends: "Nombres de amigos y servicios",
    ph_friends: "Ej. Luca (corte), Andrea (corte + barba)",
    lbl_service: "Servicio",
    opt_srv1: "Corte de Pelo (€15)",
    opt_srv2: "Barba (€10)",
    opt_srv3: "Corte de Pelo + Barba (€25)",
    lbl_notes: "Notas adicionales (opcional)",
    ph_notes: "Ej. degradado bajo...",
    btn_submit_req: "Enviar Solicitud de Reserva",
    btn_wa: "Avisar también por WhatsApp",
    contact_title: "Ubicación & Contacto",
    contact_sub: "Te esperamos con Stefano en Via Canepa 38, Oristano.",
    cnt_addr_title: "Dirección & Horario",
    cnt_addr_meta: "Mar–Sáb: 10:00–13:00 / 16:00–20:30",
    cnt_phone_title: "Teléfono / WhatsApp",
    cnt_ig_meta: "Fotos de cortes y novedades",
    booking_guest_notice: "¿Quieres guardar y seguir tus reservas?",
    booking_guest_link: "Entrar o Registrarse",
    booking_logged_notice: "Reservando como {name} ({email})",
    booking_logged_link: "Ir a tu perfil",
    acc_page_title: "ÁREA DE CUENTA A-YÒ BARBER",
    acc_page_sub: "Inicia sesión en tu perfil o regístrate para gestionar tus reservas con Stefano.",
    ceo_heading_title: "GESTIÓN DE RESERVAS • CEO",
    ceo_heading_sub: "Revisa las citas solicitadas, acepta o rechaza y envía el aviso por WhatsApp al cliente.",
    acc_tab_login: "Iniciar Sesión",
    acc_tab_register: "Registrarse",
    acc_login_title: "Accede a tu Cuenta",
    acc_login_desc: "Introduce tu correo y contraseña para entrar en tu área personal.",
    acc_reg_title: "Crea una Cuenta Nueva",
    acc_reg_desc: "Regístrate gratis para reservar más rápido y seguir tus citas.",
    acc_name_lbl: "Nombre y Apellido",
    acc_email_lbl: "Correo electrónico",
    acc_phone_lbl: "Teléfono",
    acc_pass_lbl: "Contraseña",
    acc_pass2_lbl: "Confirmar Contraseña",
    acc_login_btn: "Entrar",
    acc_reg_btn: "Completar Registro",
    acc_logged_badge: "CUENTA CLIENTE",
    acc_book_now_btn: "+ Nueva Reserva",
    acc_logout_btn: "Cerrar Sesión",
    acc_bookings_count_lbl: "Tus reservas",
    acc_my_bookings_title: "Mis Citas",
    acc_no_bookings: "Todavía no has hecho ninguna reserva con esta cuenta.",
    acc_cancel_booking: "Cancelar",
    err_reg_fields: "Rellena todos los campos para crear la cuenta.",
    err_reg_pass_short: "La contraseña debe tener al menos 6 caracteres.",
    err_reg_pass_match: "Las contraseñas no coinciden.",
    err_reg_exists: "Ya existe una cuenta registrada con este correo. Inicia sesión.",
    err_reg_reserved: "Este correo está reservado para administración.",
    msg_reg_ok: "¡Registro completado! Sesión iniciada.",
    err_login_invalid: "Correo o contraseña incorrectos.",
    ceo_logged_badge: "PANEL CEO • STEFANO",
    ceo_view_cal: "Ver Calendario",
    err_pick_date_slot: "Selecciona primero un día abierto (Mar–Sáb) y un horario libre.",
    err_fill_fields: "Completa tu nombre y teléfono para enviar la solicitud.",
    err_slot_taken: "Ese horario ya no está libre para la fecha elegida.",
    msg_req_sent: "¡Solicitud enviada para el {date} a las {time}! Recibirás confirmación pronto.",
    msg_wa_opened: "WhatsApp abierto con el resumen de tu reserva.",
    ceo_no_bookings: "No hay reservas todavía.",
    ceo_accept: "Aceptar",
    ceo_reject: "Rechazar",
    ceo_wa_client: "Avisar Cliente por WhatsApp",
    ceo_delete: "Borrar",
    ceo_status_pending: "Pendiente",
    ceo_status_confirmed: "Confirmado",
    ceo_status_rejected: "Rechazado",
    ceo_stats_txt: "Total: {total} • Pendientes: {pending} • Confirmados: {confirmed}",
    ceo_banner_confirmed: "Reserva CONFIRMADA para {name} ({date} a las {time}). Puedes avisar al cliente por WhatsApp.",
    ceo_banner_rejected: "Reserva RECHAZADA para {name} ({date} a las {time}). Puedes avisar al cliente por WhatsApp.",
    ceo_banner_deleted: "Reserva eliminada del archivo."
  }
};

let currentLang = localStorage.getItem(LANG_KEY) || "it";
if (!TRANSLATIONS[currentLang]) currentLang = "it";

let selectedSlot = "";
let ceoBannerMessage = "";

const EXTRA_TRANSLATIONS = {
  it: { svc1_title: "Taglio capelli", opt_svc1: "Taglio capelli (€17)", svc2_title: "Barba + capelli + shampoo", opt_svc2: "Barba + capelli + shampoo (€27)", svc3_title: "Taglio + shampoo", opt_svc3: "Taglio + shampoo (€20)", svc4_title: "Taglio bambini", opt_svc4: "Taglio bambini (€15)", svc5_title: "Rasatura", opt_svc5: "Rasatura (€12)", svc6_title: "Modellatura barba", opt_svc6: "Modellatura barba (€12)", svc7_title: "Rasatura barba", opt_svc7: "Rasatura barba (€10)", ceo_tab_cal: "Calendario", ceo_tab_list: "Elenco", ceo_this_week: "Questa settimana", ceo_week_summary: "{n} prenotazioni, {free} orari liberi", ceo_to_confirm: "Da confermare ({n})", ceo_day_count: "{n} prenotazioni", ceo_day_one: "1 prenotazione", ceo_detail_hint: "Tocca una prenotazione nel calendario per vedere i dettagli e accettarla o rifiutarla.", acc_logged_badge: "Account cliente", ceo_logged_badge: "Pannello di Stefano", acc_page_title: "Il tuo account", ceo_heading_title: "Gestione prenotazioni", lbl_group: "Gruppo", lbl_note: "Note", lbl_tel: "Tel", people_short: "pers.", slot_past: "Passato", err_privacy: "Devi accettare l'informativa privacy per continuare.", privacy_lbl: "Acconsento al trattamento dei miei dati (nome e telefono) solo per gestire la prenotazione.", back_home: "← Torna al sito principale", msg_cancel_confirm: "Vuoi davvero annullare questa prenotazione?", msg_delete_confirm: "Eliminare definitivamente questa prenotazione?" },
  en: { svc1_title: "Haircut", opt_svc1: "Haircut (€17)", svc2_title: "Beard + haircut + shampoo", opt_svc2: "Beard + haircut + shampoo (€27)", svc3_title: "Haircut + shampoo", opt_svc3: "Haircut + shampoo (€20)", svc4_title: "Kids' haircut", opt_svc4: "Kids' haircut (€15)", svc5_title: "Shave", opt_svc5: "Shave (€12)", svc6_title: "Beard shaping", opt_svc6: "Beard shaping (€12)", svc7_title: "Beard shave", opt_svc7: "Beard shave (€10)", ceo_tab_cal: "Calendar", ceo_tab_list: "List", ceo_this_week: "This week", ceo_week_summary: "{n} bookings, {free} free slots", ceo_to_confirm: "To confirm ({n})", ceo_day_count: "{n} bookings", ceo_day_one: "1 booking", ceo_detail_hint: "Tap a booking in the calendar to see its details and accept or reject it.", acc_logged_badge: "Client account", ceo_logged_badge: "Stefano's panel", acc_page_title: "Your account", ceo_heading_title: "Booking management", lbl_group: "Group", lbl_note: "Notes", lbl_tel: "Phone", people_short: "ppl", slot_past: "Past", err_privacy: "Please accept the privacy notice to continue.", privacy_lbl: "I agree to the processing of my data (name and phone) only to manage the booking.", back_home: "← Back to main site", msg_cancel_confirm: "Do you really want to cancel this booking?", msg_delete_confirm: "Permanently delete this booking?" },
  es: { svc1_title: "Corte de pelo", opt_svc1: "Corte de pelo (€17)", svc2_title: "Barba + corte + champú", opt_svc2: "Barba + corte + champú (€27)", svc3_title: "Corte + champú", opt_svc3: "Corte + champú (€20)", svc4_title: "Corte para niños", opt_svc4: "Corte para niños (€15)", svc5_title: "Afeitado", opt_svc5: "Afeitado (€12)", svc6_title: "Perfilado de barba", opt_svc6: "Perfilado de barba (€12)", svc7_title: "Afeitado de barba", opt_svc7: "Afeitado de barba (€10)", ceo_tab_cal: "Calendario", ceo_tab_list: "Lista", ceo_this_week: "Esta semana", ceo_week_summary: "{n} reservas, {free} horas libres", ceo_to_confirm: "Por confirmar ({n})", ceo_day_count: "{n} reservas", ceo_day_one: "1 reserva", ceo_detail_hint: "Toca una reserva en el calendario para ver los detalles y aceptarla o rechazarla.", acc_logged_badge: "Cuenta cliente", ceo_logged_badge: "Panel de Stefano", acc_page_title: "Tu cuenta", ceo_heading_title: "Gestión de reservas", lbl_group: "Grupo", lbl_note: "Notas", lbl_tel: "Tel", people_short: "pers.", slot_past: "Pasado", err_privacy: "Debes aceptar la política de privacidad para continuar.", privacy_lbl: "Acepto el tratamiento de mis datos (nombre y teléfono) solo para gestionar la reserva.", back_home: "← Volver al sitio principal", msg_cancel_confirm: "¿Seguro que quieres cancelar esta reserva?", msg_delete_confirm: "¿Borrar definitivamente esta reserva?" }
};
Object.keys(EXTRA_TRANSLATIONS).forEach((l) => Object.assign(TRANSLATIONS[l], EXTRA_TRANSLATIONS[l]));

function t(key, vars = {}) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.it;
  let str = dict[key] || TRANSLATIONS.it[key] || key;
  Object.entries(vars).forEach(([k, v]) => {
    str = str.split(`{${k}}`).join(v);
  });
  return str;
}

const LOCALES = { it: "it-IT", en: "en-GB", es: "es-ES" };

// "2026-12-15" -> "mar 15 dic 2026" nella lingua scelta
function formatDate(dateStr) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString(LOCALES[currentLang] || "it-IT", {
    weekday: "short", day: "numeric", month: "short", year: "numeric"
  });
}

// Data locale (non UTC) in formato YYYY-MM-DD
function toLocalDateStr(dt) {
  const yyyy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function isPastSlot(dateStr, timeStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mi] = timeStr.split(":").map(Number);
  return new Date(y, m - 1, d, hh, mi) <= new Date();
}

async function hashPassword(pass) {
  const data = new TextEncoder().encode(PASS_SALT + pass);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function getBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveBookings(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setCurrentUser(userObj) {
  if (!userObj) {
    localStorage.removeItem(CURRENT_USER_KEY);
  } else {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({
      id: userObj.id,
      name: userObj.name,
      email: userObj.email,
      phone: userObj.phone || "",
      role: userObj.role || "client"
    }));
  }
}

function isCeoSessionActive() {
  const user = getCurrentUser();
  return Boolean(user && user.role === "ceo");
}

function isClosedDay(dateStr) {
  if (!dateStr) return false;
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3) return false;
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  const day = dt.getDay();
  return day === 0 || day === 1;
}

function getNextOpenDateStr() {
  const d = new Date();
  for (let i = 0; i < 10; i++) {
    const cand = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
    const str = toLocalDateStr(cand);
    // salta i giorni chiusi e i giorni in cui tutti gli orari sono già passati
    if (!isClosedDay(str) && TIME_SLOTS.some((s) => !isPastSlot(str, s))) return str;
  }
  return "";
}

function getSlotBooking(dateStr, timeStr) {
  if (!dateStr || !timeStr) return null;
  const bookings = getBookings();
  return bookings.find(
    (b) => b.date === dateStr && b.time === timeStr && b.status !== "rejected"
  ) || null;
}

function applyTheme(theme) {
  const isLight = theme === "light";
  document.documentElement.classList.toggle("light", isLight);
  localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = isLight ? "☀️" : "🌙";
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", isLight ? "#F3F4F1" : "#0E1628");
}

function toggleAyoTheme() {
  const isLight = document.documentElement.classList.contains("light");
  applyTheme(isLight ? "dark" : "light");
}

function closeMobileDrawer() {
  const drawer = document.getElementById("mobileDrawer");
  const btn = document.getElementById("mobileMenuBtn");
  if (drawer) drawer.hidden = true;
  if (btn) {
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = "☰";
  }
}

function toggleMobileDrawer() {
  const drawer = document.getElementById("mobileDrawer");
  const btn = document.getElementById("mobileMenuBtn");
  if (!drawer) return;
  const willOpen = drawer.hidden;
  drawer.hidden = !willOpen;
  if (btn) {
    btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    btn.textContent = willOpen ? "✕" : "☰";
  }
}

function syncUserUIState() {
  const user = getCurrentUser();
  const isCeo = isCeoSessionActive();
  const navAccountLink = document.getElementById("navAccountLink");
  const drawerAccountLink = document.getElementById("drawerAccountLink");
  const mbbAccountLink = document.getElementById("mbbAccountLink");
  const heroAccountCta = document.getElementById("heroAccountCta");
  const bookingUserNotice = document.getElementById("bookingUserNotice");

  if (navAccountLink) {
    if (isCeo) {
      navAccountLink.textContent = t("nav_ceo_account");
    } else if (user) {
      const firstName = user.name.split(" ")[0] || user.name;
      navAccountLink.textContent = t("nav_my_account", { name: firstName });
    } else {
      navAccountLink.textContent = t("nav_account");
    }
  }

  if (drawerAccountLink) {
    if (isCeo) {
      drawerAccountLink.textContent = t("nav_ceo_account");
    } else if (user) {
      const firstName = user.name.split(" ")[0] || user.name;
      drawerAccountLink.textContent = t("nav_my_account", { name: firstName });
    } else {
      drawerAccountLink.textContent = t("nav_account");
    }
  }

  if (mbbAccountLink) {
    if (isCeo) {
      mbbAccountLink.textContent = "CEO";
    } else if (user) {
      mbbAccountLink.textContent = user.name.split(" ")[0] || t("mbb_account");
    } else {
      mbbAccountLink.textContent = t("mbb_account");
    }
  }

  if (heroAccountCta) {
    if (isCeo) {
      heroAccountCta.textContent = t("hero_cta_ceo");
    } else if (user) {
      heroAccountCta.textContent = t("hero_cta_profile");
    } else {
      heroAccountCta.textContent = t("hero_cta_account");
    }
  }

  if (bookingUserNotice) {
    bookingUserNotice.innerHTML = "";
    const msgSpan = document.createElement("span");
    const linkEl = document.createElement("a");
    linkEl.href = "account.html";

    if (user) {
      msgSpan.textContent = t("booking_logged_notice", { name: user.name, email: user.email });
      linkEl.textContent = isCeo ? t("nav_ceo_account") : t("booking_logged_link");
    } else {
      msgSpan.textContent = t("booking_guest_notice");
      linkEl.textContent = t("booking_guest_link");
    }
    bookingUserNotice.appendChild(msgSpan);
    bookingUserNotice.appendChild(linkEl);
  }

  if (user && !isCeo) {
    const nameInput = document.getElementById("nome");
    const phoneInput = document.getElementById("telefono");
    if (nameInput && !nameInput.value.trim()) nameInput.value = user.name;
    if (phoneInput && !phoneInput.value.trim()) phoneInput.value = user.phone;
  }

  renderAccountViews();
}

function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "it";
  localStorage.setItem(LANG_KEY, currentLang);
  document.documentElement.lang = currentLang;

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === currentLang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.setAttribute("placeholder", t(key));
  });

  syncUserUIState();
  renderSlots();
  updateSelectedSlotLabel();
}

function setAyoLang(lang) {
  applyLanguage(lang);
}

window.setAyoLang = setAyoLang;
window.toggleAyoTheme = toggleAyoTheme;

function updateSelectedSlotLabel() {
  const readout = document.getElementById("selectedSlotDisplay");
  if (!readout) return;
  if (!selectedSlot) {
    readout.textContent = t("slot_none_selected");
  } else {
    readout.textContent = `${t("slot_selected_prefix")} ${selectedSlot}`;
  }
}

function renderSlots() {
  const slotsGrid = document.getElementById("slotsGrid");
  const dateInput = document.getElementById("data");
  const closedNotice = document.getElementById("dayClosedNotice");
  if (!slotsGrid || !dateInput) return;

  const dateVal = dateInput.value;
  const closed = isClosedDay(dateVal);

  if (closedNotice) closedNotice.hidden = !closed;
  slotsGrid.innerHTML = "";

  if (closed || !dateVal) {
    selectedSlot = "";
    updateSelectedSlotLabel();
    return;
  }

  if (selectedSlot && isPastSlot(dateVal, selectedSlot)) selectedSlot = "";

  TIME_SLOTS.forEach((timeStr) => {
    const existing = getSlotBooking(dateVal, timeStr);
    const past = isPastSlot(dateVal, timeStr);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "slot-btn";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", selectedSlot === timeStr ? "true" : "false");

    const timeSpan = document.createElement("span");
    timeSpan.className = "slot-time";
    timeSpan.textContent = timeStr;

    const statusSpan = document.createElement("span");
    statusSpan.className = "slot-status";

    if (past) {
      btn.classList.add("past");
      btn.disabled = true;
      statusSpan.textContent = t("slot_past");
    } else if (!existing) {
      btn.classList.add("free");
      if (selectedSlot === timeStr) btn.classList.add("selected");
      statusSpan.textContent = t("slot_free");
      btn.addEventListener("click", () => {
        selectedSlot = timeStr;
        renderSlots();
        updateSelectedSlotLabel();
      });
    } else if (existing.status === "pending") {
      btn.classList.add("pending");
      btn.disabled = true;
      statusSpan.textContent = t("slot_pending");
    } else {
      btn.classList.add("booked");
      btn.disabled = true;
      statusSpan.textContent = t("slot_booked");
    }

    btn.appendChild(timeSpan);
    btn.appendChild(statusSpan);
    slotsGrid.appendChild(btn);
  });
}

function toggleFriendsField() {
  const peopleSelect = document.getElementById("persone");
  const friendsField = document.getElementById("friendsField");
  if (!peopleSelect || !friendsField) return;
  friendsField.hidden = Number(peopleSelect.value) <= 1;
}

function buildClientWaMessage(dataObj) {
  const lines = [
    "Ciao A-Yò Barber (Via Canepa 38, Oristano), vorrei prenotare:",
    `• Giorno: ${formatDate(dataObj.date)}`,
    `• Orario: ${dataObj.time}`,
    `• Nome: ${dataObj.name}`,
    `• Telefono: ${dataObj.phone}`,
    `• Servizio: ${dataObj.service}`
  ];
  if (dataObj.notes) lines.push(`• Note: ${dataObj.notes}`);
  return lines.join("\n");
}

function buildCeoDecisionWaMessage(booking) {
  if (booking.status === "confirmed") {
    return [
      `Ciao ${booking.name}, qui A-Yò Barber (Via Canepa 38, Oristano)!`,
      `La tua prenotazione per ${formatDate(booking.date)} alle ore ${booking.time} (${booking.service}) è CONFERMATA.`,
      "Ti aspettiamo in Via Canepa 38!"
    ].join("\n");
  }
  return [
    `Ciao ${booking.name}, qui A-Yò Barber (Via Canepa 38, Oristano).`,
    `Purtroppo l'orario di ${formatDate(booking.date)} alle ore ${booking.time} non è disponibile. Contattaci per scegliere un altro orario!`
  ].join("\n");
}

function collectBookingForm() {
  const dateInput = document.getElementById("data");
  const nameInput = document.getElementById("nome");
  const phoneInput = document.getElementById("telefono");
  const peopleSelect = document.getElementById("persone");
  const friendsInput = document.getElementById("amiciNomi");
  const serviceSelect = document.getElementById("servizio");
  const notesInput = document.getElementById("note");
  const feedback = document.getElementById("formFeedback");

  const dateVal = dateInput ? dateInput.value : "";
  const nameVal = nameInput ? nameInput.value.trim() : "";
  const phoneVal = phoneInput ? phoneInput.value.trim() : "";
  const peopleVal = peopleSelect ? peopleSelect.value : "1";
  const friendsVal = friendsInput ? friendsInput.value.trim() : "";
  const serviceVal = serviceSelect ? serviceSelect.value : "";
  const notesVal = notesInput ? notesInput.value.trim() : "";

  const privacyBox = document.getElementById("privacyConsent");
  const fail = (key) => {
    if (feedback) {
      feedback.classList.add("error-text");
      feedback.textContent = t(key);
    }
    return null;
  };
  if (feedback) feedback.classList.remove("error-text");

  if (!dateVal || isClosedDay(dateVal) || !selectedSlot || isPastSlot(dateVal, selectedSlot)) {
    return fail("err_pick_date_slot");
  }
  if (!nameVal || !phoneVal) {
    return fail("err_fill_fields");
  }
  if (privacyBox && !privacyBox.checked) {
    return fail("err_privacy");
  }
  if (getSlotBooking(dateVal, selectedSlot)) {
    renderSlots();
    return fail("err_slot_taken");
  }

  const loggedUser = getCurrentUser();

  return {
    id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6),
    userId: loggedUser ? loggedUser.id : "",
    userEmail: loggedUser ? loggedUser.email : "",
    date: dateVal,
    time: selectedSlot,
    name: nameVal,
    phone: phoneVal,
    people: peopleVal,
    friends: Number(peopleVal) > 1 ? friendsVal : "",
    service: serviceVal,
    notes: notesVal,
    status: "pending",
    createdAt: new Date().toISOString()
  };
}

function switchAuthTab(mode) {
  const tabLogin = document.getElementById("tabLoginBtn");
  const tabReg = document.getElementById("tabRegisterBtn");
  const loginForm = document.getElementById("userLoginForm");
  const regForm = document.getElementById("userRegisterForm");
  if (!tabLogin || !tabReg || !loginForm || !regForm) return;

  const isLogin = mode === "login";
  tabLogin.classList.toggle("active", isLogin);
  tabReg.classList.toggle("active", !isLogin);
  loginForm.hidden = !isLogin;
  regForm.hidden = isLogin;
}

function renderAccountViews() {
  const authContainer = document.getElementById("userAuthContainer");
  const profileDash = document.getElementById("userProfileDashboard");
  const ceoDash = document.getElementById("ceoDashboard");
  const mainTitle = document.getElementById("accountMainTitle");
  const mainSub = document.getElementById("accountMainSub");

  if (!authContainer && !profileDash && !ceoDash) return;

  const user = getCurrentUser();
  const isCeo = isCeoSessionActive();

  if (mainTitle && mainSub) {
    if (isCeo) {
      mainTitle.textContent = t("ceo_heading_title");
      mainSub.textContent = t("ceo_heading_sub");
    } else {
      mainTitle.textContent = t("acc_page_title");
      mainSub.textContent = t("acc_page_sub");
    }
  }

  if (authContainer) authContainer.hidden = Boolean(user);
  if (profileDash) profileDash.hidden = !user || isCeo;
  if (ceoDash) ceoDash.hidden = !isCeo;

  if (isCeo) {
    renderCeoDashboard();
    return;
  }

  if (!user) return;

  const headerName = document.getElementById("profileHeaderName");
  const emailVal = document.getElementById("profileEmailVal");
  const phoneVal = document.getElementById("profilePhoneVal");
  const countVal = document.getElementById("profileBookingsCount");
  const listEl = document.getElementById("userBookingsList");

  if (headerName) headerName.textContent = user.name;
  if (emailVal) emailVal.textContent = user.email;
  if (phoneVal) phoneVal.textContent = user.phone;

  const myBookings = getBookings()
    .filter((b) => b.userId === user.id || (b.userEmail && b.userEmail.toLowerCase() === user.email.toLowerCase()))
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  if (countVal) countVal.textContent = String(myBookings.length);
  if (!listEl) return;

  listEl.innerHTML = "";
  if (!myBookings.length) {
    const empty = document.createElement("p");
    empty.className = "ceo-item-sub";
    empty.textContent = t("acc_no_bookings");
    listEl.appendChild(empty);
    return;
  }

  myBookings.forEach((b) => {
    const row = document.createElement("div");
    row.className = "ceo-item";

    const main = document.createElement("div");
    main.className = "ceo-item-main";

    const title = document.createElement("div");
    title.className = "ceo-item-title";

    const pill = document.createElement("span");
    pill.className = `status-pill st-${b.status}`;
    pill.textContent =
      b.status === "confirmed"
        ? t("ceo_status_confirmed")
        : b.status === "rejected"
        ? t("ceo_status_rejected")
        : t("ceo_status_pending");

    title.textContent = `${formatDate(b.date)} • ${b.time} — ${b.service} `;
    title.appendChild(pill);

    const details = [
      b.friends ? `${t("lbl_group")}: ${b.friends}` : "",
      b.notes ? `${t("lbl_note")}: ${b.notes}` : ""
    ].filter(Boolean).join(" | ");

    const sub = document.createElement("div");
    sub.className = "ceo-item-sub";
    sub.textContent = details || `${t("lbl_tel")}: ${b.phone}`;

    main.appendChild(title);
    main.appendChild(sub);
    row.appendChild(main);

    if (b.status === "pending") {
      const actions = document.createElement("div");
      actions.className = "ceo-actions";
      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "btn-small btn-reject";
      cancelBtn.textContent = t("acc_cancel_booking");
      cancelBtn.addEventListener("click", () => {
        if (!window.confirm(t("msg_cancel_confirm"))) return;
        const updated = getBookings().filter((item) => item.id !== b.id);
        saveBookings(updated);
        renderAccountViews();
      });
      actions.appendChild(cancelBtn);
      row.appendChild(actions);
    }

    listEl.appendChild(row);
  });
}

// ================= PANNELLO DI STEFANO (CEO) =================
let ceoView = "calendar";   // "calendar" | "list"
let ceoWeekOffset = 0;      // 0 = settimana corrente
let ceoSelectedId = "";

function statusLabel(status) {
  return status === "confirmed" ? t("ceo_status_confirmed")
    : status === "rejected" ? t("ceo_status_rejected")
    : t("ceo_status_pending");
}

// Martedì della settimana da mostrare (domenica e lunedì → settimana che sta per iniziare)
function getCeoWeekDays() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = today.getDay();
  const shift = day <= 1 ? 2 - day : -(day - 2);
  const tuesday = new Date(today.getFullYear(), today.getMonth(), today.getDate() + shift + ceoWeekOffset * 7);
  return [0, 1, 2, 3, 4].map((i) =>
    toLocalDateStr(new Date(tuesday.getFullYear(), tuesday.getMonth(), tuesday.getDate() + i))
  );
}

function updateBookingStatus(b, status) {
  const updated = getBookings().map((item) => (item.id === b.id ? { ...item, status } : item));
  saveBookings(updated);
  ceoBannerMessage = t(status === "confirmed" ? "ceo_banner_confirmed" : "ceo_banner_rejected", {
    name: b.name, date: formatDate(b.date), time: b.time
  });
  renderCeoDashboard();
  renderSlots();
}

function buildCeoRow(b) {
  const row = document.createElement("div");
  row.className = "ceo-item";

  const main = document.createElement("div");
  main.className = "ceo-item-main";

  const title = document.createElement("div");
  title.className = "ceo-item-title";
  const pill = document.createElement("span");
  pill.className = `status-pill st-${b.status}`;
  pill.textContent = statusLabel(b.status);
  title.textContent = `${formatDate(b.date)} • ${b.time} — ${b.name} `;
  title.appendChild(pill);

  const sub = document.createElement("div");
  sub.className = "ceo-item-sub";
  sub.textContent = [
    b.service,
    `${t("lbl_tel")}: ${b.phone}`,
    b.userEmail ? `Account: ${b.userEmail}` : "",
    b.friends ? `${t("lbl_group")}: ${b.friends}` : "",
    b.notes ? `${t("lbl_note")}: ${b.notes}` : ""
  ].filter(Boolean).join(" | ");

  main.appendChild(title);
  main.appendChild(sub);

  const actions = document.createElement("div");
  actions.className = "ceo-actions";
  const mkBtn = (cls, label, fn) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `btn-small ${cls}`;
    btn.textContent = label;
    btn.addEventListener("click", fn);
    actions.appendChild(btn);
  };

  if (b.status !== "confirmed") mkBtn("btn-accept", t("ceo_accept"), () => updateBookingStatus(b, "confirmed"));
  if (b.status !== "rejected") mkBtn("btn-reject", t("ceo_reject"), () => updateBookingStatus(b, "rejected"));
  mkBtn("btn-wa-notify", t("ceo_wa_client"), () => {
    const latest = getBookings().find((item) => item.id === b.id) || b;
    const cleanPhone = (latest.phone || "").replace(/[^0-9]/g, "");
    const msg = encodeURIComponent(buildCeoDecisionWaMessage(latest));
    const url = cleanPhone ? `https://wa.me/${cleanPhone}?text=${msg}` : `https://wa.me/?text=${msg}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
  mkBtn("", t("ceo_delete"), () => {
    if (!window.confirm(t("msg_delete_confirm"))) return;
    saveBookings(getBookings().filter((item) => item.id !== b.id));
    if (ceoSelectedId === b.id) ceoSelectedId = "";
    ceoBannerMessage = t("ceo_banner_deleted");
    renderCeoDashboard();
    renderSlots();
  });

  row.appendChild(main);
  row.appendChild(actions);
  return row;
}

function renderCeoCalendar(bookings) {
  const grid = document.getElementById("ceoCalGrid");
  const label = document.getElementById("ceoWeekLabel");
  const summary = document.getElementById("ceoWeekSummary");
  const pendingBox = document.getElementById("ceoPendingBox");
  const detail = document.getElementById("ceoCalDetail");
  if (!grid) return;

  const locale = LOCALES[currentLang] || "it-IT";
  const days = getCeoWeekDays();
  const todayStr = toLocalDateStr(new Date());
  const active = bookings.filter((b) => b.status !== "rejected");
  const byKey = {};
  active.forEach((b) => { byKey[`${b.date} ${b.time}`] = b; });

  // Intestazione settimana
  const d0 = new Date(days[0] + "T00:00");
  const d4 = new Date(days[4] + "T00:00");
  if (label) {
    label.textContent = `${d0.toLocaleDateString(locale, { day: "numeric", month: "short" })} – ${d4.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" })}`;
  }
  const weekCount = active.filter((b) => days.includes(b.date)).length;
  const totalSlots = days.length * TIME_SLOTS.length;
  if (summary) summary.textContent = t("ceo_week_summary", { n: weekCount, free: totalSlots - weekCount });

  // Richieste da confermare (tutte, non solo questa settimana)
  if (pendingBox) {
    pendingBox.innerHTML = "";
    const pending = bookings.filter((b) => b.status === "pending");
    if (pending.length) {
      const h = document.createElement("h3");
      h.className = "pending-title";
      h.textContent = t("ceo_to_confirm", { n: pending.length });
      pendingBox.appendChild(h);
      pending.forEach((b) => pendingBox.appendChild(buildCeoRow(b)));
    }
  }

  // Griglia: prima colonna orari, poi 5 giorni
  grid.innerHTML = "";
  const corner = document.createElement("div");
  corner.className = "cal-corner";
  grid.appendChild(corner);

  days.forEach((ds) => {
    const head = document.createElement("div");
    head.className = "cal-day-head" + (ds === todayStr ? " is-today" : "");
    const dt = new Date(ds + "T00:00");
    const name = document.createElement("strong");
    name.textContent = dt.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short" });
    const count = active.filter((b) => b.date === ds).length;
    const cnt = document.createElement("span");
    cnt.textContent = count === 1 ? t("ceo_day_one") : t("ceo_day_count", { n: count });
    head.appendChild(name);
    head.appendChild(cnt);
    grid.appendChild(head);
  });

  TIME_SLOTS.forEach((time) => {
    const tc = document.createElement("div");
    tc.className = "cal-time";
    tc.textContent = time;
    grid.appendChild(tc);

    days.forEach((ds) => {
      const b = byKey[`${ds} ${time}`];
      const cell = document.createElement(b ? "button" : "div");
      cell.className = "cal-cell" + (ds === todayStr ? " is-today" : "");
      if (b) {
        cell.type = "button";
        cell.classList.add(`cal-${b.status}`);
        if (b.id === ceoSelectedId) cell.classList.add("is-selected");
        const n = document.createElement("strong");
        n.textContent = b.name;
        const s = document.createElement("span");
        s.textContent = `${b.service.replace(/\s*\(.*\)$/, "")} • ${statusLabel(b.status)}`;
        cell.appendChild(n);
        cell.appendChild(s);
        cell.setAttribute("aria-label", `${time}, ${b.name}, ${statusLabel(b.status)}`);
        cell.addEventListener("click", () => {
          ceoSelectedId = b.id;
          renderCeoDashboard();
          const det = document.getElementById("ceoCalDetail");
          if (det) det.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      } else {
        cell.classList.add("cal-empty");
        cell.textContent = isPastSlot(ds, time) ? "" : t("slot_free");
      }
      grid.appendChild(cell);
    });
  });

  // Dettaglio prenotazione selezionata
  if (detail) {
    detail.innerHTML = "";
    const sel = bookings.find((b) => b.id === ceoSelectedId);
    if (sel) {
      detail.appendChild(buildCeoRow(sel));
    } else {
      const hint = document.createElement("p");
      hint.className = "ceo-item-sub";
      hint.textContent = t("ceo_detail_hint");
      detail.appendChild(hint);
    }
  }
}

function renderCeoList(bookings) {
  const listEl = document.getElementById("ceoBookingsList");
  if (!listEl) return;
  listEl.innerHTML = "";
  if (!bookings.length) {
    const empty = document.createElement("p");
    empty.className = "ceo-item-sub";
    empty.textContent = t("ceo_no_bookings");
    listEl.appendChild(empty);
    return;
  }
  bookings.forEach((b) => listEl.appendChild(buildCeoRow(b)));
}

function renderCeoDashboard() {
  const statsEl = document.getElementById("ceoStats");
  const bannerEl = document.getElementById("ceoActionBanner");
  const calView = document.getElementById("ceoCalendarView");
  const listEl = document.getElementById("ceoBookingsList");
  if (!listEl || !isCeoSessionActive()) return;

  if (bannerEl) {
    bannerEl.hidden = !ceoBannerMessage;
    bannerEl.textContent = ceoBannerMessage;
  }

  const bookings = getBookings().sort((a, b) =>
    `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
  );

  if (statsEl) {
    statsEl.textContent = t("ceo_stats_txt", {
      total: bookings.length,
      pending: bookings.filter((b) => b.status === "pending").length,
      confirmed: bookings.filter((b) => b.status === "confirmed").length
    });
  }

  const calBtn = document.getElementById("ceoViewCalBtn");
  const listBtn = document.getElementById("ceoViewListBtn");
  if (calBtn) calBtn.classList.toggle("active", ceoView === "calendar");
  if (listBtn) listBtn.classList.toggle("active", ceoView === "list");
  if (calView) calView.hidden = ceoView !== "calendar";
  listEl.hidden = ceoView !== "list";

  if (ceoView === "calendar") renderCeoCalendar(bookings);
  else renderCeoList(bookings);
}

function initCeoControls() {
  const on = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", fn);
  };
  on("ceoViewCalBtn", () => { ceoView = "calendar"; renderCeoDashboard(); });
  on("ceoViewListBtn", () => { ceoView = "list"; renderCeoDashboard(); });
  on("ceoPrevWeek", () => { ceoWeekOffset -= 1; ceoSelectedId = ""; renderCeoDashboard(); });
  on("ceoNextWeek", () => { ceoWeekOffset += 1; ceoSelectedId = ""; renderCeoDashboard(); });
  on("ceoThisWeek", () => { ceoWeekOffset = 0; ceoSelectedId = ""; renderCeoDashboard(); });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(localStorage.getItem(THEME_KEY) || "light");

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", toggleMobileDrawer);
  }
  document.querySelectorAll(".mobile-drawer-link").forEach((link) => {
    link.addEventListener("click", closeMobileDrawer);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) themeBtn.addEventListener("click", toggleAyoTheme);

  const tabLoginBtn = document.getElementById("tabLoginBtn");
  const tabRegisterBtn = document.getElementById("tabRegisterBtn");
  if (tabLoginBtn) tabLoginBtn.addEventListener("click", () => switchAuthTab("login"));
  if (tabRegisterBtn) tabRegisterBtn.addEventListener("click", () => switchAuthTab("register"));

  const userRegisterForm = document.getElementById("userRegisterForm");
  const userRegisterFeedback = document.getElementById("userRegisterFeedback");
  if (userRegisterForm) {
    userRegisterForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("regName").value.trim();
      const email = document.getElementById("regEmail").value.trim().toLowerCase();
      const phone = document.getElementById("regPhone").value.trim();
      const pass = document.getElementById("regPassword").value;
      const pass2 = document.getElementById("regPasswordConfirm").value;

      if (!name || !email || !phone || !pass) {
        userRegisterFeedback.classList.add("error-text");
        userRegisterFeedback.textContent = t("err_reg_fields");
        return;
      }
      if (email === CEO_EMAIL.toLowerCase()) {
        userRegisterFeedback.classList.add("error-text");
        userRegisterFeedback.textContent = t("err_reg_reserved");
        return;
      }
      if (pass.length < 6) {
        userRegisterFeedback.classList.add("error-text");
        userRegisterFeedback.textContent = t("err_reg_pass_short");
        return;
      }
      if (pass !== pass2) {
        userRegisterFeedback.classList.add("error-text");
        userRegisterFeedback.textContent = t("err_reg_pass_match");
        return;
      }

      const users = getUsers();
      if (users.some((u) => u.email.toLowerCase() === email)) {
        userRegisterFeedback.classList.add("error-text");
        userRegisterFeedback.textContent = t("err_reg_exists");
        return;
      }

      const newUser = {
        id: "usr-" + String(Date.now()),
        name,
        email,
        phone,
        passwordHash: await hashPassword(pass),
        role: "client",
        createdAt: new Date().toISOString()
      };
      users.push(newUser);
      saveUsers(users);
      setCurrentUser(newUser);

      userRegisterFeedback.classList.remove("error-text");
      userRegisterFeedback.textContent = t("msg_reg_ok");
      userRegisterForm.reset();
      syncUserUIState();
    });
  }

  const userLoginForm = document.getElementById("userLoginForm");
  const userLoginFeedback = document.getElementById("userLoginFeedback");
  if (userLoginForm) {
    userLoginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const pass = document.getElementById("loginPassword").value;
      const passHash = await hashPassword(pass);

      if (email === CEO_EMAIL.toLowerCase() && passHash === CEO_PASS_HASH) {
        userLoginFeedback.textContent = "";
        ceoBannerMessage = "";
        setCurrentUser({
          id: "ceo-admin",
          name: CEO_NAME,
          email: CEO_EMAIL,
          phone: "",
          role: "ceo"
        });
        userLoginForm.reset();
        syncUserUIState();
        return;
      }

      const users = getUsers();
      const found = users.find(
        (u) => u.email.toLowerCase() === email &&
          (u.passwordHash === passHash || (u.password && u.password === pass))
      );

      if (!found) {
        userLoginFeedback.textContent = t("err_login_invalid");
        return;
      }

      // Migra i vecchi account con password in chiaro all'hash
      if (found.password) {
        found.passwordHash = passHash;
        delete found.password;
        saveUsers(users);
      }

      userLoginFeedback.textContent = "";
      setCurrentUser({ ...found, role: "client" });
      userLoginForm.reset();
      syncUserUIState();
    });
  }

  const handleLogout = () => {
    setCurrentUser(null);
    ceoBannerMessage = "";
    syncUserUIState();
  };

  const userLogoutBtn = document.getElementById("userLogoutBtn");
  if (userLogoutBtn) userLogoutBtn.addEventListener("click", handleLogout);

  const ceoLogoutBtn = document.getElementById("ceoLogoutBtn");
  if (ceoLogoutBtn) ceoLogoutBtn.addEventListener("click", handleLogout);

  const dateInput = document.getElementById("data");
  if (dateInput) {
    const now = new Date();
    dateInput.min = toLocalDateStr(now);
    // prenotazioni fino a 60 giorni avanti
    dateInput.max = toLocalDateStr(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 60));
    dateInput.value = getNextOpenDateStr();
    dateInput.addEventListener("change", () => {
      selectedSlot = "";
      renderSlots();
      updateSelectedSlotLabel();
    });
  }

  const peopleSelect = document.getElementById("persone");
  if (peopleSelect) {
    peopleSelect.addEventListener("change", toggleFriendsField);
    toggleFriendsField();
  }

  const bookingForm = document.getElementById("bookingForm");
  const feedback = document.getElementById("formFeedback");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const entry = collectBookingForm();
      if (!entry) return;

      const list = getBookings();
      list.push(entry);
      saveBookings(list);

      if (feedback) {
        feedback.textContent = t("msg_req_sent", {
          date: formatDate(entry.date),
          time: entry.time
        });
      }

      selectedSlot = "";
      renderSlots();
      updateSelectedSlotLabel();
      bookingForm.reset();
      syncUserUIState();
      toggleFriendsField();
    });
  }

  const waBtn = document.getElementById("sendWhatsApp");
  if (waBtn) {
    waBtn.addEventListener("click", () => {
      const entry = collectBookingForm();
      if (!entry) return;

      const list = getBookings();
      if (!list.some((x) => x.date === entry.date && x.time === entry.time && x.name === entry.name)) {
        list.push(entry);
        saveBookings(list);
      }

      const text = encodeURIComponent(buildClientWaMessage(entry));
      window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${text}`, "_blank", "noopener,noreferrer");
      if (feedback) feedback.textContent = t("msg_wa_opened");

      selectedSlot = "";
      renderSlots();
      updateSelectedSlotLabel();
      syncUserUIState();
    });
  }

  initCeoControls();
  applyLanguage(currentLang);
  renderSlots();
  syncUserUIState();
});
