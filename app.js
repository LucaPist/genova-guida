(function () {
const { APARTMENT, PLACES } = window.GENOVA_DATA;

// --- State ---
const state = {
  sortBy: "distance_price",
  group: "all",
  priceTier: "all",
  onlyMenu: false,
  onlyFav: false,
  query: "",
  view: "cards",
  favorites: loadFavorites()
};

function loadFavorites() {
  try {
    const raw = localStorage.getItem("genova_favs");
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem("genova_favs", JSON.stringify([...state.favorites]));
  } catch {}
}

// --- Helpers ---
function formatDistance(meters) {
  if (meters < 1000) return `${meters} m`;
  return `${(meters / 1000).toFixed(1).replace(".", ",")} km`;
}

function formatWalkTime(minutes, meters) {
  if (meters > 6000) return `~25 min in auto`;
  if (minutes >= 60) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h} h ${m} min a piedi`;
  }
  return `${minutes} min a piedi`;
}

function walkingDirectionsUrl(place) {
  const mode = place.walkMeters > 6000 ? "driving" : "walking";
  return `https://www.google.com/maps/dir/?api=1&origin=${APARTMENT.lat},${APARTMENT.lng}&destination=${place.lat},${place.lng}&travelmode=${mode}`;
}

// Combined Proximity + Average Price comparator:
// Groups places into 200m walking proximity bands (~2.5 min walk difference)
// and sorts by average price ascending within each proximity band!
function comparePlaces(a, b, mode) {
  if (mode === "distance") {
    return a.walkMeters - b.walkMeters || (a.avgPrice ?? 999) - (b.avgPrice ?? 999);
  }
  if (mode === "price_asc") {
    const pa = a.avgPrice ?? 999;
    const pb = b.avgPrice ?? 999;
    return pa - pb || a.walkMeters - b.walkMeters;
  }
  if (mode === "price_desc") {
    const pa = a.avgPrice ?? -1;
    const pb = b.avgPrice ?? -1;
    return pb - pa || a.walkMeters - b.walkMeters;
  }
  if (mode === "rating") {
    return b.rating - a.rating || b.reviews - a.reviews || a.walkMeters - b.walkMeters;
  }
  // Default: "distance_price" -> fascia di vicinanza (scaglioni da 200m) + prezzo medio crescente
  const bandA = Math.floor(a.walkMeters / 200);
  const bandB = Math.floor(b.walkMeters / 200);
  if (bandA !== bandB) return bandA - bandB;
  const pa = a.avgPrice ?? 999;
  const pb = b.avgPrice ?? 999;
  return pa - pb || a.walkMeters - b.walkMeters;
}

function matchesFilters(place) {
  if (state.group !== "all" && place.group !== state.group) return false;
  if (state.priceTier !== "all" && String(place.priceTier) !== state.priceTier) return false;
  if (state.onlyMenu && !place.menuUrl) return false;
  if (state.onlyFav && !state.favorites.has(place.id)) return false;
  if (state.query) {
    const hay = `${place.name} ${place.category} ${place.specialty} ${place.address}`.toLowerCase();
    if (!hay.includes(state.query)) return false;
  }
  return true;
}

// --- Modern Web Guidance: Reorder existing DOM nodes without recreating ---
function reorder(container, orderedNodes) {
  const move = Object.hasOwn(Element.prototype, "moveBefore")
    ? (node) => container.moveBefore(node, null)
    : (node) => container.append(node);

  for (const node of orderedNodes) move(node);
}

function reorderWithTransition(container, updateFn) {
  if (container.startViewTransition) {
    container.startViewTransition(updateFn);
  } else if (document.startViewTransition) {
    document.startViewTransition(updateFn);
  } else {
    updateFn();
  }
}

// --- Build persistent DOM nodes once ---
const cardsContainer = document.getElementById("cardsView");
const tableBody = document.getElementById("tableBody");
const statusEl = document.getElementById("reorder-status");
const summaryEl = document.getElementById("resultsSummary");
const emptyStateEl = document.getElementById("emptyState");
const favCountEl = document.getElementById("favCount");

const cardNodes = new Map();
const rowNodes = new Map();
const markers = new Map();
let mapInstance = null;

function createCardElement(place) {
  const article = document.createElement("article");
  article.className = "place-card";
  article.dataset.id = String(place.id);

  const isFav = state.favorites.has(place.id);
  const priceText = place.avgPrice ? `~${place.avgPrice} € (${place.priceRange})` : place.priceRange;

  const menuActionHtml = place.menuUrl
    ? `<a href="${place.menuUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-menu btn-sm">📖 ${place.menuLabel || "Vedi Menù"} ↗</a>`
    : `<span class="no-menu-tag">Menù online non presente</span>`;

  const websiteHtml = place.websiteUrl && place.websiteUrl !== place.menuUrl
    ? `<a href="${place.websiteUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-subtle btn-sm">Sito ↗</a>`
    : "";

  const alertHtml = place.alert
    ? `<div class="card-alert">⚠️ ${place.alert}</div>`
    : "";

  article.innerHTML = `
    <div>
      <div class="card-top">
        <div class="rank-title">
          <span class="rank-badge" data-rank>#1</span>
          <div>
            <h3 class="card-title">${place.name}</h3>
            <p class="card-cat">${place.category} · ★ ${place.rating.toFixed(1).replace(".", ",")} (${place.reviews.toLocaleString("it-IT")})</p>
          </div>
        </div>
        <button type="button" class="fav-btn" aria-pressed="${isFav}" aria-label="Salva ${place.name} tra i preferiti" title="Salva nei preferiti">★</button>
      </div>

      <div class="metrics-row" style="margin-top: 0.7rem;">
        <span class="metric-tag metric-distance">🚶 ${formatDistance(place.walkMeters)} · ${formatWalkTime(place.walkMinutes, place.walkMeters)}</span>
        <span class="metric-tag metric-price">💶 ${priceText}</span>
      </div>

      <p class="card-desc" style="margin-top: 0.65rem;">${place.specialty}</p>
    </div>

    <div style="display:flex; flex-direction:column; gap:0.65rem;">
      ${alertHtml}
      <div class="card-meta">
        <span>📍 ${place.address}</span>
        <span>🕒 ${place.hoursNote}</span>
      </div>

      <div class="card-actions">
        ${menuActionHtml}
        <a href="${walkingDirectionsUrl(place)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Percorso ↗</a>
        <button type="button" class="btn btn-subtle btn-sm" data-focus-map="${place.id}">Mappa</button>
        ${websiteHtml}
      </div>
    </div>
  `;

  const favBtn = article.querySelector(".fav-btn");
  favBtn.addEventListener("click", () => toggleFavorite(place.id));

  const mapBtn = article.querySelector("[data-focus-map]");
  mapBtn.addEventListener("click", () => focusPlaceOnMap(place.id));

  return article;
}

function createRowElement(place) {
  const tr = document.createElement("tr");
  tr.dataset.id = String(place.id);

  const priceText = place.avgPrice ? `~${place.avgPrice} € (${place.priceRange})` : place.priceRange;
  const menuCell = place.menuUrl
    ? `<a href="${place.menuUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-menu btn-sm">📖 ${place.menuLabel || "Menù"} ↗</a>`
    : `<span class="no-menu-tag">No menù online</span>`;

  tr.innerHTML = `
    <td><strong data-rank>#1</strong></td>
    <td>
      <strong>${place.name}</strong><br>
      <small class="muted">${place.category} · ${place.address}</small>
      ${place.alert ? `<br><small style="color:var(--warn-text);font-weight:600;">⚠️ ${place.alert}</small>` : ""}
    </td>
    <td>
      <strong>${formatDistance(place.walkMeters)}</strong><br>
      <small class="muted">${formatWalkTime(place.walkMinutes, place.walkMeters)}</small>
    </td>
    <td><strong>${priceText}</strong></td>
    <td>★ ${place.rating.toFixed(1).replace(".", ",")} <small class="muted">(${place.reviews.toLocaleString("it-IT")})</small></td>
    <td>
      <div class="table-actions">
        ${menuCell}
        <a href="${walkingDirectionsUrl(place)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Percorso ↗</a>
      </div>
    </td>
  `;
  return tr;
}

function initDomNodes() {
  // Stats
  document.getElementById("statUnder5").textContent = String(PLACES.filter((p) => p.walkMinutes <= 5).length);
  document.getElementById("statMenus").textContent = String(PLACES.filter((p) => Boolean(p.menuUrl)).length);
  document.getElementById("statCheap").textContent = String(PLACES.filter((p) => p.avgPrice !== null && p.avgPrice <= 15).length);

  for (const place of PLACES) {
    const card = createCardElement(place);
    const row = createRowElement(place);
    cardNodes.set(place.id, card);
    rowNodes.set(place.id, row);
    cardsContainer.append(card);
    tableBody.append(row);
  }
  updateFavCounter();
}

function toggleFavorite(id) {
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
  } else {
    state.favorites.add(id);
  }
  saveFavorites();
  const card = cardNodes.get(id);
  if (card) {
    const btn = card.querySelector(".fav-btn");
    btn.setAttribute("aria-pressed", String(state.favorites.has(id)));
  }
  updateFavCounter();
  if (state.onlyFav) applySortAndFilters(false);
}

function updateFavCounter() {
  favCountEl.textContent = String(state.favorites.size);
}

const SORT_LABELS = {
  distance_price: "vicinanza a piedi e prezzo medio",
  distance: "vicinanza all'appartamento",
  price_asc: "prezzo medio crescente",
  price_desc: "prezzo medio decrescente",
  rating: "valutazione Google"
};

function applySortAndFilters(animate = true) {
  const sorted = [...PLACES].sort((a, b) => comparePlaces(a, b, state.sortBy));
  const orderedCards = [];
  const orderedRows = [];
  let visibleCount = 0;

  for (const place of sorted) {
    const isVisible = matchesFilters(place);
    const card = cardNodes.get(place.id);
    const row = rowNodes.get(place.id);

    card.hidden = !isVisible;
    row.hidden = !isVisible;

    if (isVisible) {
      visibleCount += 1;
      card.querySelector("[data-rank]").textContent = `#${visibleCount}`;
      row.querySelector("[data-rank]").textContent = `#${visibleCount}`;
      updateMarkerRank(place.id, visibleCount, true);
    } else {
      updateMarkerRank(place.id, null, false);
    }

    orderedCards.push(card);
    orderedRows.push(row);
  }

  const doDomMove = () => {
    reorder(cardsContainer, orderedCards);
    reorder(tableBody, orderedRows);
  };

  if (animate && state.view === "cards") {
    reorderWithTransition(cardsContainer, doDomMove);
  } else {
    doDomMove();
  }

  emptyStateEl.hidden = visibleCount > 0;
  document.getElementById("tableView").hidden = state.view !== "table" || visibleCount === 0;
  cardsContainer.hidden = state.view !== "cards" || visibleCount === 0;

  const label = SORT_LABELS[state.sortBy] || "vicinanza";
  summaryEl.innerHTML = `Mostrando <strong>${visibleCount}</strong> su ${PLACES.length} luoghi · ordinati per <strong>${label}</strong>`;
  statusEl.textContent = `Classifica aggiornata per ${label}: ${visibleCount} luoghi visibili`;
}

// --- Leaflet Interactive Map ---
function initMap() {
  if (typeof L === "undefined") {
    document.getElementById("mapContainer").hidden = true;
    return;
  }

  mapInstance = L.map("map", { scrollWheelZoom: false }).setView([APARTMENT.lat, APARTMENT.lng], 16);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mapInstance);

  // Walking radius rings (250m & 500m)
  L.circle([APARTMENT.lat, APARTMENT.lng], {
    radius: 250,
    color: "#0d6e6e",
    weight: 1.5,
    dashArray: "5, 5",
    fillColor: "#0d6e6e",
    fillOpacity: 0.05
  }).addTo(mapInstance);

  L.circle([APARTMENT.lat, APARTMENT.lng], {
    radius: 500,
    color: "#c83e2b",
    weight: 1.2,
    dashArray: "6, 6",
    fillOpacity: 0.02
  }).addTo(mapInstance);

  // Home marker
  const homeIcon = L.divIcon({
    className: "custom-pin home-pin",
    html: "🏠",
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  });

  L.marker([APARTMENT.lat, APARTMENT.lng], { icon: homeIcon, zIndexOffset: 1000 })
    .addTo(mapInstance)
    .bindPopup(`<strong>🏠 ${APARTMENT.name}</strong><br>${APARTMENT.address}<br><small>Punto di partenza (0 m)</small>`);

  // Place markers
  for (const place of PLACES) {
    const icon = L.divIcon({
      className: "custom-pin",
      html: `<span>•</span>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    const priceInfo = place.avgPrice ? `~${place.avgPrice} €` : place.priceRange;
    const menuLink = place.menuUrl
      ? `<a href="${place.menuUrl}" target="_blank" rel="noopener">📖 Menù ↗</a> · `
      : "";

    const marker = L.marker([place.lat, place.lng], { icon })
      .addTo(mapInstance)
      .bindPopup(`
        <strong>${place.name}</strong><br>
        <small>${place.category}</small><br>
        🚶 <strong>${formatDistance(place.walkMeters)}</strong> (${formatWalkTime(place.walkMinutes, place.walkMeters)}) · 💶 <strong>${priceInfo}</strong><br>
        ${menuLink}<a href="${walkingDirectionsUrl(place)}" target="_blank" rel="noopener">Percorso a piedi ↗</a>
      `);

    markers.set(place.id, marker);
  }
}

function updateMarkerRank(id, rank, visible) {
  const marker = markers.get(id);
  if (!marker || typeof L === "undefined") return;
  if (!visible) {
    marker.setOpacity(0.2);
    return;
  }
  marker.setOpacity(1);
  const icon = L.divIcon({
    className: "custom-pin",
    html: `<span>${rank}</span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });
  marker.setIcon(icon);
}

function focusPlaceOnMap(id) {
  const place = PLACES.find((p) => p.id === id);
  const marker = markers.get(id);
  const mapWrapper = document.getElementById("mapContainer");
  if (mapWrapper.hidden) {
    mapWrapper.hidden = false;
    document.getElementById("toggleMapBtn").textContent = "Comprimi mappa";
    document.getElementById("toggleMapBtn").setAttribute("aria-expanded", "true");
    mapInstance?.invalidateSize();
  }
  if (place && mapInstance && marker) {
    document.getElementById("map").scrollIntoView({ behavior: "smooth", block: "center" });
    mapInstance.setView([place.lat, place.lng], 17);
    marker.openPopup();
  }
}

// --- Two-state Dark Mode Toggle (Modern Web Guidance compliant) ---
function setupThemeToggle() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const btn = document.getElementById("themeToggle");

  btn.addEventListener("click", () => {
    const sysDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const sysScheme = sysDark ? "dark" : "light";
    let stored = null;
    try {
      stored = localStorage.getItem("color-scheme");
    } catch {}

    const currentRendered = stored === "dark" || stored === "light" ? stored : sysScheme;
    const target = currentRendered === "dark" ? "light" : "dark";

    if (target === sysScheme) {
      try {
        localStorage.removeItem("color-scheme");
      } catch {}
      meta.content = "light dark";
    } else {
      try {
        localStorage.setItem("color-scheme", target);
      } catch {}
      meta.content = target;
    }
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      meta.content = e.newValue ?? "light dark";
    }
  });
}

// --- Light-Dismiss Dialog + Safari fallback (Modern Web Guidance compliant) ---
function setupDialogs() {
  const dialog = document.getElementById("stayDialog");
  const openBtn = document.getElementById("openStayBtn");

  openBtn.addEventListener("click", () => {
    dialog.showModal();
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (isDialogContent) return;
      dialog.close();
    });
  }
}

// --- Event Listeners ---
function setupControls() {
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    applySortAndFilters(true);
  });

  document.getElementById("priceFilter").addEventListener("change", (e) => {
    state.priceTier = e.target.value;
    applySortAndFilters(true);
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.query = e.target.value.trim().toLowerCase();
    applySortAndFilters(false);
  });

  document.getElementById("onlyMenuCheck").addEventListener("change", (e) => {
    state.onlyMenu = e.target.checked;
    applySortAndFilters(true);
  });

  document.getElementById("onlyFavCheck").addEventListener("change", (e) => {
    state.onlyFav = e.target.checked;
    applySortAndFilters(true);
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach((c) => {
        c.classList.remove("active");
        c.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("active");
      chip.setAttribute("aria-pressed", "true");
      state.group = chip.dataset.group;
      applySortAndFilters(true);
    });
  });

  const viewCardsBtn = document.getElementById("viewCardsBtn");
  const viewTableBtn = document.getElementById("viewTableBtn");

  viewCardsBtn.addEventListener("click", () => {
    state.view = "cards";
    viewCardsBtn.classList.add("active");
    viewCardsBtn.setAttribute("aria-pressed", "true");
    viewTableBtn.classList.remove("active");
    viewTableBtn.setAttribute("aria-pressed", "false");
    applySortAndFilters(false);
  });

  viewTableBtn.addEventListener("click", () => {
    state.view = "table";
    viewTableBtn.classList.add("active");
    viewTableBtn.setAttribute("aria-pressed", "true");
    viewCardsBtn.classList.remove("active");
    viewCardsBtn.setAttribute("aria-pressed", "false");
    applySortAndFilters(false);
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.group = "all";
    state.priceTier = "all";
    state.onlyMenu = false;
    state.onlyFav = false;
    state.query = "";
    document.getElementById("priceFilter").value = "all";
    document.getElementById("searchInput").value = "";
    document.getElementById("onlyMenuCheck").checked = false;
    document.getElementById("onlyFavCheck").checked = false;
    document.querySelectorAll(".chip").forEach((c) => {
      const isAll = c.dataset.group === "all";
      c.classList.toggle("active", isAll);
      c.setAttribute("aria-pressed", String(isAll));
    });
    applySortAndFilters(true);
  });

  document.getElementById("centerAptBtn").addEventListener("click", () => {
    mapInstance?.setView([APARTMENT.lat, APARTMENT.lng], 16);
  });

  document.getElementById("fitAllBtn").addEventListener("click", () => {
    if (!mapInstance) return;
    // Fit Genoa urban places (exclude Serra Riccò 19km away so city zoom remains useful)
    const urbanCoords = PLACES.filter((p) => p.walkMeters < 6000).map((p) => [p.lat, p.lng]);
    urbanCoords.push([APARTMENT.lat, APARTMENT.lng]);
    mapInstance.fitBounds(urbanCoords, { padding: [30, 30] });
  });

  document.getElementById("toggleMapBtn").addEventListener("click", (e) => {
    const wrapper = document.getElementById("mapContainer");
    const isHidden = !wrapper.hidden;
    wrapper.hidden = isHidden;
    e.currentTarget.textContent = isHidden ? "Espandi mappa" : "Comprimi mappa";
    e.currentTarget.setAttribute("aria-expanded", String(!isHidden));
    if (!isHidden) mapInstance?.invalidateSize();
  });
}

// --- Boot ---
initDomNodes();
initMap();
setupThemeToggle();
setupDialogs();
setupControls();
applySortAndFilters(false);
})();
