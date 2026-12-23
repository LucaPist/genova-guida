(function () {
  const { APARTMENT, PLACES } = window.GENOVA_DATA;
  const { BOOKINGS, DAYS_META, TOURS } = window.GENOVA_TOURS;

  // --- App State ---
  const state = {
    activeSection: "viaggio",
    activeTourId: "genova-g1",
    sortBy: "distance_price",
    group: "all",
    priceTier: "all",
    onlyMenu: false,
    onlyFav: false,
    query: "",
    view: "cards",
    favorites: loadFavorites(),
    customItems: loadCustomItems()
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

  function loadCustomItems() {
    const defaultAnnunziata = {
      id: "seed-annunziata",
      day: "2026-12-26",
      time: "09:15",
      type: "visit",
      title: "Slot Libero · Basilica della SS. Annunziata del Vastato",
      notes: "Piazza della Nunziata, 4 (1,0 km · 14 min a piedi da casa). Capolavoro d'oro del Barocco genovese, ingresso gratuito tutti i giorni 07:30–20:00. Già inclusa anche nel giro a piedi del Giorno 2 (pomeriggio 25/12): puoi tenerla qui o spostarla con ✎!",
      url: "https://basilicaannunziatadelvastato.it/",
      tourId: "genova-g2",
      done: false
    };
    try {
      const raw = localStorage.getItem("genova_custom_plan_v1");
      const items = raw ? JSON.parse(raw) : [];
      if (!localStorage.getItem("genova_seed_annunziata_v1")) {
        if (!items.some((i) => i.id === "seed-annunziata")) {
          items.push(defaultAnnunziata);
        }
        localStorage.setItem("genova_custom_plan_v1", JSON.stringify(items));
        localStorage.setItem("genova_seed_annunziata_v1", "1");
      }
      return items;
    } catch {
      return [defaultAnnunziata];
    }
  }

  function saveCustomItems() {
    try {
      localStorage.setItem("genova_custom_plan_v1", JSON.stringify(state.customItems));
    } catch {}
  }

  // Import shared plan from URL hash (#share=...) if opened by travel companions
  function checkUrlSharedPlan() {
    try {
      if (!location.hash.startsWith("#share=")) return;
      const encoded = location.hash.slice(7);
      const json = decodeURIComponent(escape(atob(encoded)));
      const parsed = JSON.parse(json);
      if (Array.isArray(parsed.items)) {
        const existingIds = new Set(state.customItems.map((i) => i.id));
        let added = 0;
        for (const item of parsed.items) {
          if (item && item.id && !existingIds.has(item.id)) {
            state.customItems.push(item);
            added += 1;
          }
        }
        if (added > 0) {
          saveCustomItems();
          showToast(`Importate ${added} tappe condivise nel tuo viaggio!`);
        }
      }
      history.replaceState(null, "", location.pathname + location.search);
    } catch {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  // --- Navigation between 3 top-level sections ---
  function switchSection(secName) {
    state.activeSection = secName;
    for (const id of ["viaggio", "tour", "locali"]) {
      document.getElementById(`sec-${id}`).hidden = id !== secName;
    }
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      if (btn.dataset.nav === secName) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    window.scrollTo({ top: 0, behavior: "instant" });

    if (secName === "tour") {
      setTimeout(() => {
        ensureTourMap();
        renderActiveTour();
        tourMap?.invalidateSize();
      }, 30);
    } else if (secName === "locali" && !document.getElementById("placesMapWrap").hidden) {
      setTimeout(() => placesMap?.invalidateSize(), 30);
    }
  }

  // =========================================================
  // SEZIONE 1: IL TUO VIAGGIO (Timeline + Smartphone Custom Planner)
  // =========================================================
  const TYPE_BADGES = {
    daytrip: { label: "🚆 Gita", cls: "tag-blue" },
    food: { label: "🍽️ Cibo", cls: "tag-accent" },
    visit: { label: "🏛️ Visita", cls: "tag-home" },
    note: { label: "📝 Nota", cls: "tag-amber" }
  };

  function renderTimeline() {
    const container = document.getElementById("tripTimeline");
    container.innerHTML = "";

    for (const dayMeta of DAYS_META) {
      const fixedForDay = BOOKINGS.filter((b) => b.day === dayMeta.key);
      const customForDay = state.customItems.filter((c) => c.day === dayMeta.key);

      const combined = [
        ...fixedForDay.map((b) => ({ ...b, isFixed: true })),
        ...customForDay.map((c) => ({ ...c, isFixed: false }))
      ].sort((a, b) => (a.time || "99:99").localeCompare(b.time || "99:99"));

      const groupEl = document.createElement("section");
      groupEl.className = "day-group";

      const addForDayBtn = `<button type="button" class="btn btn-subtle btn-xs" data-add-day="${dayMeta.key}">＋ Aggiungi</button>`;

      let itemsHtml = "";
      if (combined.length === 0) {
        itemsHtml = `<p class="day-empty">Nessuna prenotazione fissa — giornata libera per Genova Mare o gita a Nizza / Monte Carlo / Cannes.</p>`;
      } else {
        itemsHtml = `<div class="day-items">${combined.map(renderTimelineItemHtml).join("")}</div>`;
      }

      groupEl.innerHTML = `
        <div class="day-header">
          <h4>${dayMeta.label}</h4>
          ${addForDayBtn}
        </div>
        ${itemsHtml}
      `;

      container.append(groupEl);
    }

    // Bind timeline events
    container.querySelectorAll("[data-add-day]").forEach((btn) => {
      btn.addEventListener("click", () => openAddPlanDialog({ day: btn.dataset.addDay }));
    });
    container.querySelectorAll("[data-toggle-done]").forEach((btn) => {
      btn.addEventListener("click", () => toggleCustomDone(btn.dataset.toggleDone));
    });
    container.querySelectorAll("[data-edit-custom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.customItems.find((i) => i.id === btn.dataset.editCustom);
        if (item) openAddPlanDialog(item);
      });
    });
    container.querySelectorAll("[data-del-custom]").forEach((btn) => {
      btn.addEventListener("click", () => deleteCustomItem(btn.dataset.delCustom));
    });
    container.querySelectorAll("[data-goto-tour]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTourId = btn.dataset.gotoTour;
        switchSection("tour");
      });
    });
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function renderTimelineItemHtml(item) {
    if (item.isFixed) {
      const tagClass = item.type === "food" ? "tag-accent" : item.type === "visit" ? "tag-blue" : "tag-home";
      const menuBtn = item.menuUrl
        ? `<a href="${escapeHtml(item.menuUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-menu btn-xs">📖 ${escapeHtml(item.menuLabel || "Menù")} ↗</a>`
        : "";
      const officialBtn = item.officialUrl
        ? `<a href="${escapeHtml(item.officialUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-subtle btn-xs">${escapeHtml(item.officialLabel || "Link Ufficiale")} ↗</a>`
        : "";
      const dirBtn = item.directionsUrl && item.directionsUrl !== item.officialUrl
        ? `<a href="${escapeHtml(item.directionsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-xs">🚶 Percorso ↗</a>`
        : "";

      return `
        <article class="t-item is-booked">
          <div class="t-top">
            <div class="t-time-badge">
              <span class="t-time">${escapeHtml(item.time)}</span>
              <span class="tag ${tagClass}">${escapeHtml(item.badge)}</span>
            </div>
            <small class="muted">${escapeHtml(item.walkInfo || "")}</small>
          </div>
          <h5 class="t-title">${escapeHtml(item.title)}</h5>
          <p class="t-sub">📍 ${escapeHtml(item.subtitle)} · <strong>${escapeHtml(item.party)}</strong></p>
          <p class="t-notes">${escapeHtml(item.notes)}</p>
          <div class="t-actions">
            ${menuBtn}
            ${dirBtn}
            ${officialBtn}
          </div>
        </article>
      `;
    }

    // Custom smartphone item
    const badgeInfo = TYPE_BADGES[item.type] || TYPE_BADGES.note;
    const doneCls = item.done ? "is-done" : "";
    const urlBtn = item.url
      ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-menu btn-xs">Apri link ↗</a>`
      : "";
    const tourBtn = item.tourId
      ? `<button type="button" class="btn btn-primary btn-xs" data-goto-tour="${escapeHtml(item.tourId)}">🗺️ Apri mappa giro</button>`
      : "";

    return `
      <article class="t-item ${doneCls}">
        <div class="t-top">
          <div class="t-time-badge">
            ${item.time ? `<span class="t-time">${escapeHtml(item.time)}</span>` : ""}
            <span class="tag ${badgeInfo.cls}">${badgeInfo.label}</span>
          </div>
          <div style="display:flex; gap:0.25rem;">
            <button type="button" class="btn btn-subtle btn-xs" data-toggle-done="${escapeHtml(item.id)}" title="Segna completato">${item.done ? "↩ Riapri" : "✓ Fatto"}</button>
            <button type="button" class="btn btn-subtle btn-xs" data-edit-custom="${escapeHtml(item.id)}" aria-label="Modifica">✎</button>
            <button type="button" class="btn btn-subtle btn-xs" data-del-custom="${escapeHtml(item.id)}" aria-label="Elimina">✕</button>
          </div>
        </div>
        <h5 class="t-title">${escapeHtml(item.title)}</h5>
        ${item.notes ? `<p class="t-notes">${escapeHtml(item.notes)}</p>` : ""}
        ${urlBtn || tourBtn ? `<div class="t-actions">${tourBtn}${urlBtn}</div>` : ""}
      </article>
    `;
  }

  function openAddPlanDialog(prefill = {}) {
    const dialog = document.getElementById("addPlanDialog");
    document.getElementById("planEditId").value = prefill.id || "";
    document.getElementById("addPlanTitle").textContent = prefill.id ? "Modifica tappa" : "Aggiungi al tuo viaggio";
    document.getElementById("planDay").value = prefill.day || "2026-12-26";
    document.getElementById("planTime").value = prefill.time ?? "10:00";
    document.getElementById("planType").value = prefill.type || "daytrip";
    document.getElementById("planTitleInput").value = prefill.title || "";
    document.getElementById("planNotesInput").value = prefill.notes || "";
    document.getElementById("planUrlInput").value = prefill.url || "";
    dialog.dataset.tourId = prefill.tourId || "";
    dialog.showModal();
  }

  function toggleCustomDone(id) {
    const item = state.customItems.find((i) => i.id === id);
    if (!item) return;
    item.done = !item.done;
    saveCustomItems();
    renderTimeline();
  }

  function deleteCustomItem(id) {
    state.customItems = state.customItems.filter((i) => i.id !== id);
    saveCustomItems();
    renderTimeline();
    showToast("Tappa rimossa dal viaggio");
  }

  async function sharePlanLink() {
    const payload = { items: state.customItems };
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    const url = `${location.origin}${location.pathname}#share=${encoded}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Il nostro piano Genova & Costa Azzurra (24–27 Dic)",
          text: "Ecco il nostro programma aggiornato con prenotazioni, tour e tappe:",
          url
        });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast("Link del piano copiato! Incollalo su WhatsApp.");
    } catch {
      prompt("Copia questo link per condividere il piano:", url);
    }
  }

  // =========================================================
  // SEZIONE 2: TOUR A PIEDI & MAPPA ITINERARIO
  // =========================================================
  let tourMap = null;
  let tourLayerGroup = null;

  const STOP_TYPE_LABELS = {
    poi: { badge: "🏛️ Palazzo / Punto d'Interesse", cls: "tag-blue" },
    colazione: { badge: "☕ Colazione & Dolce", cls: "tag-amber" },
    stuzzicare: { badge: "🥂 Bere & Stuzzicare", cls: "tag-home" },
    pasto: { badge: "⭐ Tappa Prenotata", cls: "tag-accent" }
  };

  function buildTourGoogleMapsUrl(tour) {
    const stops = tour.stops;
    if (!stops.length) return "#";
    const origin = `${stops[0].lat},${stops[0].lng}`;
    const dest = `${stops[stops.length - 1].lat},${stops[stops.length - 1].lng}`;
    const middle = stops.slice(1, -1).map((s) => `${s.lat},${s.lng}`).join("|");
    const wpParam = middle ? `&waypoints=${encodeURIComponent(middle)}` : "";
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}${wpParam}&travelmode=walking`;
  }

  function initTourSelector() {
    const sel = document.getElementById("tourSelector");
    sel.innerHTML = "";
    for (const tour of TOURS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tour-pill-btn";
      btn.dataset.tourId = tour.id;
      btn.setAttribute("aria-pressed", String(tour.id === state.activeTourId));
      btn.textContent = tour.pill;
      btn.addEventListener("click", () => {
        state.activeTourId = tour.id;
        renderActiveTour();
        btn.scrollIntoView({ block: "nearest", inline: "nearest" });
      });
      sel.append(btn);
    }
  }

  function ensureTourMap() {
    if (tourMap || typeof L === "undefined") return;
    tourMap = L.map("tourMap", { scrollWheelZoom: false }).setView([44.4082, 8.9305], 15);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap"
    }).addTo(tourMap);
    tourLayerGroup = L.layerGroup().addTo(tourMap);
  }

  function renderActiveTour() {
    const tour = TOURS.find((t) => t.id === state.activeTourId) || TOURS[0];

    document.querySelectorAll(".tour-pill-btn").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.tourId === tour.id));
    });

    document.getElementById("tourScopeTag").textContent = tour.pill;
    document.getElementById("tourTitle").textContent = tour.title;
    document.getElementById("tourSubtitle").textContent = tour.subtitle;
    document.getElementById("tourDurationPill").textContent = `⏱️ ${tour.duration}`;
    document.getElementById("tourDistancePill").textContent = `🚶 ${tour.distance}`;
    document.getElementById("tourLogistics").textContent = `💡 Logistica: ${tour.logistics}`;
    document.getElementById("tourGoogleMapsBtn").href = buildTourGoogleMapsUrl(tour);

    // Render stops cards
    const listEl = document.getElementById("tourStopsList");
    listEl.innerHTML = "";
    const latlngs = [];

    if (tourLayerGroup) tourLayerGroup.clearLayers();

    tour.stops.forEach((stop, idx) => {
      const stepNum = idx + 1;
      const tInfo = STOP_TYPE_LABELS[stop.type] || STOP_TYPE_LABELS.poi;
      latlngs.push([stop.lat, stop.lng]);

      const singleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${stop.lat},${stop.lng}`;

      const card = document.createElement("article");
      card.className = "stop-card";
      card.innerHTML = `
        <div class="stop-num type-${stop.type}">${stepNum}</div>
        <div class="stop-body">
          <div class="stop-head">
            <span class="tag ${tInfo.cls}">${tInfo.badge}</span>
            <small class="muted"><strong>${escapeHtml(stop.time)}</strong></small>
          </div>
          <h4 class="stop-title">${escapeHtml(stop.name)}</h4>
          <p class="stop-why">${escapeHtml(stop.why)}</p>
          <p class="stop-tip">💡 ${escapeHtml(stop.tip)}</p>
          <div class="stop-actions">
            <button type="button" class="btn btn-subtle btn-xs" data-focus-stop="${idx}">Mostra in mappa</button>
            <a href="${singleMapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-subtle btn-xs">Google Maps ↗</a>
          </div>
        </div>
      `;
      listEl.append(card);

      if (tourLayerGroup && typeof L !== "undefined") {
        const icon = L.divIcon({
          className: `custom-pin pin-${stop.type}`,
          html: `<span>${stepNum}</span>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });
        const marker = L.marker([stop.lat, stop.lng], { icon })
          .bindPopup(`<strong>${stepNum}. ${escapeHtml(stop.name)}</strong><br><small>${tInfo.badge} · ${escapeHtml(stop.time)}</small>`);
        tourLayerGroup.addLayer(marker);

        card.querySelector("[data-focus-stop]").addEventListener("click", () => {
          document.getElementById("tourMap").scrollIntoView({ behavior: "smooth", block: "center" });
          tourMap.setView([stop.lat, stop.lng], 17);
          marker.openPopup();
        });
      }
    });

    if (tourMap && tourLayerGroup && latlngs.length > 1) {
      const poly = L.polyline(latlngs, {
        color: "#c23b28",
        weight: 3.5,
        opacity: 0.8,
        dashArray: "7, 7"
      });
      tourLayerGroup.addLayer(poly);
      tourMap.fitBounds(latlngs, { padding: [28, 28] });
    }
  }

  // =========================================================
  // SEZIONE 3: CLASSIFICA 35 LOCALI & MENÙ
  // =========================================================
  const cardsContainer = document.getElementById("cardsView");
  const tableBody = document.getElementById("tableBody");
  const statusEl = document.getElementById("reorder-status");
  const summaryEl = document.getElementById("resultsSummary");
  const emptyStateEl = document.getElementById("emptyState");
  const favCountEl = document.getElementById("favCount");

  const cardNodes = new Map();
  const rowNodes = new Map();
  const placeMarkers = new Map();
  let placesMap = null;

  function formatDistance(meters) {
    if (meters < 1000) return `${meters} m`;
    return `${(meters / 1000).toFixed(1).replace(".", ",")} km`;
  }

  function formatWalkTime(minutes, meters) {
    if (meters > 6000) return `~25 min auto`;
    if (minutes >= 60) return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
    return `${minutes} min`;
  }

  function walkingDirectionsUrl(place) {
    const mode = place.walkMeters > 6000 ? "driving" : "walking";
    return `https://www.google.com/maps/dir/?api=1&origin=${APARTMENT.lat},${APARTMENT.lng}&destination=${place.lat},${place.lng}&travelmode=${mode}`;
  }

  function comparePlaces(a, b, mode) {
    if (mode === "distance") {
      return a.walkMeters - b.walkMeters || (a.avgPrice ?? 999) - (b.avgPrice ?? 999);
    }
    if (mode === "price_asc") {
      return (a.avgPrice ?? 999) - (b.avgPrice ?? 999) || a.walkMeters - b.walkMeters;
    }
    if (mode === "price_desc") {
      return (b.avgPrice ?? -1) - (a.avgPrice ?? -1) || a.walkMeters - b.walkMeters;
    }
    if (mode === "rating") {
      return b.rating - a.rating || b.reviews - a.reviews || a.walkMeters - b.walkMeters;
    }
    const bandA = Math.floor(a.walkMeters / 200);
    const bandB = Math.floor(b.walkMeters / 200);
    if (bandA !== bandB) return bandA - bandB;
    return (a.avgPrice ?? 999) - (b.avgPrice ?? 999) || a.walkMeters - b.walkMeters;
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

  function createCardElement(place) {
    const article = document.createElement("article");
    article.className = "place-card";
    const isFav = state.favorites.has(place.id);
    const priceText = place.avgPrice ? `~${place.avgPrice} € (${place.priceRange})` : place.priceRange;

    const menuHtml = place.menuUrl
      ? `<a href="${place.menuUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-menu btn-xs">📖 ${place.menuLabel || "Menù"} ↗</a>`
      : `<span class="no-menu-tag">No menù web</span>`;

    const alertHtml = place.alert ? `<div class="card-alert">⚠️ ${place.alert}</div>` : "";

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
          <button type="button" class="fav-btn" aria-pressed="${isFav}" aria-label="Salva ${place.name} nei preferiti">★</button>
        </div>

        <div class="metrics-row" style="margin-top:0.55rem;">
          <span class="metric-tag metric-distance">🚶 ${formatDistance(place.walkMeters)} · ${formatWalkTime(place.walkMinutes, place.walkMeters)}</span>
          <span class="metric-tag metric-price">💶 ${priceText}</span>
        </div>

        <p class="card-desc" style="margin-top:0.55rem;">${place.specialty}</p>
      </div>

      <div style="display:flex; flex-direction:column; gap:0.5rem;">
        ${alertHtml}
        <div class="card-meta">
          <span>📍 ${place.address}</span>
          <span>🕒 ${place.hoursNote}</span>
        </div>
        <div class="card-actions">
          ${menuHtml}
          <a href="${walkingDirectionsUrl(place)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-xs">Percorso ↗</a>
          <button type="button" class="btn btn-subtle btn-xs" data-plan-place="${place.id}">＋ Viaggio</button>
        </div>
      </div>
    `;

    article.querySelector(".fav-btn").addEventListener("click", () => toggleFavorite(place.id));
    article.querySelector("[data-plan-place]").addEventListener("click", () => {
      openAddPlanDialog({
        day: "2026-12-26",
        time: place.group === "dolci" ? "09:30" : place.group === "aperitivo" ? "18:30" : "13:00",
        type: "food",
        title: `${place.name} (${place.category})`,
        notes: `${place.address} · ${formatDistance(place.walkMeters)} da casa (${priceText})`,
        url: place.menuUrl || walkingDirectionsUrl(place)
      });
    });

    return article;
  }

  function createRowElement(place) {
    const tr = document.createElement("tr");
    const priceText = place.avgPrice ? `~${place.avgPrice} €` : "Info";
    const menuCell = place.menuUrl
      ? `<a href="${place.menuUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-menu btn-xs">Menù ↗</a>`
      : `<span class="no-menu-tag">—</span>`;

    tr.innerHTML = `
      <td><strong data-rank>#1</strong></td>
      <td>
        <strong>${place.name}</strong><br>
        <small class="muted">${place.category}</small>
      </td>
      <td><strong>${formatDistance(place.walkMeters)}</strong><br><small class="muted">${formatWalkTime(place.walkMinutes, place.walkMeters)}</small></td>
      <td><strong>${priceText}</strong></td>
      <td>
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
          ${menuCell}
          <a href="${walkingDirectionsUrl(place)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-xs">Vai ↗</a>
        </div>
      </td>
    `;
    return tr;
  }

  function initPlacesDom() {
    for (const place of PLACES) {
      const card = createCardElement(place);
      const row = createRowElement(place);
      cardNodes.set(place.id, card);
      rowNodes.set(place.id, row);
      cardsContainer.append(card);
      tableBody.append(row);
    }
    favCountEl.textContent = String(state.favorites.size);
  }

  function toggleFavorite(id) {
    if (state.favorites.has(id)) state.favorites.delete(id);
    else state.favorites.add(id);
    saveFavorites();
    const card = cardNodes.get(id);
    if (card) card.querySelector(".fav-btn").setAttribute("aria-pressed", String(state.favorites.has(id)));
    favCountEl.textContent = String(state.favorites.size);
    if (state.onlyFav) applySortAndFilters(false);
  }

  function ensurePlacesMap() {
    if (placesMap || typeof L === "undefined") return;
    placesMap = L.map("placesMap", { scrollWheelZoom: false }).setView([APARTMENT.lat, APARTMENT.lng], 16);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap"
    }).addTo(placesMap);

    L.circle([APARTMENT.lat, APARTMENT.lng], { radius: 250, color: "#0c6b68", weight: 1.5, dashArray: "5,5", fillOpacity: 0.04 }).addTo(placesMap);
    L.circle([APARTMENT.lat, APARTMENT.lng], { radius: 500, color: "#c23b28", weight: 1.2, dashArray: "6,6", fillOpacity: 0.02 }).addTo(placesMap);

    const homeIcon = L.divIcon({ className: "custom-pin home-pin", html: "🏠", iconSize: [34, 34], iconAnchor: [17, 17] });
    L.marker([APARTMENT.lat, APARTMENT.lng], { icon: homeIcon, zIndexOffset: 1000 })
      .addTo(placesMap)
      .bindPopup(`<strong>🏠 ${APARTMENT.name}</strong><br>${APARTMENT.address}`);

    for (const place of PLACES) {
      const icon = L.divIcon({ className: "custom-pin", html: "•", iconSize: [26, 26], iconAnchor: [13, 13] });
      const m = L.marker([place.lat, place.lng], { icon })
        .addTo(placesMap)
        .bindPopup(`<strong>${place.name}</strong><br>${formatDistance(place.walkMeters)} · ${place.avgPrice ? `~${place.avgPrice} €` : place.priceRange}`);
      placeMarkers.set(place.id, m);
    }
  }

  function applySortAndFilters(animate = true) {
    const sorted = [...PLACES].sort((a, b) => comparePlaces(a, b, state.sortBy));
    const orderedCards = [];
    const orderedRows = [];
    let visibleCount = 0;

    for (const place of sorted) {
      const vis = matchesFilters(place);
      const card = cardNodes.get(place.id);
      const row = rowNodes.get(place.id);
      card.hidden = !vis;
      row.hidden = !vis;

      if (vis) {
        visibleCount += 1;
        card.querySelector("[data-rank]").textContent = `#${visibleCount}`;
        row.querySelector("[data-rank]").textContent = `#${visibleCount}`;
      }
      const m = placeMarkers.get(place.id);
      if (m && typeof L !== "undefined") {
        m.setOpacity(vis ? 1 : 0.2);
        if (vis) {
          m.setIcon(L.divIcon({ className: "custom-pin", html: `<span>${visibleCount}</span>`, iconSize: [26, 26], iconAnchor: [13, 13] }));
        }
      }
      orderedCards.push(card);
      orderedRows.push(row);
    }

    const doMove = () => {
      reorder(cardsContainer, orderedCards);
      reorder(tableBody, orderedRows);
    };

    if (animate && state.view === "cards" && state.activeSection === "locali") {
      reorderWithTransition(cardsContainer, doMove);
    } else {
      doMove();
    }

    emptyStateEl.hidden = visibleCount > 0;
    document.getElementById("tableView").hidden = state.view !== "table" || visibleCount === 0;
    cardsContainer.hidden = state.view !== "cards" || visibleCount === 0;

    summaryEl.textContent = `${visibleCount} di ${PLACES.length} locali visibili`;
    statusEl.textContent = `Classifica aggiornata: ${visibleCount} locali`;
  }

  // --- Theme Toggle & Light-Dismiss Dialogs ---
  function setupThemeToggle() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    document.getElementById("themeToggle").addEventListener("click", () => {
      const sysScheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      let stored = null;
      try { stored = localStorage.getItem("color-scheme"); } catch {}
      const rendered = stored === "dark" || stored === "light" ? stored : sysScheme;
      const target = rendered === "dark" ? "light" : "dark";
      if (target === sysScheme) {
        try { localStorage.removeItem("color-scheme"); } catch {}
        meta.content = "light dark";
      } else {
        try { localStorage.setItem("color-scheme", target); } catch {}
        meta.content = target;
      }
    });

    window.addEventListener("storage", (e) => {
      if (e.key === "color-scheme") meta.content = e.newValue ?? "light dark";
    });
  }

  function setupDialogAndEvents() {
    // Navigation buttons
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => switchSection(btn.dataset.nav));
    });

    const addDialog = document.getElementById("addPlanDialog");
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      addDialog.addEventListener("click", (event) => {
        if (event.target !== addDialog) return;
        const r = addDialog.getBoundingClientRect();
        if (event.clientY < r.top || event.clientY > r.bottom || event.clientX < r.left || event.clientX > r.right) {
          addDialog.close();
        }
      });
    }

    document.getElementById("quickAddTopBtn").addEventListener("click", () => openAddPlanDialog());
    document.getElementById("addCustomItemBtn").addEventListener("click", () => openAddPlanDialog());
    document.getElementById("closeAddDialogBtn").addEventListener("click", () => addDialog.close());
    document.getElementById("cancelPlanBtn").addEventListener("click", () => addDialog.close());
    document.getElementById("sharePlanBtn").addEventListener("click", sharePlanLink);

    document.getElementById("addPlanForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = document.getElementById("planEditId").value;
      const itemData = {
        id: editId || `c-${Date.now().toString(36)}`,
        day: document.getElementById("planDay").value,
        time: document.getElementById("planTime").value,
        type: document.getElementById("planType").value,
        title: document.getElementById("planTitleInput").value.trim(),
        notes: document.getElementById("planNotesInput").value.trim(),
        url: document.getElementById("planUrlInput").value.trim(),
        tourId: addDialog.dataset.tourId || "",
        done: false
      };

      if (!itemData.title) return;

      if (editId) {
        const idx = state.customItems.findIndex((i) => i.id === editId);
        if (idx >= 0) {
          itemData.done = state.customItems[idx].done;
          itemData.tourId = itemData.tourId || state.customItems[idx].tourId;
          state.customItems[idx] = itemData;
        }
      } else {
        state.customItems.push(itemData);
      }

      saveCustomItems();
      renderTimeline();
      addDialog.close();
      switchSection("viaggio");
      showToast(editId ? "Tappa aggiornata!" : "Aggiunto al tuo viaggio!");
    });

    // 1-tap quick daytrip buttons on Viaggio tab
    document.querySelectorAll("[data-quick-tour]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tour = TOURS.find((t) => t.id === btn.dataset.quickTour);
        if (!tour) return;
        openAddPlanDialog({
          day: "2026-12-26",
          time: "08:30",
          type: "daytrip",
          title: `Gita giornaliera: ${tour.title}`,
          notes: `${tour.logistics}`,
          url: buildTourGoogleMapsUrl(tour),
          tourId: tour.id
        });
      });
    });

    document.querySelectorAll("[data-open-tour]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeTourId = btn.dataset.openTour;
        switchSection("tour");
      });
    });

    // Schedule active tour button on Tour tab
    document.getElementById("scheduleTourBtn").addEventListener("click", () => {
      const tour = TOURS.find((t) => t.id === state.activeTourId);
      if (!tour) return;
      openAddPlanDialog({
        day: tour.suggestedDay || "2026-12-26",
        time: tour.stops[0]?.time || "09:30",
        type: tour.scope === "riviera" ? "daytrip" : "visit",
        title: `Tour a piedi: ${tour.title}`,
        notes: `${tour.distance} (${tour.duration}) · ${tour.stops.length} tappe mappate`,
        url: buildTourGoogleMapsUrl(tour),
        tourId: tour.id
      });
    });

    // Locali section controls
    document.getElementById("togglePlacesMapBtn").addEventListener("click", (e) => {
      const wrap = document.getElementById("placesMapWrap");
      const show = wrap.hidden;
      wrap.hidden = !show;
      e.currentTarget.setAttribute("aria-expanded", String(show));
      e.currentTarget.textContent = show ? "🗺️ Nascondi mappa" : "🗺️ Mostra mappa locali";
      if (show) {
        ensurePlacesMap();
        applySortAndFilters(false);
        setTimeout(() => placesMap?.invalidateSize(), 30);
      }
    });

    document.getElementById("centerAptBtn").addEventListener("click", () => {
      placesMap?.setView([APARTMENT.lat, APARTMENT.lng], 16);
    });

    document.getElementById("fitAllBtn").addEventListener("click", () => {
      if (!placesMap) return;
      const coords = PLACES.filter((p) => p.walkMeters < 6000).map((p) => [p.lat, p.lng]);
      coords.push([APARTMENT.lat, APARTMENT.lng]);
      placesMap.fitBounds(coords, { padding: [24, 24] });
    });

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
        chip.scrollIntoView({ block: "nearest", inline: "nearest" });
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
  }

  // --- Boot ---
  checkUrlSharedPlan();
  renderTimeline();
  initTourSelector();
  initPlacesDom();
  setupThemeToggle();
  setupDialogAndEvents();
  applySortAndFilters(false);
})();
