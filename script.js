// ==========================================
// CONFIGURAZIONE PIZZERIA (Modifica qui i dati)
// ==========================================
const CONFIG = {
    telefono: "+390783000000",
    whatsapp: "393400000000", // Senza il simbolo +
    giornoChiusura: 2, // 0 = Domenica, 1 = Lunedì, 2 = Martedì, ecc. (-1 se sempre aperti)
    oraApertura: 19,   // 19:00
    oraChiusura: 24    // 24:00 (Mezzanotte)
};

// ELENCO PIZZE E BIBITE (Modifica, aggiungi o rimuovi voci qui)
const MENU_ITEMS = [
    // CLASSICHE
    { id: 1, nome: "Margherita", categoria: "classiche", prezzo: 6.50, ingredienti: "Pomodoro San Marzano, fior di latte, basilico fresco, olio EVO" },
    { id: 2, nome: "Diavola", categoria: "classiche", prezzo: 8.00, ingredienti: "Pomodoro, fior di latte, salame piccante calabrese" },
    { id: 3, nome: "Capricciosa", categoria: "classiche", prezzo: 9.00, ingredienti: "Pomodoro, fior di latte, prosciutto cotto, funghi champignon, carciofi, olive" },
    { id: 4, nome: "Quattro Stagioni", categoria: "classiche", prezzo: 9.00, ingredienti: "Pomodoro, fior di latte, cotto, funghi, carciofi, olive nere a spicchi" },
    { id: 5, nome: "Napoli", categoria: "classiche", prezzo: 7.50, ingredienti: "Pomodoro, fior di latte, acciughe del Cantabrico, origano di montagna" },

    // SPECIALITÀ SARDE
    { id: 6, nome: "Blu Moon (Specialità)", categoria: "sarde", prezzo: 11.50, ingredienti: "Fior di latte, bottarga di muggine di Cabras, zucchine grigliate, zest di limone" },
    { id: 7, nome: "Sinis", categoria: "sarde", prezzo: 10.50, ingredienti: "Pomodoro, fior di latte, salsiccia sarda stagionata, pecorino sardo DOP, olive" },
    { id: 8, nome: "Carlofortina", categoria: "sarde", prezzo: 11.00, ingredienti: "Fior di latte, tonno rosso, pesto alla genovese, pomodorini ciliegino" },
    { id: 9, nome: "Pastore Sardo", categoria: "sarde", prezzo: 10.50, ingredienti: "Base bianca, fior di latte, fiore sardo DOP, pancetta tesa arrosto, miele di corbezzolo" },

    // BIANCHE
    { id: 10, nome: "Quattro Formaggi", categoria: "bianche", prezzo: 9.00, ingredienti: "Fior di latte, gorgonzola DOP, fontina valdostana, parmigiano reggiano 24 mesi" },
    { id: 11, nome: "Crudo e Burrata", categoria: "bianche", prezzo: 11.50, ingredienti: "Fior di latte, prosciutto crudo di Parma, burrata pugliese fresca, rucola" },
    { id: 12, nome: "Ortolana", categoria: "bianche", prezzo: 8.50, ingredienti: "Fior di latte, melanzane, zucchine e peperoni grigliati, pomodorini" },

    // BIBITE
    { id: 13, nome: "Ichnusa Non Filtrata (33cl)", categoria: "bibite", prezzo: 4.00, ingredienti: "Birra sarda non filtrata a bassa fermentazione" },
    { id: 14, nome: "Coca-Cola / Fanta (33cl)", categoria: "bibite", prezzo: 2.50, ingredienti: "Lattina fresca" },
    { id: 15, nome: "Acqua Naturale / Frizzante (75cl)", categoria: "bibite", prezzo: 2.00, ingredienti: "Bottiglia in vetro" }
];

// ==========================================
// LOGICA DEL SITO (Non serve toccare qui)
// ==========================================
let cart = [];

// 1. Controlla se la pizzeria è aperta ora
function checkOpenStatus() {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    const badgeText = document.getElementById("statusText");
    const badgeDot = document.querySelector(".status-dot");

    const isClosedDay = day === CONFIG.giornoChiusura;
    const isOpenHour = hour >= CONFIG.oraApertura && hour < CONFIG.oraChiusura;

    if (!isClosedDay && isOpenHour) {
        badgeText.textContent = "Aperti Ora • Forno acceso!";
        badgeDot.classList.remove("closed");
    } else if (isClosedDay) {
        badgeText.textContent = "Chiusi oggi (Giorno di riposo)";
        badgeDot.classList.add("closed");
    } else {
        badgeText.textContent = `Chiusi ora • Apriamo alle ${CONFIG.oraApertura}:00`;
        badgeDot.classList.add("closed");
    }
}

// 2. Renderizza il menu
function renderMenu(category = "tutte") {
    const grid = document.getElementById("menuGrid");
    grid.innerHTML = "";

    const filtered = category === "tutte"
        ? MENU_ITEMS
        : MENU_ITEMS.filter(item => item.categoria === category);

    filtered.forEach(item => {
        const card = document.createElement("div");
        card.className = "pizza-card";
        card.innerHTML = `
            <div>
                <div class="pizza-top">
                    <span class="pizza-name">${item.nome}</span>
                    <span class="pizza-price">€ ${item.prezzo.toFixed(2).replace('.', ',')}</span>
                </div>
                <p class="pizza-desc">${item.ingredienti}</p>
            </div>
            <button class="add-btn" onclick="addToCart(${item.id})">+ Aggiungi all'ordine</button>
        `;
        grid.appendChild(card);
    });
}

// 3. Gestione Filtri
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderMenu(btn.dataset.category);
    });
});

// 4. Gestione Carrello Asporto
function addToCart(id) {
    const item = MENU_ITEMS.find(p => p.id === id);
    if (item) {
        cart.push(item);
        updateCartUI();
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById("cartCount").textContent = cart.length;
    const cartItemsContainer = document.getElementById("cartItems");
    const cartTotalEl = document.getElementById("cartTotal");

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-cart">Nessuna pizza selezionata.</p>`;
        cartTotalEl.textContent = "€ 0,00";
        return;
    }

    let total = 0;
    cartItemsContainer.innerHTML = "";

    cart.forEach((item, idx) => {
        total += item.prezzo;
        const row = document.createElement("div");
        row.className = "cart-row";
        row.innerHTML = `
            <span>${item.nome}</span>
            <div>
                <strong>€ ${item.prezzo.toFixed(2).replace('.', ',')}</strong>
                <button class="remove-item" onclick="removeFromCart(${idx})">x</button>
            </div>
        `;
        cartItemsContainer.appendChild(row);
    });

    cartTotalEl.textContent = `€ ${total.toFixed(2).replace('.', ',')}`;
}

// Apertura / Chiusura Modale
const modal = document.getElementById("cartModal");
document.getElementById("openCartBtn").addEventListener("click", () => modal.classList.add("open"));
document.getElementById("closeCartBtn").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

// Invio ordine via WhatsApp
document.getElementById("whatsappOrderBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Aggiungi prima almeno una pizza all'ordine!");
        return;
    }
    let message = "Ciao Pizzeria Blu Moon! Vorrei ordinare d'asporto:\n\n";
    let total = 0;
    cart.forEach(item => {
        message += `- ${item.nome} (€ ${item.prezzo.toFixed(2)})\n`;
        total += item.prezzo;
    });
    message += `\nTotale stimato: € ${total.toFixed(2)}\nA che ora posso passare a ritirare?`;

    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
});

// Inizializzazione al caricamento
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("year").textContent = new Date().getFullYear();
    checkOpenStatus();
    renderMenu();
});