import {
  ATTRACTION_FALLBACK_IMAGES,
  AUG_MONSOON_FORECAST,
  DEFAULT_CHARTER,
  DEFAULT_EXPENSES,
  DEFAULT_RISKS,
  DEFAULT_WBS,
  DELHI_ATTRACTIONS,
  DELHI_HOTELS,
  HOTEL_FALLBACK_IMAGES,
  TRANSIT_OPTIONS
} from "./data.js";
import {
  buildGoogleCalendarIcs,
  buildPaymentLinks,
  clearApiConfig,
  fetchDelhiAdvisories,
  fetchDynamicAttractions,
  fetchDynamicHotels,
  fetchMonsoonForecast,
  fetchTransitResults,
  getApiConfig,
  hasAnyLiveKey,
  saveApiConfig,
  searchCityCoordinates
} from "./api-service.js";

const STATE_KEY = "sps_lko_del_state_v2";

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatInr(amount) {
  return `₹${Math.round(Number(amount) || 0).toLocaleString("en-IN")}`;
}

function buildDefaultItinerary(attractions) {
  const safeList = attractions.length > 0 ? attractions : DELHI_ATTRACTIONS;
  const indoorPool = safeList.filter((a) => a.type === "Indoor");
  const safeAug15 = safeList.filter((a) => !a.aug15Restricted);
  const plan = {};
  for (let d = 1; d <= 15; d += 1) {
    if (d === 15) {
      const pick = indoorPool[0] || safeAug15[0] || safeList[0];
      plan[d] = pick ? [pick.id] : [];
    } else {
      const pick = safeList[(d - 1) % safeList.length];
      plan[d] = pick ? [pick.id] : [];
    }
  }
  return plan;
}

function formatStaticHotels(list) {
  return list.map((h) => {
    const sorted = [...h.offers].sort((a, b) => a.perNight - b.perNight);
    const best = sorted[0];
    const highest = sorted[sorted.length - 1];
    return {
      ...h,
      sortedOffers: sorted,
      bestPerNight: best.perNight,
      bestTotal14N: best.perNight * 14,
      bestSite: best.site,
      bestUrl: best.url,
      savings14N: (highest.perNight - best.perNight) * 14
    };
  });
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.charter && Array.isArray(parsed.hotels) && Array.isArray(parsed.attractions)) {
        return parsed;
      }
    }
  } catch {
    return buildSeedState();
  }
  return buildSeedState();
}

function buildSeedState() {
  const formattedHotels = formatStaticHotels(DELHI_HOTELS);
  return {
    theme: "light",
    charter: { ...DEFAULT_CHARTER },
    wbs: DEFAULT_WBS.map((item) => ({ ...item })),
    risks: DEFAULT_RISKS.map((r) => ({ ...r })),
    onwardTransit: TRANSIT_OPTIONS.train.onward[0],
    returnTransit: TRANSIT_OPTIONS.train.return[0],
    hotels: formattedHotels,
    hotelSource: "Curated Delhi Hotels Dataset",
    selectedHotelId: formattedHotels[1].id,
    attractions: DELHI_ATTRACTIONS.map((a) => ({ ...a })),
    attractionSource: "Curated Delhi Landmarks Dataset",
    itinerary: buildDefaultItinerary(DELHI_ATTRACTIONS),
    expenses: DEFAULT_EXPENSES.map((e) => ({ ...e }))
  };
}

let state = loadInitialState();
let wbsFilter = "all";
let transitMode = "train";
let transitDirection = "onward";
let activeDay = 1;
let forecastDays = [...AUG_MONSOON_FORECAST];
let forecastSource = "August Monsoon Forecast (New Delhi Estimate)";
let leafletMap = null;
let leafletMarkersLayer = null;
let markerLookup = {};

function saveState() {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const toastEl = document.getElementById("spsToast");
  const bodyEl = document.getElementById("spsToastBody");
  if (!toastEl || !bodyEl) return;
  bodyEl.textContent = msg;
  if (window.bootstrap?.Toast) {
    window.bootstrap.Toast.getOrCreateInstance(toastEl).show();
  }
}

function getComputedBudgetMetrics() {
  const travelers = Math.max(1, Number(state.charter.travelers) || 4);
  const totalBudget = Math.max(10000, Number(state.charter.totalBudget) || 60000);
  const contingency = Math.round(totalBudget * 0.15);
  const spendable = totalBudget - contingency;

  const onwardCost = (state.onwardTransit?.pricePerPerson || 0) * travelers;
  const returnCost = (state.returnTransit?.pricePerPerson || 0) * travelers;
  const transportTotal = onwardCost + returnCost;

  const roomsNeeded = Math.max(1, Math.ceil(travelers / 2));
  const chosenHotel = state.hotels.find((h) => h.id === state.selectedHotelId) || state.hotels[0];
  const stayTotal = (chosenHotel?.bestPerNight || 1500) * 14 * roomsNeeded;

  const extraByCategory = { Food: 0, "Local Commute": 0, Stay: 0, Transport: 0, Tickets: 0 };
  state.expenses.forEach((exp) => {
    const key = extraByCategory[exp.category] !== undefined ? exp.category : "Food";
    extraByCategory[key] += Number(exp.amount) || 0;
  });

  const plannedFoodEstimate = Math.max(extraByCategory.Food, travelers * 350 * 15 * 0.45);
  const plannedCommuteEstimate = Math.max(extraByCategory["Local Commute"], travelers * 1200);

  const categories = [
    {
      label: `Inter-City Transit (${state.charter.originCode} ↔ ${state.charter.destCode})`,
      amount: transportTotal + extraByCategory.Transport,
      color: "bg-primary"
    },
    {
      label: `${state.charter.destination} 14-Night Stay (${roomsNeeded} Room${roomsNeeded > 1 ? "s" : ""})`,
      amount: stayTotal + extraByCategory.Stay,
      color: "bg-info"
    },
    {
      label: "Local Commute (Metro / Auto / Cab)",
      amount: plannedCommuteEstimate,
      color: "bg-success"
    },
    {
      label: "Food, Meals & Attraction Tickets",
      amount: Math.round(plannedFoodEstimate + extraByCategory.Tickets),
      color: "bg-warning"
    }
  ];

  const totalAllocated = categories.reduce((sum, item) => sum + item.amount, 0);
  return { travelers, roomsNeeded, chosenHotel, totalBudget, contingency, spendable, categories, totalAllocated };
}

function syncDynamicHeaders() {
  const { origin, destination, originCode, destCode, destLat, destLng } = state.charter;
  document.getElementById("navRouteBadge").textContent = `${originCode} → ${destCode}`;
  document.getElementById("heroRouteTitle").textContent = `${origin} → ${destination} (15-Day Project Charter)`;
  document.getElementById("charterCoordsBadge").textContent = `${Number(destLat).toFixed(4)}°N, ${Number(destLng).toFixed(4)}°E`;
  document.getElementById("transitSectionTitle").textContent = `Inter-City Transit & 14-Night Stays in ${destination}`;
  document.getElementById("tabTrainBtn").innerHTML = `<i class="bi bi-train-front me-1"></i>Trains (${originCode} → ${destCode})`;
  document.getElementById("tabFlightBtn").innerHTML = `<i class="bi bi-airplane me-1"></i>Flights (${originCode} → ${destCode})`;

  const dirSelect = document.getElementById("transitDirectionSelect");
  dirSelect.options[0].text = `Onward: ${origin} → ${destination} (Aug 1)`;
  dirSelect.options[1].text = `Return: ${destination} → ${origin} (Aug 15)`;

  document.getElementById("hotelSectionTitle").innerHTML = `<i class="bi bi-building-check me-2 text-primary"></i>${escapeHtml(
    destination
  )} 14-Night Hotel Price Comparator (Aug 1 – Aug 15)`;
  document.getElementById("hotelSourceSubtitle").textContent = `Source: ${state.hotelSource} • Compare Goibibo, Agoda & MakeMyTrip`;
  document.getElementById("itinerarySectionTitle").textContent = `15-Day ${destination} Itinerary & Interactive Map`;
  document.getElementById("mapSectionTitle").textContent = `Interactive ${destination} Attractions & Hotels Map`;
  document.getElementById("mapCoordsHeader").textContent = `${Number(destLat).toFixed(2)}°N, ${Number(destLng).toFixed(2)}°E`;
  document.getElementById("commuteTipCity").textContent = destination;
  document.getElementById("weatherSectionTitle").innerHTML = `<i class="bi bi-cloud-rain-heavy me-2 text-primary"></i>${escapeHtml(
    destination
  )} August 1–15 Monsoon Forecast`;
  document.getElementById("aug15BannerText").innerHTML =
    `<i class="bi bi-shield-exclamation me-1"></i><strong>August 15 Independence Day Security Alert:</strong> High-security road & station buffers (4:00 AM–12:30 PM) across ${escapeHtml(
      destination
    )} & Delhi corridors. Leave 2.5 hrs early for ${escapeHtml(destination)} → ${escapeHtml(origin)} return.`;
}

function syncApiStatusBadge() {
  const pill = document.getElementById("apiModePill");
  if (!pill) return;
  const live = hasAnyLiveKey();
  pill.className = `badge rounded-pill d-none d-md-inline-flex align-items-center gap-1 ${
    live ? "text-bg-success" : "text-bg-warning"
  }`;
  pill.innerHTML = live
    ? '<i class="bi bi-cloud-check-fill"></i> Live APIs Active'
    : '<i class="bi bi-cpu"></i> Smart Fallback Mode';
}

function renderCharterAndWbs() {
  document.getElementById("originInput").value = state.charter.origin;
  document.getElementById("destInput").value = state.charter.destination;
  document.getElementById("travelerCountInput").value = state.charter.travelers;
  document.getElementById("totalBudgetInput").value = state.charter.totalBudget;

  const doneCount = state.wbs.filter((w) => w.done).length;
  const pct = state.wbs.length ? Math.round((doneCount / state.wbs.length) * 100) : 0;
  document.getElementById("wbsPercentText").textContent = `${pct}% (${doneCount}/${state.wbs.length})`;
  document.getElementById("wbsProgressBar").style.width = `${pct}%`;

  const metrics = getComputedBudgetMetrics();
  document.getElementById("heroSpentText").textContent = formatInr(metrics.totalAllocated);
  document.getElementById("heroContingencyText").textContent = formatInr(metrics.contingency);

  const wbsContainer = document.getElementById("wbsContainer");
  const filteredWbs = state.wbs.filter((item) => wbsFilter === "all" || item.phase === wbsFilter);
  const phaseBadge = {
    pre: '<span class="badge text-bg-info">Pre-Trip</span>',
    exec: '<span class="badge text-bg-primary">Execution</span>',
    close: '<span class="badge text-bg-dark">Closure (Aug 15)</span>'
  };

  wbsContainer.innerHTML = filteredWbs
    .map(
      (item) => `
      <label class="p-2 px-3 rounded border d-flex align-items-center justify-content-between gap-2 bg-light" style="cursor:pointer;">
        <span class="d-flex align-items-center gap-2">
          <input type="checkbox" class="form-check-input mt-0" data-wbs-id="${item.id}" ${item.done ? "checked" : ""} />
          <span class="small ${item.done ? "text-decoration-line-through text-secondary" : "fw-semibold"}">${escapeHtml(item.title)}</span>
        </span>
        <span class="d-flex align-items-center gap-2 flex-shrink-0">
          <small class="text-secondary d-none d-sm-inline">${escapeHtml(item.owner)}</small>
          ${phaseBadge[item.phase] || ""}
        </span>
      </label>
    `
    )
    .join("");
}

function renderRisks() {
  const tbody = document.getElementById("riskTableBody");
  const impactClass = { High: "text-bg-danger", Medium: "text-bg-warning", Low: "text-bg-secondary" };

  tbody.innerHTML = state.risks
    .map(
      (r) => `
      <tr>
        <td class="fw-bold">${escapeHtml(r.id)}</td>
        <td class="fw-semibold">${escapeHtml(r.title)}</td>
        <td><span class="badge ${impactClass[r.impact] || "text-bg-secondary"}">${escapeHtml(r.impact)}</span></td>
        <td class="text-secondary">${escapeHtml(r.mitigation)}</td>
        <td>
          <select class="form-select form-select-sm" data-risk-id="${escapeHtml(r.id)}" aria-label="Status for ${escapeHtml(r.id)}">
            ${["Monitored", "Mitigated", "Critical Active"]
              .map((st) => `<option value="${st}" ${r.status === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
        </td>
      </tr>
    `
    )
    .join("");
}

async function renderTransitSection() {
  const travelers = Math.max(1, Number(state.charter.travelers) || 4);
  const statusEl = document.getElementById("transitStatusMsg");
  const grid = document.getElementById("transitCardsGrid");
  statusEl.textContent = "Loading inter-city options...";

  const result = await fetchTransitResults({
    origin: state.charter.origin,
    destination: state.charter.destination,
    originCode: state.charter.originCode,
    destCode: state.charter.destCode,
    originLat: state.charter.originLat,
    originLng: state.charter.originLng,
    destLat: state.charter.destLat,
    destLng: state.charter.destLng,
    mode: transitMode,
    direction: transitDirection
  });

  statusEl.innerHTML = `<i class="bi bi-info-circle me-1"></i>Source: <strong>${escapeHtml(
    result.source
  )}</strong> • Showing group total for <strong>${travelers}</strong> traveler(s).`;

  const selectedId =
    transitDirection === "onward" ? state.onwardTransit?.id : state.returnTransit?.id;

  grid.innerHTML = result.items
    .map((item) => {
      const groupTotal = item.pricePerPerson * travelers;
      const isSelected = selectedId === item.id;
      return `
        <div class="col-12 col-md-6 col-xl-3">
          <div class="card h-100 p-3 border ${isSelected ? "border-primary border-2 bg-primary bg-opacity-10" : ""}">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
              <strong class="small">${escapeHtml(item.name)}</strong>
              <span class="badge text-bg-secondary">${escapeHtml(item.cls)}</span>
            </div>
            <div class="small text-secondary mb-2">${escapeHtml(item.route)}</div>
            <div class="small fw-semibold mb-1">${escapeHtml(item.dep)} → ${escapeHtml(item.arr)}</div>
            <div class="small text-secondary mb-3">Duration: ${escapeHtml(item.duration)}</div>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <div>
                <div class="fw-bold text-primary">${formatInr(groupTotal)}</div>
                <small class="text-secondary">${formatInr(item.pricePerPerson)} / person</small>
              </div>
              <button
                type="button"
                class="btn btn-sm ${isSelected ? "btn-success" : "btn-outline-primary"}"
                data-select-transit="${item.id}"
              >
                ${isSelected ? "Selected ✓" : "Select"}
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  renderLogisticsSummary();
}

function renderLogisticsSummary() {
  const el = document.getElementById("selectedLogisticsSummary");
  if (!el) return;
  const metrics = getComputedBudgetMetrics();
  el.innerHTML = `
    <strong>Active Logistics:</strong>
    Onward: ${escapeHtml(state.onwardTransit?.name || "None")} |
    Return: ${escapeHtml(state.returnTransit?.name || "None")} |
    Stay: ${escapeHtml(metrics.chosenHotel?.name || "None")} (${metrics.roomsNeeded} room(s) × 14N)
  `;
}

function populateHotelAreaOptions() {
  const filterSelect = document.getElementById("hotelAreaFilter");
  const current = filterSelect.value;
  const uniqueAreas = Array.from(new Set(state.hotels.map((h) => h.area).filter(Boolean)));
  filterSelect.innerHTML = [
    '<option value="all">All Areas</option>',
    ...uniqueAreas.map((a) => `<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`)
  ].join("");
  if (uniqueAreas.includes(current)) {
    filterSelect.value = current;
  }
}

function renderHotelsSection() {
  populateHotelAreaOptions();
  const area = document.getElementById("hotelAreaFilter").value;
  const sortBy = document.getElementById("hotelSortSelect").value;
  let hotels = state.hotels.filter((h) => area === "all" || h.area === area);

  if (sortBy === "rating-desc") {
    hotels = [...hotels].sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "savings-desc") {
    hotels = [...hotels].sort((a, b) => b.savings14N - a.savings14N);
  } else {
    hotels = [...hotels].sort((a, b) => a.bestPerNight - b.bestPerNight);
  }

  const travelers = Math.max(1, Number(state.charter.travelers) || 4);
  const roomsNeeded = Math.max(1, Math.ceil(travelers / 2));
  const grid = document.getElementById("hotelsGrid");

  grid.innerHTML = hotels
    .map((h, idx) => {
      const isSelected = state.selectedHotelId === h.id;
      const totalRoomStay = h.bestTotal14N * roomsNeeded;
      const fallbackImg = HOTEL_FALLBACK_IMAGES[idx % HOTEL_FALLBACK_IMAGES.length];
      return `
        <div class="col-12 col-md-6 col-lg-4">
          <div class="card h-100 p-3 border ${isSelected ? "border-success border-2" : ""}">
            <img
              src="${escapeHtml(h.image || fallbackImg)}"
              alt="${escapeHtml(h.name)}"
              class="sps-card-img mb-2"
              loading="lazy"
              onerror="if(this.src!=='${fallbackImg}')this.src='${fallbackImg}';"
            />
            <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
              <div>
                <h6 class="fw-bold mb-0">${escapeHtml(h.name)}</h6>
                <small class="text-secondary d-block">${escapeHtml(h.address || h.area)}</small>
                <small class="text-primary fw-semibold">${escapeHtml(h.metro)}</small>
              </div>
              <span class="badge text-bg-warning">★ ${Number(h.rating).toFixed(1)}</span>
            </div>

            <div class="d-flex flex-wrap gap-1 my-2">
              ${(h.amenities || []).map((a) => `<span class="badge text-bg-light border">${escapeHtml(a)}</span>`).join("")}
            </div>

            <div class="table-responsive my-2 flex-grow-1">
              <table class="table table-sm small mb-0">
                <tbody>
                  ${h.sortedOffers
                    .map(
                      (o, oIdx) => `
                    <tr class="${oIdx === 0 ? "table-success" : ""}">
                      <td class="fw-semibold">${escapeHtml(o.site)} ${oIdx === 0 ? '<span class="badge text-bg-success ms-1">Lowest</span>' : ""}</td>
                      <td class="text-end">${formatInr(o.perNight)}/night</td>
                    </tr>
                  `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>

            <div class="d-flex justify-content-between align-items-center small mb-2">
              <span class="text-success fw-bold">Save ${formatInr(h.savings14N * roomsNeeded)} (14N)</span>
              <strong class="text-primary">${formatInr(totalRoomStay)} total</strong>
            </div>

            <div class="d-flex gap-2 mt-auto">
              <button type="button" class="btn btn-sm ${isSelected ? "btn-success" : "btn-primary"} flex-grow-1" data-select-hotel="${h.id}">
                ${isSelected ? "Selected Stay ✓" : "Select for Budget"}
              </button>
              <a href="${h.bestUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-secondary">
                ${escapeHtml(h.bestSite)} ↗
              </a>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

function initOrRefreshMap(flyToCity = false) {
  const container = document.getElementById("delhiMapContainer");
  const notice = document.getElementById("mapNotice");
  if (!container) return;

  const centerLat = Number(state.charter.destLat) || 28.6139;
  const centerLng = Number(state.charter.destLng) || 77.209;

  if (!window.L) {
    notice.textContent = "Leaflet offline: View coordinates and transit details in the Commute panel.";
    return;
  }

  if (!leafletMap) {
    leafletMap = window.L.map(container, { center: [centerLat, centerLng], zoom: 12, scrollWheelZoom: false });
    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18
    }).addTo(leafletMap);
    leafletMarkersLayer = window.L.layerGroup().addTo(leafletMap);
  }

  leafletMarkersLayer.clearLayers();
  markerLookup = {};

  state.attractions.forEach((spot) => {
    const marker = window.L.marker([spot.lat, spot.lng]).addTo(leafletMarkersLayer);
    const popupHtml = `
      <div style="width:190px;">
        <img src="${escapeHtml(spot.image || ATTRACTION_FALLBACK_IMAGES.Outdoor[0])}" alt="${escapeHtml(spot.name)}" class="sps-popup-img" />
        <strong>${escapeHtml(spot.name)}</strong><br/>
        <span style="font-size:11px;">${escapeHtml(spot.type)} • ${escapeHtml(spot.metroStation)}</span><br/>
        <span style="font-size:11px;color:#1d4ed8;">Metro ₹${spot.metroFare} | Auto ₹${spot.autoFare} | Cab ₹${spot.cabFare}</span>
      </div>
    `;
    marker.bindPopup(popupHtml);
    marker.on("click", () => {
      document.getElementById("commuteAttractionSelect").value = spot.id;
      renderCommuteDetails(spot.id);
    });
    markerLookup[spot.id] = marker;
  });

  state.hotels.slice(0, 4).forEach((h) => {
    if (typeof h.lat === "number" && typeof h.lng === "number") {
      const hotelMarker = window.L.circleMarker([h.lat, h.lng], {
        radius: 7,
        color: "#059669",
        fillColor: "#10b981",
        fillOpacity: 0.9
      }).addTo(leafletMarkersLayer);
      hotelMarker.bindPopup(
        `<div style="width:180px;">` +
          `<img src="${escapeHtml(h.image || HOTEL_FALLBACK_IMAGES[0])}" alt="${escapeHtml(h.name)}" class="sps-popup-img" />` +
          `<strong>🏨 ${escapeHtml(h.name)}</strong><br/>` +
          `<span style="font-size:11px;">★ ${h.rating} • Best ${formatInr(h.bestPerNight)}/night</span>` +
        `</div>`
      );
    }
  });

  notice.textContent = `Showing ${state.attractions.length} attractions & hotel pins in ${state.charter.destination} (${state.attractionSource}).`;

  setTimeout(() => {
    if (leafletMap) {
      leafletMap.invalidateSize();
      if (flyToCity) {
        leafletMap.flyTo([centerLat, centerLng], 12, { duration: 0.8 });
      } else {
        leafletMap.setView([centerLat, centerLng], 12);
      }
    }
  }, 100);
}

function renderCommuteSelector() {
  const sel = document.getElementById("commuteAttractionSelect");
  const assignSel = document.getElementById("assignSpotSelect");
  const optionsHtml = state.attractions
    .map((s) => `<option value="${s.id}">${escapeHtml(s.name)} (${s.type})</option>`)
    .join("");
  sel.innerHTML = optionsHtml;
  assignSel.innerHTML = optionsHtml;
  renderCommuteDetails(sel.value || state.attractions[0]?.id);
}

function renderCommuteDetails(spotId) {
  const spot = state.attractions.find((s) => s.id === spotId) || state.attractions[0];
  const box = document.getElementById("commuteDetailsCard");
  if (!spot || !box) return;

  const osmUrl = `https://www.openstreetmap.org/?mlat=${spot.lat}&mlon=${spot.lng}#map=14/${spot.lat}/${spot.lng}`;
  const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${spot.lat},${spot.lng}`;

  box.innerHTML = `
    <img src="${escapeHtml(spot.image || ATTRACTION_FALLBACK_IMAGES.Outdoor[0])}" alt="${escapeHtml(spot.name)}" class="sps-card-img mb-2" />
    <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
      <div>
        <strong class="fs-6">${escapeHtml(spot.name)}</strong>
        <div class="text-secondary">${escapeHtml(spot.notes)}</div>
      </div>
      <span class="badge ${spot.type === "Indoor" ? "text-bg-success" : "text-bg-info"}">${spot.type}</span>
    </div>
    <div class="p-2 rounded bg-white border mb-2 text-dark">
      <div><i class="bi bi-train-front-fill text-primary me-1"></i><strong>Nearest Transit Hub:</strong> ${escapeHtml(spot.metroStation)} (${escapeHtml(spot.metroLine)})</div>
      <div class="text-secondary">Est. Transit Time: ${escapeHtml(spot.commuteTime)}</div>
    </div>
    <div class="row g-2 text-center mb-2">
      <div class="col-3"><div class="p-2 rounded border bg-white text-dark"><small class="d-block text-secondary">Metro/Bus</small><strong>₹${spot.metroFare}</strong></div></div>
      <div class="col-3"><div class="p-2 rounded border bg-white text-dark"><small class="d-block text-secondary">Rapido</small><strong>₹${spot.rapidoFare}</strong></div></div>
      <div class="col-3"><div class="p-2 rounded border bg-white text-dark"><small class="d-block text-secondary">Auto</small><strong>₹${spot.autoFare}</strong></div></div>
      <div class="col-3"><div class="p-2 rounded border bg-white text-dark"><small class="d-block text-secondary">Uber/Ola</small><strong>₹${spot.cabFare}</strong></div></div>
    </div>
    <div class="d-flex gap-2">
      <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-primary flex-grow-1">Google Maps ↗</a>
      <a href="${osmUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-secondary flex-grow-1">OpenStreetMap ↗</a>
    </div>
  `;

  if (leafletMap) {
    leafletMap.invalidateSize();
    leafletMap.flyTo([spot.lat, spot.lng], 13, { duration: 0.6 });
    const marker = markerLookup[spot.id];
    if (marker) marker.openPopup();
  }
}

function renderItineraryBuilder() {
  const tabsBox = document.getElementById("dayTabsContainer");
  const headerBox = document.getElementById("activeDayHeader");
  const listBox = document.getElementById("activeDayList");

  let tabsHtml = "";
  for (let d = 1; d <= 15; d += 1) {
    const fc = forecastDays.find((f) => f.day === d);
    const rainy = fc && fc.rainProb >= 60;
    const isAug15 = d === 15;
    tabsHtml += `
      <button type="button" class="btn sps-day-pill ${
        activeDay === d ? "btn-primary fw-bold" : isAug15 ? "btn-outline-danger" : "btn-outline-secondary"
      }" data-day-tab="${d}">
        Aug ${d} ${rainy ? "🌧️" : ""} ${isAug15 ? "🇮🇳" : ""}
      </button>
    `;
  }
  tabsBox.innerHTML = tabsHtml;

  const dayForecast = forecastDays.find((f) => f.day === activeDay);
  const rainBadge =
    dayForecast && dayForecast.rainProb >= 60
      ? `<span class="badge text-bg-warning ms-2">Rain ${dayForecast.rainProb}% — Prefer Indoor Spots</span>`
      : `<span class="badge text-bg-success ms-2">Rain ${dayForecast?.rainProb || 30}% — Outdoor OK</span>`;

  const aug15Note =
    activeDay === 15
      ? `<div class="alert alert-danger py-2 mt-2 mb-0 small"><i class="bi bi-shield-exclamation me-1"></i><strong>Aug 15 Rule:</strong> Avoid central forts/parade zones before 1:00 PM in ${escapeHtml(
          state.charter.destination
        )}. Keep +2.5 hr buffer for return to ${escapeHtml(state.charter.origin)}.</div>`
      : "";

  headerBox.innerHTML = `
    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
      <div>
        <h5 class="fw-bold mb-0">Day ${activeDay} (August ${activeDay}) in ${escapeHtml(state.charter.destination)} ${rainBadge}</h5>
        <small class="text-secondary">Forecast: ${dayForecast?.icon || ""} ${dayForecast?.tempLow}–${dayForecast?.tempHigh}°C, ${escapeHtml(dayForecast?.condition || "")}</small>
      </div>
      <span class="badge text-bg-light border">${(state.itinerary[activeDay] || []).length} Stop(s)</span>
    </div>
    ${aug15Note}
  `;

  const ids = state.itinerary[activeDay] || [];
  if (ids.length === 0) {
    listBox.innerHTML = `
      <div class="col-12">
        <div class="alert alert-light border text-center small mb-0">
          No attractions assigned to August ${activeDay} yet. Choose one above to add it!
        </div>
      </div>
    `;
    return;
  }

  listBox.innerHTML = ids
    .map((spotId, idx) => {
      const spot = state.attractions.find((s) => s.id === spotId);
      if (!spot) return "";
      const aug15Conflict = activeDay === 15 && spot.aug15Restricted;
      const fbPool = ATTRACTION_FALLBACK_IMAGES[spot.type] || ATTRACTION_FALLBACK_IMAGES.Outdoor;
      const fbImg = fbPool[idx % fbPool.length];
      return `
        <div class="col-12 col-md-6 col-lg-4">
          <div class="card h-100 p-3 border ${aug15Conflict ? "border-danger bg-danger bg-opacity-10" : ""}">
            <img
              src="${escapeHtml(spot.image || fbImg)}"
              alt="${escapeHtml(spot.name)}"
              class="sps-card-img mb-2"
              loading="lazy"
              onerror="if(this.src!=='${fbImg}')this.src='${fbImg}';"
            />
            <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
              <strong>${escapeHtml(spot.name)}</strong>
              <span class="badge ${spot.type === "Indoor" ? "text-bg-success" : "text-bg-info"}">${spot.type}</span>
            </div>
            <small class="text-secondary mb-2">${escapeHtml(spot.metroStation)} • ₹${spot.metroFare} Transit</small>
            ${
              aug15Conflict
                ? '<div class="small text-danger fw-bold mb-2">Warning: Restricted on Aug 15 morning! Swap spot.</div>'
                : ""
            }
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <button type="button" class="btn btn-sm btn-outline-primary py-0" data-focus-spot="${spot.id}">
                Map &amp; Fares
              </button>
              <button type="button" class="btn btn-sm btn-outline-danger py-0" data-remove-spot-idx="${idx}">
                Remove
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

async function renderWeatherAndRisks() {
  const fcRes = await fetchMonsoonForecast(state.charter.destination);
  forecastDays = fcRes.days;
  forecastSource = fcRes.source;
  document.getElementById("weatherSourceBadge").textContent = forecastSource;

  const grid = document.getElementById("weatherGrid");
  grid.innerHTML = forecastDays
    .map((d) => {
      const isRainy = d.rainProb >= 60;
      const suggestion =
        d.day === 15
          ? "Indoor + Return Buffer"
          : isRainy
          ? "Suggested: Indoor Museum/Mall"
          : "Suggested: Outdoor Monument";
      return `
        <div class="col-6 col-md-4">
          <div class="p-2 rounded border h-100 ${isRainy ? "bg-info bg-opacity-10 border-info" : "bg-light"}">
            <div class="d-flex justify-content-between align-items-center">
              <strong class="small">${d.date}</strong>
              <span class="fs-5">${d.icon}</span>
            </div>
            <div class="fw-bold text-primary">${d.tempLow}–${d.tempHigh}°C</div>
            <div class="small text-secondary">Rain Prob: <strong>${d.rainProb}%</strong></div>
            <div class="badge ${isRainy ? "text-bg-warning" : "text-bg-success"} mt-1 text-wrap">${suggestion}</div>
          </div>
        </div>
      `;
    })
    .join("");

  const advisories = await fetchDelhiAdvisories(state.charter.destination);
  document.getElementById("newsAdvisoryFeed").innerHTML = `
    <div class="fw-bold mb-2">${escapeHtml(state.charter.destination)} Travel Bulletins:</div>
    ${advisories
      .map(
        (n) => `
      <div class="mb-2 pb-2 border-bottom">
        <span class="badge text-bg-secondary me-1">${escapeHtml(n.tag)}</span>
        <span class="fw-semibold">${escapeHtml(n.title)}</span>
        <div class="text-secondary" style="font-size:0.75rem;">${escapeHtml(n.date)}</div>
      </div>
    `
      )
      .join("")}
  `;
}

function renderBudgetAndSplitter() {
  const metrics = getComputedBudgetMetrics();
  document.getElementById("budgetRatioText").textContent = `${formatInr(metrics.totalAllocated)} / ${formatInr(
    metrics.totalBudget
  )}`;
  document.getElementById("spendableCapText").textContent = formatInr(metrics.spendable);
  document.getElementById("contingencyReserveText").textContent = formatInr(metrics.contingency);

  const ratioPct = Math.round((metrics.totalAllocated / metrics.totalBudget) * 100);
  const alertBox = document.getElementById("budgetAlertBox");
  if (metrics.totalAllocated > metrics.totalBudget) {
    alertBox.innerHTML = `<div class="alert alert-danger mb-0"><i class="bi bi-exclamation-octagon-fill me-1"></i><strong>Budget Exceeded (${ratioPct}%):</strong> Allocated costs (${formatInr(metrics.totalAllocated)}) exceed total budget including your 15% reserve! Switch to Metro or lower-rate stay.</div>`;
  } else if (metrics.totalAllocated > metrics.spendable) {
    alertBox.innerHTML = `<div class="alert alert-warning mb-0"><i class="bi bi-exclamation-triangle-fill me-1"></i><strong>Contingency Warning (${ratioPct}%):</strong> Spending has entered your locked 15% Monsoon Contingency Reserve (${formatInr(metrics.contingency)}).</div>`;
  } else {
    alertBox.innerHTML = `<div class="alert alert-success mb-0"><i class="bi bi-check-circle-fill me-1"></i><strong>Budget On Track (${ratioPct}%):</strong> Remaining headroom of ${formatInr(metrics.spendable - metrics.totalAllocated)} before touching the 15% Contingency Reserve.</div>`;
  }

  document.getElementById("budgetBarsContainer").innerHTML = metrics.categories
    .map((c) => {
      const barPct = Math.min(100, Math.round((c.amount / metrics.totalBudget) * 100));
      return `
        <div>
          <div class="d-flex justify-content-between small fw-semibold mb-1">
            <span>${escapeHtml(c.label)}</span>
            <span>${formatInr(c.amount)} (${barPct}%)</span>
          </div>
          <div class="progress" style="height: 10px;">
            <div class="progress-bar ${c.color}" style="width: ${barPct}%;"></div>
          </div>
        </div>
      `;
    })
    .join("");

  const ledgerEl = document.getElementById("expenseLedgerList");
  ledgerEl.innerHTML =
    state.expenses.length === 0
      ? '<div class="small text-secondary text-center py-3">No shared group expenses logged yet.</div>'
      : `<ul class="list-group list-group-flush small">
          ${state.expenses
            .map(
              (e) => `
            <li class="list-group-item d-flex justify-content-between align-items-center px-0">
              <div>
                <strong>${escapeHtml(e.desc)}</strong>
                <div class="text-secondary">Paid by ${escapeHtml(e.payer)} • ${escapeHtml(e.category)}</div>
              </div>
              <div class="d-flex align-items-center gap-2">
                <strong>${formatInr(e.amount)}</strong>
                <button type="button" class="btn btn-sm btn-outline-danger py-0 px-1" data-del-exp="${e.id}">✕</button>
              </div>
            </li>
          `
            )
            .join("")}
        </ul>`;

  const config = getApiConfig();
  const payersMap = {};
  state.expenses.forEach((e) => {
    const person = e.payer.trim();
    payersMap[person] = (payersMap[person] || 0) + Number(e.amount || 0);
  });
  const people = Object.keys(payersMap);
  const groupExpTotal = Object.values(payersMap).reduce((s, v) => s + v, 0);
  const perHead = people.length > 0 ? groupExpTotal / people.length : 0;

  const debtors = [];
  const creditors = [];
  people.forEach((p) => {
    const net = payersMap[p] - perHead;
    if (net < -1) debtors.push({ name: p, owe: -net });
    else if (net > 1) creditors.push({ name: p, due: net });
  });

  const transfers = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const amt = Math.min(debtors[i].owe, creditors[j].due);
    if (amt >= 1) {
      transfers.push({ from: debtors[i].name, to: creditors[j].name, amount: Math.round(amt) });
    }
    debtors[i].owe -= amt;
    creditors[j].due -= amt;
    if (debtors[i].owe < 1) i += 1;
    if (creditors[j].due < 1) j += 1;
  }

  const settlementBox = document.getElementById("settlementSummaryBox");
  settlementBox.innerHTML = `
    <div class="d-flex justify-content-between mb-2">
      <span>Logged Group Expenses: <strong>${formatInr(groupExpTotal)}</strong></span>
      <span>Per Person (${people.length || 1}): <strong>${formatInr(perHead)}</strong></span>
    </div>
    ${
      transfers.length === 0
        ? '<div class="text-success fw-semibold">All logged expenses are settled evenly.</div>'
        : transfers
            .map((t) => {
              const links = buildPaymentLinks({
                fromName: t.from,
                toName: t.to,
                amount: t.amount,
                upiId: config.upiId
              });
              return `
                <div class="p-2 rounded bg-white border mb-2 d-flex flex-wrap justify-content-between align-items-center gap-2 text-dark">
                  <span><strong>${escapeHtml(t.from)}</strong> pays <strong>${escapeHtml(t.to)}</strong>: <strong class="text-primary">${formatInr(t.amount)}</strong></span>
                  <div class="d-flex gap-1">
                    <a href="${links.upiUrl}" class="btn btn-sm btn-success py-0 px-2">UPI Pay</a>
                    <a href="${links.razorpayDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-primary py-0 px-2">Razorpay</a>
                    <a href="${links.paypalUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-secondary py-0 px-2">PayPal</a>
                  </div>
                </div>
              `;
            })
            .join("")
    }
  `;

  const shareSummary =
    `${state.charter.origin} → ${state.charter.destination} Smart Trip Plan (Aug 1–15, ${metrics.travelers} Travelers)\n` +
    `Budget: ${formatInr(metrics.totalAllocated)} / ${formatInr(metrics.totalBudget)} (15% Reserve: ${formatInr(metrics.contingency)})\n` +
    `Onward: ${state.onwardTransit?.name} | Return: ${state.returnTransit?.name}\n` +
    `Stay: ${metrics.chosenHotel?.name} (14 Nights)`;

  document.getElementById("whatsappShareBtn").href = `https://wa.me/?text=${encodeURIComponent(shareSummary)}`;
  document.getElementById("emailShareBtn").href = `mailto:?subject=${encodeURIComponent(
    `${state.charter.origin} to ${state.charter.destination} 15-Day Trip Plan & Budget`
  )}&body=${encodeURIComponent(shareSummary)}`;
}

function switchSection(sectionId) {
  document.querySelectorAll(".sps-section").forEach((el) => {
    el.classList.toggle("active", el.id === sectionId);
  });
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.classList.contains("nav-link")) {
      link.classList.toggle("active", link.dataset.nav === sectionId);
    }
  });

  const navMenu = document.getElementById("spsNavbarMenu");
  if (navMenu?.classList.contains("show") && window.bootstrap?.Collapse) {
    window.bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
  }

  if (sectionId === "sec-itinerary") {
    initOrRefreshMap(true);
    renderItineraryBuilder();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function refreshDynamicDestinationData() {
  const { origin, destination, originCode, destCode, originLat, originLng, destLat, destLng } = state.charter;

  const [hotelsRes, attrRes, onwardRes, returnRes] = await Promise.all([
    fetchDynamicHotels(destination, destLat, destLng, 14),
    fetchDynamicAttractions(destination, destLat, destLng),
    fetchTransitResults({ origin, destination, originCode, destCode, originLat, originLng, destLat, destLng, mode: transitMode, direction: "onward" }),
    fetchTransitResults({ origin, destination, originCode, destCode, originLat, originLng, destLat, destLng, mode: transitMode, direction: "return" })
  ]);

  state.hotels = hotelsRes.hotels;
  state.hotelSource = hotelsRes.source;
  state.selectedHotelId = hotelsRes.hotels[0]?.id || "";
  state.attractions = attrRes.attractions;
  state.attractionSource = attrRes.source;
  state.itinerary = buildDefaultItinerary(attrRes.attractions);
  state.onwardTransit = onwardRes.items[0] || state.onwardTransit;
  state.returnTransit = returnRes.items[0] || state.returnTransit;
  saveState();
}

function renderAll() {
  document.documentElement.setAttribute("data-bs-theme", state.theme || "light");
  syncApiStatusBadge();
  syncDynamicHeaders();
  renderCharterAndWbs();
  renderRisks();
  renderTransitSection();
  renderHotelsSection();
  renderCommuteSelector();
  renderItineraryBuilder();
  renderWeatherAndRisks();
  renderBudgetAndSplitter();
  if (document.getElementById("sec-itinerary").classList.contains("active")) {
    initOrRefreshMap(true);
  }
}

function wireEvents() {
  document.addEventListener("click", async (e) => {
    const navTrigger = e.target.closest("[data-nav]");
    if (navTrigger) {
      e.preventDefault();
      switchSection(navTrigger.dataset.nav);
      return;
    }

    const wbsBtn = e.target.closest("[data-wbs-filter]");
    if (wbsBtn) {
      wbsFilter = wbsBtn.dataset.wbsFilter;
      document.querySelectorAll("[data-wbs-filter]").forEach((b) => b.classList.remove("active"));
      wbsBtn.classList.add("active");
      renderCharterAndWbs();
      return;
    }

    const modeBtn = e.target.closest("[data-transit-mode]");
    if (modeBtn) {
      transitMode = modeBtn.dataset.transitMode;
      document.querySelectorAll("[data-transit-mode]").forEach((b) => b.classList.remove("active"));
      modeBtn.classList.add("active");
      renderTransitSection();
      return;
    }

    const selectTransitBtn = e.target.closest("[data-select-transit]");
    if (selectTransitBtn) {
      const id = selectTransitBtn.dataset.selectTransit;
      const result = await fetchTransitResults({
        origin: state.charter.origin,
        destination: state.charter.destination,
        originCode: state.charter.originCode,
        destCode: state.charter.destCode,
        originLat: state.charter.originLat,
        originLng: state.charter.originLng,
        destLat: state.charter.destLat,
        destLng: state.charter.destLng,
        mode: transitMode,
        direction: transitDirection
      });
      const item = result.items.find((t) => t.id === id);
      if (item) {
        if (transitDirection === "onward") state.onwardTransit = item;
        else state.returnTransit = item;
        saveState();
        renderTransitSection();
        renderCharterAndWbs();
        renderBudgetAndSplitter();
        showToast(`${transitDirection === "onward" ? "Onward" : "Return"} transit set to ${item.name}`);
      }
      return;
    }

    const selectHotelBtn = e.target.closest("[data-select-hotel]");
    if (selectHotelBtn) {
      state.selectedHotelId = selectHotelBtn.dataset.selectHotel;
      saveState();
      renderHotelsSection();
      renderLogisticsSummary();
      renderCharterAndWbs();
      renderBudgetAndSplitter();
      showToast("Updated 14-night stay & recalculated budget");
      return;
    }

    const dayBtn = e.target.closest("[data-day-tab]");
    if (dayBtn) {
      activeDay = Number(dayBtn.dataset.dayTab);
      renderItineraryBuilder();
      return;
    }

    const focusBtn = e.target.closest("[data-focus-spot]");
    if (focusBtn) {
      const spotId = focusBtn.dataset.focusSpot;
      document.getElementById("commuteAttractionSelect").value = spotId;
      renderCommuteDetails(spotId);
      return;
    }

    const removeSpotBtn = e.target.closest("[data-remove-spot-idx]");
    if (removeSpotBtn) {
      const idx = Number(removeSpotBtn.dataset.removeSpotIdx);
      const list = state.itinerary[activeDay] || [];
      list.splice(idx, 1);
      state.itinerary[activeDay] = list;
      saveState();
      renderItineraryBuilder();
      return;
    }

    const delExpBtn = e.target.closest("[data-del-exp]");
    if (delExpBtn) {
      const id = delExpBtn.dataset.delExp;
      state.expenses = state.expenses.filter((x) => x.id !== id);
      saveState();
      renderCharterAndWbs();
      renderBudgetAndSplitter();
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-wbs-id]")) {
      const item = state.wbs.find((w) => w.id === e.target.dataset.wbsId);
      if (item) {
        item.done = e.target.checked;
        saveState();
        renderCharterAndWbs();
      }
    } else if (e.target.matches("[data-risk-id]")) {
      const risk = state.risks.find((r) => r.id === e.target.dataset.riskId);
      if (risk) {
        risk.status = e.target.value;
        saveState();
        showToast(`Risk ${risk.id} status set to ${risk.status}`);
      }
    }
  });

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    document.documentElement.setAttribute("data-bs-theme", state.theme);
  });

  document.getElementById("resetProjectBtn").addEventListener("click", () => {
    localStorage.removeItem(STATE_KEY);
    state = buildSeedState();
    renderAll();
    showToast("Reset project state to Lucknow → New Delhi baseline");
  });

  document.getElementById("charterForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("updateCitiesBtn");
    const rawOrigin = document.getElementById("originInput").value.trim() || "Lucknow";
    const rawDest = document.getElementById("destInput").value.trim() || "New Delhi";
    const travelers = Math.max(1, Number(document.getElementById("travelerCountInput").value) || 4);
    const totalBudget = Math.max(10000, Number(document.getElementById("totalBudgetInput").value) || 60000);

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span>Geocoding & Fetching Live Data...';

    try {
      const destChanged = rawDest.toLowerCase() !== state.charter.destination.toLowerCase();
      const originChanged = rawOrigin.toLowerCase() !== state.charter.origin.toLowerCase();

      const [origGeo, destGeo] = await Promise.all([
        originChanged ? searchCityCoordinates(rawOrigin) : Promise.resolve({ name: state.charter.origin, code: state.charter.originCode, lat: state.charter.originLat, lng: state.charter.originLng }),
        destChanged ? searchCityCoordinates(rawDest) : Promise.resolve({ name: state.charter.destination, code: state.charter.destCode, lat: state.charter.destLat, lng: state.charter.destLng })
      ]);

      state.charter = {
        ...state.charter,
        origin: origGeo.name,
        destination: destGeo.name,
        originCode: origGeo.code,
        destCode: destGeo.code,
        originLat: origGeo.lat,
        originLng: origGeo.lng,
        destLat: destGeo.lat,
        destLng: destGeo.lng,
        travelers,
        totalBudget
      };

      if (destChanged || originChanged) {
        await refreshDynamicDestinationData();
      } else {
        saveState();
      }

      renderAll();
      showToast(`Updated trip to ${state.charter.origin} → ${state.charter.destination}`);
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<i class="bi bi-cloud-arrow-down me-1"></i>Update Cities &amp; Fetch Live Data';
    }
  });

  document.getElementById("addRiskForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("riskTitleInput").value.trim();
    const impact = document.getElementById("riskImpactInput").value;
    const status = document.getElementById("riskStatusInput").value;
    const mitigation = document.getElementById("riskMitigationInput").value.trim();
    if (!title || !mitigation) return;
    state.risks.push({
      id: `R-${String(state.risks.length + 1).padStart(2, "0")}`,
      title,
      impact,
      status,
      mitigation
    });
    saveState();
    renderRisks();
    e.target.reset();
    window.bootstrap?.Modal.getOrCreateInstance(document.getElementById("addRiskModal")).hide();
    showToast("Added custom risk to matrix");
  });

  document.getElementById("transitDirectionSelect").addEventListener("change", (e) => {
    transitDirection = e.target.value;
    renderTransitSection();
  });

  document.getElementById("refreshTransitBtn").addEventListener("click", () => renderTransitSection());
  document.getElementById("hotelAreaFilter").addEventListener("change", () => renderHotelsSection());
  document.getElementById("hotelSortSelect").addEventListener("change", () => renderHotelsSection());

  document.getElementById("commuteAttractionSelect").addEventListener("change", (e) => {
    renderCommuteDetails(e.target.value);
  });

  document.getElementById("assignSpotBtn").addEventListener("click", () => {
    const spotId = document.getElementById("assignSpotSelect").value;
    if (!spotId) return;
    if (!state.itinerary[activeDay]) state.itinerary[activeDay] = [];
    if (!state.itinerary[activeDay].includes(spotId)) {
      state.itinerary[activeDay].push(spotId);
      saveState();
      renderItineraryBuilder();
      showToast(`Added stop to August ${activeDay}`);
    }
  });

  document.getElementById("autoSwapRainyBtn").addEventListener("click", () => {
    const indoorSpots = state.attractions.filter((s) => s.type === "Indoor");
    if (indoorSpots.length === 0) {
      showToast("No indoor venues available to swap");
      return;
    }
    let swapped = 0;
    for (let d = 1; d <= 15; d += 1) {
      const fc = forecastDays.find((f) => f.day === d);
      if (fc && fc.rainProb >= 60) {
        const list = state.itinerary[d] || [];
        state.itinerary[d] = list.map((id, idx) => {
          const spot = state.attractions.find((s) => s.id === id);
          if (spot && spot.type === "Outdoor") {
            swapped += 1;
            return indoorSpots[(d + idx) % indoorSpots.length].id;
          }
          return id;
        });
      }
    }
    saveState();
    renderItineraryBuilder();
    showToast(swapped > 0 ? `Swapped ${swapped} rainy outdoor spot(s) to indoor venues!` : "All rainy days already indoor!");
  });

  document.getElementById("expenseForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const desc = document.getElementById("expDesc").value.trim();
    const payer = document.getElementById("expPayer").value.trim();
    const category = document.getElementById("expCat").value;
    const amount = Number(document.getElementById("expAmount").value);
    if (!desc || !payer || Number.isNaN(amount) || amount <= 0) return;
    state.expenses.push({ id: `exp-${Date.now()}`, desc, payer, category, amount });
    saveState();
    e.target.reset();
    document.getElementById("expPayer").value = payer;
    renderCharterAndWbs();
    renderBudgetAndSplitter();
    showToast(`Added expense "${desc}"`);
  });

  document.getElementById("downloadIcsBtn").addEventListener("click", () => {
    const icsContent = buildGoogleCalendarIcs(
      state.itinerary,
      state.attractions,
      state.charter.origin,
      state.charter.destination
    );
    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${state.charter.origin}-${state.charter.destination}-15Day-Itinerary.ics`.replace(/\s+/g, "-");
    a.click();
    URL.revokeObjectURL(url);
    showToast("Downloaded .ICS file for Google Calendar");
  });

  const configModal = document.getElementById("apiConfigModal");
  configModal.addEventListener("show.bs.modal", () => {
    const cfg = getApiConfig();
    document.getElementById("keyGeoapify").value = cfg.geoapifyKey;
    document.getElementById("keyUnsplash").value = cfg.unsplashKey;
    document.getElementById("keyGooglePlaces").value = cfg.googlePlacesKey;
    document.getElementById("keyOpenWeather").value = cfg.openWeatherKey;
    document.getElementById("keyRail").value = cfg.railKey;
    document.getElementById("keyAmadeus").value = cfg.amadeusKey;
    document.getElementById("keyNews").value = cfg.newsKey;
    document.getElementById("keyUpi").value = cfg.upiId;
  });

  document.getElementById("apiConfigForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    saveApiConfig({
      geoapifyKey: document.getElementById("keyGeoapify").value.trim(),
      unsplashKey: document.getElementById("keyUnsplash").value.trim(),
      googlePlacesKey: document.getElementById("keyGooglePlaces").value.trim(),
      openWeatherKey: document.getElementById("keyOpenWeather").value.trim(),
      railKey: document.getElementById("keyRail").value.trim(),
      amadeusKey: document.getElementById("keyAmadeus").value.trim(),
      newsKey: document.getElementById("keyNews").value.trim(),
      upiId: document.getElementById("keyUpi").value.trim() || "tripadmin@okaxis"
    });
    window.bootstrap?.Modal.getOrCreateInstance(configModal).hide();
    await refreshDynamicDestinationData();
    renderAll();
    showToast("API keys saved & refreshed live data");
  });

  document.getElementById("clearApiKeysBtn").addEventListener("click", async () => {
    clearApiConfig();
    document.getElementById("apiConfigForm").reset();
    document.getElementById("keyUpi").value = "tripadmin@okaxis";
    await refreshDynamicDestinationData();
    renderAll();
    showToast("Cleared saved API keys — using Smart Fallback Mode");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  wireEvents();
  renderAll();
});
