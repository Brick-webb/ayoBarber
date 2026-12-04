// MODIFICA QUI I CONTATTI REALI DELLA BARBERIA:
const SHOP_CONFIG = {
  whatsappNumber: "393330000000", // Formato internazionale senza + né spazi (es. 393401234567)
  email: "info@ayobarber.it"
};

const form = document.getElementById("bookingForm");
const whatsappBtn = document.getElementById("sendWhatsApp");
const emailBtn = document.getElementById("sendEmail");
const feedback = document.getElementById("formFeedback");
const dateInput = document.getElementById("data");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (dateInput) {
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;
}

function getBookingData() {
  if (!form.reportValidity()) {
    feedback.textContent = "Compila tutti i campi obbligatori prima di inviare.";
    return null;
  }

  const nome = document.getElementById("nome").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const data = document.getElementById("data").value;
  const ora = document.getElementById("ora").value;
  const servizio = document.getElementById("servizio").value;
  const note = document.getElementById("note").value.trim();

  feedback.textContent = "";
  return { nome, telefono, data, ora, servizio, note };
}

function formatMessage(d) {
  return [
    "Ciao A-yo Barber! Vorrei prenotare un appuntamento:",
    `• Nome: ${d.nome}`,
    `• Telefono: ${d.telefono}`,
    `• Giorno: ${d.data}`,
    `• Orario: ${d.ora}`,
    `• Servizio: ${d.servizio}`,
    d.note ? `• Note: ${d.note}` : null
  ]
    .filter(Boolean)
    .join("\n");
}

whatsappBtn.addEventListener("click", () => {
  const data = getBookingData();
  if (!data) return;
  const text = encodeURIComponent(formatMessage(data));
  window.open(`https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${text}`, "_blank", "noopener,noreferrer");
});

emailBtn.addEventListener("click", () => {
  const data = getBookingData();
  if (!data) return;
  const subject = encodeURIComponent(`Prenotazione A-yo Barber - ${data.nome} (${data.data} ${data.ora})`);
  const body = encodeURIComponent(formatMessage(data));
  window.location.href = `mailto:${SHOP_CONFIG.email}?subject=${subject}&body=${body}`;
});