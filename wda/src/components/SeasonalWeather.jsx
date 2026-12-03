import React from "react";
import { CITY_WEATHER } from "../data/weather";
import { WMO_WEATHER_MAP } from "../utils/travelLogic";

const DEFAULT_WEATHER = {
  temperature: 26,
  windspeed: 10,
  weathercode: 1,
  bestSeason: "Oct - Mar",
  advisory: "Comfortable weather for sightseeing and local walks."
};

export default function SeasonalWeather({ destinations, selectedCity, onSelectCity }) {
  const activeCityObj =
    destinations.find(
      (d) =>
        d.id === selectedCity?.id ||
        d.city.toLowerCase() === (selectedCity?.city || selectedCity?.name || "").toLowerCase()
    ) || destinations[0];

  const weather = (activeCityObj && CITY_WEATHER[activeCityObj.id]) || DEFAULT_WEATHER;
  const wmoInfo = WMO_WEATHER_MAP[weather.weathercode] || { label: "Pleasant", icon: "🌤️" };

  return (
    <div className="card gt-surface-card p-3 p-md-4 h-100 d-flex flex-column justify-content-between">
      <div>
        <div className="d-flex justify-content-between align-items-center gap-2 pb-2 mb-3 border-bottom">
          <h5 className="fw-bold mb-0">Seasonal Weather Guide</h5>
          <select
            className="form-select form-select-sm w-auto"
            aria-label="Select city for weather guide"
            data-testid="weather-city-select"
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

        <div className="gt-weather-hero d-flex justify-content-between align-items-center mb-3">
          <div>
            <div className="display-5 fw-bold mb-0" data-testid="weather-temp-readout">
              {weather.temperature}°C
            </div>
            <div className="fw-semibold fs-5" data-testid="weather-city-name">
              {activeCityObj?.name}
            </div>
            <small className="opacity-75">
              {wmoInfo.label} • Wind {weather.windspeed} km/h
            </small>
          </div>
          <div className="display-3" aria-hidden="true">
            {wmoInfo.icon}
          </div>
        </div>

        <div className="row g-2 mb-3">
          <div className="col-6">
            <div className="p-3 rounded border h-100" style={{ backgroundColor: "var(--gt-surface-muted)" }}>
              <small className="text-secondary d-block">Condition</small>
              <strong className="text-primary">{wmoInfo.label}</strong>
            </div>
          </div>
          <div className="col-6">
            <div className="p-3 rounded border h-100" style={{ backgroundColor: "var(--gt-surface-muted)" }}>
              <small className="text-secondary d-block">Best Season</small>
              <strong className="text-primary">{weather.bestSeason}</strong>
            </div>
          </div>
        </div>

        <div className="p-3 rounded border mb-3" style={{ backgroundColor: "var(--gt-surface-muted)" }}>
          <small className="text-secondary fw-semibold d-block mb-1">Travel Climate Advisory</small>
          <p className="small mb-0">{weather.advisory}</p>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center pt-2 border-top">
        <small className="text-secondary">Source: Local Static Climate Dataset</small>
        <span className="badge text-bg-light border">Offline Static Data</span>
      </div>
    </div>
  );
}
