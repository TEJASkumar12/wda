import React, { useEffect, useState } from "react";
import { CITY_BUS_STOPS, CITY_PICKUP_POINTS, CITY_TARIFFS, SCAM_ADVISORIES } from "../data/tariffs";
import {
  calculateFallbackFares,
  calculateHaversineKm,
  estimateWalkingMinutes,
  evaluateScamGuard
} from "../utils/travelLogic";

const DEFAULT_CITY_TARIFF = {
  auto: { label: "Auto Rickshaw", base: 25, perKm: 14 },
  cab: { label: "City Cab", base: 45, perKm: 20 },
  erickshaw: { label: "E-Rickshaw", base: 15, perKm: 10 }
};

export default function CommuteAndScamGuard({
  destinations,
  selectedCity,
  onSelectCity
}) {
  const [busStops, setBusStops] = useState([]);
  const [transitMode, setTransitMode] = useState("idle");
  const [transitMessage, setTransitMessage] = useState(
    "Click 'Check Nearby Bus Stops' to view local transit options within 1.5 km."
  );
  const [lastMileKm, setLastMileKm] = useState(5);

  const activeCityObj =
    destinations.find(
      (d) =>
        d.id === selectedCity?.id ||
        d.city.toLowerCase() === (selectedCity?.city || selectedCity?.name || "").toLowerCase()
    ) || destinations[0];

  const activeCityName = activeCityObj?.city || activeCityObj?.name || "Jaipur";
  const [guardCity, setGuardCity] = useState(activeCityName);
  const [guardMode, setGuardMode] = useState("auto");
  const [guardKm, setGuardKm] = useState("5");
  const [guardQuote, setGuardQuote] = useState("250");
  const [isNight, setIsNight] = useState(false);
  const [guardResult, setGuardResult] = useState(() =>
    evaluateScamGuard({
      tariff: (CITY_TARIFFS[activeCityName] || DEFAULT_CITY_TARIFF).auto,
      distance: 5,
      quotedPrice: 250,
      isNight: false
    })
  );

  useEffect(() => {
    setBusStops([]);
    setTransitMode("idle");
    setTransitMessage(
      `Ready to look up local bus stops within 1.5 km of ${activeCityObj?.name || "selected city"}.`
    );
    if (activeCityName) {
      setGuardCity(activeCityName);
    }
  }, [activeCityObj?.id, activeCityName]);

  const handleCheckTransit = () => {
    if (!activeCityObj) return;
    const localStops = CITY_BUS_STOPS[activeCityName] || [];

    if (localStops.length === 0) {
      setBusStops([]);
      setTransitMode("fallback");
      setTransitMessage(
        `No scheduled local bus stops within 1.5 km of ${activeCityName}. Showing Local Auto & Cab fare estimates.`
      );
      return;
    }

    const enriched = localStops
      .map((stop) => {
        const distKm = calculateHaversineKm(activeCityObj.lat, activeCityObj.lng, stop.lat, stop.lon);
        return {
          id: stop.id,
          name: stop.name,
          distanceKm: distKm,
          meters: Math.round(distKm * 1000),
          walkMinutes: estimateWalkingMinutes(distKm)
        };
      })
      .sort((a, b) => a.distanceKm - b.distanceKm)
      .slice(0, 5);

    setBusStops(enriched);
    setTransitMode("stops");
    setTransitMessage(`Showing ${enriched.length} local bus stop(s) near ${activeCityName}:`);
  };

  const activeCityTariffs = CITY_TARIFFS[activeCityName] || DEFAULT_CITY_TARIFF;
  const fallbackFares = calculateFallbackFares(lastMileKm, activeCityTariffs);

  const pickupInfo = CITY_PICKUP_POINTS[activeCityName] || {
    autoStand: { name: `${activeCityName} Central Railway/Market Auto Stand`, distance: "0.6 km away" },
    busStop: { name: `${activeCityName} Main Bus Terminal / City Bus Stop`, distance: "0.4 km away" }
  };

  const autoMapUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
    `auto stand near ${activeCityName}`
  )}`;
  const busMapUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
    `bus stop near ${activeCityName}`
  )}`;

  const handleScamCheck = (e) => {
    e.preventDefault();
    const cityTariffSet = CITY_TARIFFS[guardCity] || DEFAULT_CITY_TARIFF;
    const tariff = cityTariffSet[guardMode] || cityTariffSet.auto;
    const outcome = evaluateScamGuard({
      tariff,
      distance: parseFloat(guardKm),
      quotedPrice: parseFloat(guardQuote),
      isNight
    });
    setGuardResult(outcome);
  };

  const handleResetGuard = () => {
    setGuardCity(activeCityName);
    setGuardMode("auto");
    setGuardKm("5");
    setGuardQuote("95");
    setIsNight(false);
    setGuardResult(
      evaluateScamGuard({
        tariff: (CITY_TARIFFS[activeCityName] || DEFAULT_CITY_TARIFF).auto,
        distance: 5,
        quotedPrice: 95,
        isNight: false
      })
    );
  };

  const guardCityOptions = Array.from(
    new Set([...Object.keys(CITY_TARIFFS), guardCity].filter(Boolean))
  );
  const currentCityTariffs = CITY_TARIFFS[guardCity] || DEFAULT_CITY_TARIFF;
  const advisories = SCAM_ADVISORIES[guardCity] || [
    `Ask drivers in ${guardCity} to use the meter or confirm the total fare upfront before boarding.`,
    `Compare quoted prices against local shared auto stands and verified app rates in ${guardCity}.`
  ];

  return (
    <section id="commute-guard" className="gt-section">
      <div className="container">
        <div className="mb-4">
          <span className="gt-section-kicker">Last-Mile Transit &amp; Fair Fare Protection</span>
          <h2 className="fw-bold mb-1">Hyper-Local Commute Finder &amp; Tourist Scam Guard</h2>
          <p className="text-secondary mb-0">
            Locate nearest auto stands and bus stops within 1.5 km, check auto/cab estimates, and verify local fares.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <div className="card gt-surface-card p-3 p-md-4 h-100">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pb-2 mb-3 border-bottom">
                <h5 className="fw-bold mb-0">Hyper-Local Commute Finder</h5>
                <select
                  className="form-select form-select-sm w-auto"
                  aria-label="Select city for transit lookup"
                  data-testid="commute-city-select"
                  value={activeCityObj?.id || ""}
                  onChange={(e) => {
                    const next = destinations.find((d) => d.id === e.target.value);
                    if (next) onSelectCity(next);
                  }}
                >
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="row g-2 mb-3" data-testid="pickup-points-grid">
                <div className="col-12 col-sm-6">
                  <div
                    className="p-3 rounded border h-100 d-flex flex-column justify-content-between"
                    style={{ backgroundColor: "var(--gt-surface-muted)" }}
                  >
                    <div>
                      <div className="d-flex justify-content-between align-items-center gap-1 mb-1">
                        <span className="badge text-bg-warning">Auto Stand</span>
                        <small className="fw-semibold text-primary">{pickupInfo.autoStand.distance}</small>
                      </div>
                      <div className="fw-bold small">{pickupInfo.autoStand.name}</div>
                    </div>
                    <a
                      href={autoMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-primary mt-2 align-self-start"
                    >
                      Open on Map ↗
                    </a>
                  </div>
                </div>

                <div className="col-12 col-sm-6">
                  <div
                    className="p-3 rounded border h-100 d-flex flex-column justify-content-between"
                    style={{ backgroundColor: "var(--gt-surface-muted)" }}
                  >
                    <div>
                      <div className="d-flex justify-content-between align-items-center gap-1 mb-1">
                        <span className="badge text-bg-success">Bus Stop</span>
                        <small className="fw-semibold text-primary">{pickupInfo.busStop.distance}</small>
                      </div>
                      <div className="fw-bold small">{pickupInfo.busStop.name}</div>
                    </div>
                    <a
                      href={busMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-primary mt-2 align-self-start"
                    >
                      Open on Map ↗
                    </a>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2 align-items-center justify-content-between mb-3">
                <button
                  type="button"
                  className="btn btn-sm gt-btn-primary"
                  onClick={handleCheckTransit}
                >
                  Check Nearby Bus Stops (1.5 km)
                </button>

                <div className="d-flex align-items-center gap-2">
                  <label htmlFor="last-mile-km" className="small fw-semibold mb-0">
                    Trip km:
                  </label>
                  <input
                    id="last-mile-km"
                    type="number"
                    min="1"
                    max="40"
                    step="0.5"
                    className="form-control form-control-sm"
                    style={{ width: "76px" }}
                    value={lastMileKm}
                    onChange={(e) => setLastMileKm(e.target.value)}
                  />
                </div>
              </div>

              <p className="small text-secondary mb-3" data-testid="transit-status-msg">
                {transitMessage}
              </p>

              {transitMode === "stops" && busStops.length > 0 && (
                <div className="d-flex flex-column gap-2 mb-3" data-testid="bus-stops-list">
                  {busStops.map((stop) => (
                    <div
                      key={stop.id}
                      className="p-2 px-3 rounded border d-flex justify-content-between align-items-center gap-2"
                      style={{ backgroundColor: "var(--gt-surface-muted)" }}
                    >
                      <div>
                        <div className="fw-semibold">{stop.name}</div>
                        <small className="text-secondary">
                          {stop.meters} m away &bull; ~{stop.walkMinutes} min walk (80 m/min)
                        </small>
                      </div>
                      <span className="badge text-bg-success">Bus Transit</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="row g-2 mb-3" data-testid="fallback-rides-grid">
                <div className="col-6">
                  <div className="p-3 rounded border text-center h-100" style={{ backgroundColor: "var(--gt-surface-muted)" }}>
                    <small className="text-secondary d-block">Estimated Local Auto ({lastMileKm} km)</small>
                    <strong className="fs-4 text-primary">₹{fallbackFares.auto}</strong>
                    <small className="text-secondary d-block">
                      ₹{fallbackFares.autoBase} base + ₹{fallbackFares.autoPerKm}/km
                    </small>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-3 rounded border text-center h-100" style={{ backgroundColor: "var(--gt-surface-muted)" }}>
                    <small className="text-secondary d-block">Estimated Uber / Cab ({lastMileKm} km)</small>
                    <strong className="fs-4 text-primary">₹{fallbackFares.cab}</strong>
                    <small className="text-secondary d-block">
                      ₹{fallbackFares.cabBase} base + ₹{fallbackFares.cabPerKm}/km
                    </small>
                    <a
                      href="https://m.uber.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-primary mt-2 py-0 px-2"
                    >
                      Open Cab App ↗
                    </a>
                  </div>
                </div>
              </div>

              <div className="alert alert-info mb-0 small mt-auto">
                <strong>Hyper-Local Commute Hack:</strong>{" "}
                {activeCityObj?.commuteHack || `Check local shared auto stands and city bus depots in ${activeCityName}.`}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="card gt-surface-card p-3 p-md-4 h-100">
              <div className="d-flex justify-content-between align-items-center pb-2 mb-3 border-bottom">
                <h5 className="fw-bold mb-0">Fair Price &amp; Tourist Scam Guard</h5>
                <span className="badge text-bg-secondary">Verified City Tariff</span>
              </div>

              <form onSubmit={handleScamCheck} noValidate={false}>
                <div className="row g-3">
                  <div className="col-6">
                    <label htmlFor="guard-city" className="form-label small fw-semibold">
                      City
                    </label>
                    <select
                      id="guard-city"
                      data-testid="guard-city-select"
                      className="form-select"
                      value={guardCity}
                      onChange={(e) => setGuardCity(e.target.value)}
                    >
                      {guardCityOptions.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-6">
                    <label htmlFor="guard-mode" className="form-label small fw-semibold">
                      Vehicle Mode
                    </label>
                    <select
                      id="guard-mode"
                      className="form-select"
                      value={guardMode}
                      onChange={(e) => setGuardMode(e.target.value)}
                    >
                      {Object.entries(currentCityTariffs).map(([key, t]) => (
                        <option key={key} value={key}>
                          {t.label} (₹{t.base} + ₹{t.perKm}/km)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-6">
                    <label htmlFor="guard-km" className="form-label small fw-semibold">
                      Trip Distance (km)
                    </label>
                    <input
                      id="guard-km"
                      type="number"
                      min="0.5"
                      step="0.1"
                      required
                      className="form-control"
                      value={guardKm}
                      onChange={(e) => setGuardKm(e.target.value)}
                    />
                  </div>

                  <div className="col-6">
                    <label htmlFor="guard-quote" className="form-label small fw-semibold">
                      Driver Quoted Price (₹)
                    </label>
                    <input
                      id="guard-quote"
                      type="number"
                      min="1"
                      step="1"
                      required
                      className="form-control"
                      value={guardQuote}
                      onChange={(e) => setGuardQuote(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-check my-3">
                  <input
                    id="night-surcharge"
                    type="checkbox"
                    className="form-check-input"
                    checked={isNight}
                    onChange={(e) => setIsNight(e.target.checked)}
                  />
                  <label htmlFor="night-surcharge" className="form-check-label small fw-semibold">
                    Night Surcharge (11 PM – 5 AM, 1.25x tariff)
                  </label>
                </div>

                <div className="d-flex gap-2 mb-3">
                  <button type="submit" className="btn gt-btn-primary">
                    Check Fare
                  </button>
                  <button type="button" className="btn btn-outline-secondary" onClick={handleResetGuard}>
                    Reset
                  </button>
                </div>
              </form>

              {guardResult && (
                <div
                  className={`alert ${guardResult.valid ? guardResult.alertClass : "alert-danger"} mb-3`}
                  role="alert"
                  data-testid="scam-guard-result"
                >
                  {guardResult.valid ? (
                    <>
                      <strong>
                        {guardResult.title}
                        {guardResult.status !== "fair" ? ` (+${guardResult.markupPct}% markup)` : ""}
                      </strong>
                      <p className="mb-0 small mt-1">
                        Standard fare: <strong>₹{guardResult.baseFare}</strong> (with +15% traffic buffer: up to{" "}
                        <strong>₹{guardResult.fairMax}</strong>). Quoted <strong>₹{guardResult.quotedPrice}</strong>
                        {guardResult.extraAmount > 0 ? ` is ₹${guardResult.extraAmount} extra.` : " is within fair range."}
                      </p>
                    </>
                  ) : (
                    <span>{guardResult.error}</span>
                  )}
                </div>
              )}

              <div className="small text-secondary">
                <strong>{guardCity} Scam Advisories:</strong>
                <ul className="mb-0 mt-1 ps-3">
                  {advisories.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
