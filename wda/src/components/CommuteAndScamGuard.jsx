import React, { useEffect, useState } from "react";
import { CITY_BUS_STOPS, CITY_PICKUP_POINTS } from "../data/tariffs";
import {
  calculateHaversineKm,
  estimateWalkingMinutes
} from "../utils/travelLogic";

export default function CommuteAndScamGuard({
  destinations,
  selectedCity,
  onSelectCity
}) {
  const [busStops, setBusStops] = useState([]);
  const [transitMode, setTransitMode] = useState("idle");

  const activeCityObj =
    destinations.find(
      (d) =>
        d.id === selectedCity?.id ||
        d.city.toLowerCase() === (selectedCity?.city || selectedCity?.name || "").toLowerCase()
    ) || destinations[0];

  const activeCityName = activeCityObj?.city || activeCityObj?.name || "Jaipur";
  const [transitMessage, setTransitMessage] = useState(
    () => `Look up public bus stops in ${activeCityName}.`
  );

  useEffect(() => {
    setBusStops([]);
    setTransitMode("idle");
    setTransitMessage(`Look up public bus stops in ${activeCityName}.`);
  }, [activeCityObj?.id, activeCityName]);

  const handleCheckTransit = () => {
    if (!activeCityObj) return;
    const localStops = CITY_BUS_STOPS[activeCityName] || [];

    if (localStops.length === 0) {
      setBusStops([]);
      setTransitMode("fallback");
      setTransitMessage(
        `No scheduled local bus stops found in ${activeCityName}. Use the Auto Stand or Bus Stop map links above.`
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
    setTransitMessage(`Showing ${enriched.length} public bus stop(s) in ${activeCityName}:`);
  };

  const pickupInfo = CITY_PICKUP_POINTS[activeCityName] || {
    autoStand: { name: `${activeCityName} Central Railway/Market Auto Stand`, statusBadge: "Local Transit Hub" },
    busStop: { name: `${activeCityName} Main Bus Terminal / City Bus Stop`, statusBadge: "City Transit Stop" }
  };

  const autoMapUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
    `auto stand near ${activeCityName}`
  )}`;
  const busMapUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
    `bus stop near ${activeCityName}`
  )}`;

  return (
    <section id="commute" className="gt-section">
      <div className="container">
        <div className="mb-4">
          <span className="gt-section-kicker">Last-Mile Transit Lookup</span>
          <h2 className="fw-bold mb-1">Hyper-Local Commute Finder</h2>
          <p className="text-secondary mb-0">
            Locate local auto stands and public bus stops across your selected Indian city.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-12">
            <div className="card gt-surface-card p-3 p-md-4 h-100">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pb-2 mb-3 border-bottom">
                <h5 className="fw-bold mb-0">Local Transit Hubs &amp; Bus Stops</h5>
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
                        <small className="fw-semibold text-primary">
                          {pickupInfo.autoStand.statusBadge || "Local Transit Hub"}
                        </small>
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
                        <small className="fw-semibold text-primary">
                          {pickupInfo.busStop.statusBadge || "City Transit Stop"}
                        </small>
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

              <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
                <button
                  type="button"
                  className="btn btn-sm gt-btn-primary"
                  onClick={handleCheckTransit}
                >
                  Find Local Bus Stops
                </button>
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

              <div className="alert alert-info mb-0 small mt-auto">
                <strong>Hyper-Local Commute Hack:</strong>{" "}
                {activeCityObj?.commuteHack || `Check local shared auto stands and city bus depots in ${activeCityName}.`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
