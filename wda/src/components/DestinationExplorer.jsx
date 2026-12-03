import React, { useState } from "react";
import { getCityAwareFallbackImage } from "../data/destinations";

const CATEGORIES = ["All", "Beach", "Heritage", "Adventure"];

export default function DestinationExplorer({
  places,
  searchText,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  maxBudget,
  onMaxBudgetChange,
  wishlistIds,
  onToggleWishlist,
  onSelectCity,
  onAddToItinerary,
  onOpenHotelsForCity,
  onBackToHero,
  activeDay
}) {
  const [cardDays, setCardDays] = useState({});

  return (
    <section id="explore" className="gt-section">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <span className="gt-section-kicker">India Landmarks &amp; Attractions Explorer</span>
            <h2 className="fw-bold mb-1">Pick the Perfect Place</h2>
            <p className="text-secondary mb-0">
              Search any Indian city (e.g., Mumbai, Jaipur, Manali, South Goa) or landmark name to explore its famous
              places with visiting hours, costs, and itinerary tools.
            </p>
          </div>
          <div className="d-flex flex-wrap align-items-center gap-2">
            <span className="badge rounded-pill text-bg-primary px-3 py-2" data-testid="explorer-count">
              {places.length} Attraction{places.length === 1 ? "" : "s"} Shown
            </span>
            {searchText.trim() && (
              <button
                type="button"
                className="btn btn-sm gt-btn-accent rounded-pill"
                onClick={() => onOpenHotelsForCity(places[0]?.city || searchText.trim())}
              >
                Hotels in {places[0]?.city || searchText.trim()} &rarr;
              </button>
            )}
            <button type="button" className="btn btn-sm btn-outline-secondary rounded-pill" onClick={onBackToHero}>
              ← Back to Hero
            </button>
          </div>
        </div>

        <div className="card gt-surface-card p-3 p-md-4 mb-4">
          <div className="row g-3 align-items-end">
            <div className="col-12 col-md-5">
              <label htmlFor="explorer-search" className="form-label fw-semibold small mb-1">
                Live Destination Search
              </label>
              <input
                id="explorer-search"
                type="search"
                className="form-control"
                value={searchText}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search city or landmark (e.g. mumbai, gateway, jaipur, manali)..."
              />
            </div>

            <div className="col-12 col-md-4">
              <div className="d-flex justify-content-between align-items-center mb-1">
                <label htmlFor="budget-slider" className="form-label fw-semibold small mb-0">
                  Max Visit Cost
                </label>
                <strong className="text-primary">₹{maxBudget.toLocaleString("en-IN")}</strong>
              </div>
              <input
                id="budget-slider"
                type="range"
                className="form-range"
                min="500"
                max="5000"
                step="250"
                value={maxBudget}
                onChange={(e) => onMaxBudgetChange(Number(e.target.value))}
              />
            </div>

            <div
              className="col-12 col-md-3 d-flex flex-wrap gap-1 justify-content-md-end"
              role="group"
              aria-label="Category filter"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`btn btn-sm rounded-pill ${
                    selectedCategory === cat ? "gt-btn-primary" : "btn-outline-secondary"
                  }`}
                  onClick={() => onCategoryChange(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {places.length === 0 ? (
          <div className="alert alert-info text-center py-4" role="status">
            <h5 className="fw-bold mb-1">No landmarks found</h5>
            <p className="mb-3">Try increasing your max visit cost or searching another Indian city or spot.</p>
            <button
              type="button"
              className="btn btn-sm gt-btn-primary"
              onClick={() => {
                onSearchChange("");
                onCategoryChange("All");
                onMaxBudgetChange(5000);
              }}
            >
              Show All Curated Landmarks
            </button>
          </div>
        ) : (
          <div className="row g-4" data-testid="destination-cards-grid">
            {places.map((place, idx) => {
              const isSaved = wishlistIds.includes(place.id);
              const fallbackImg = getCityAwareFallbackImage(place.category, place.state || place.city, idx);
              const customDay = cardDays[place.id] ?? activeDay;
              const locationLabel = place.state ? `${place.city}, ${place.state}` : place.region;

              const fatigueTone =
                place.fatiguePoints <= 20
                  ? "text-bg-success"
                  : place.fatiguePoints <= 35
                  ? "text-bg-warning"
                  : "text-bg-danger";

              return (
                <div key={place.id} className="col-12 col-md-6 col-lg-4">
                  <article className="card h-100 gt-surface-card gt-dest-card" data-testid={`dest-card-${place.id}`}>
                    <div className="gt-card-img-wrap">
                      <img
                        src={place.image || fallbackImg}
                        alt={place.name}
                        className="gt-card-img"
                        loading="lazy"
                        onError={(e) => {
                          if (e.currentTarget.src !== fallbackImg) {
                            e.currentTarget.src = fallbackImg;
                          }
                        }}
                      />

                      <span className="badge text-bg-dark position-absolute top-0 start-0 m-2">
                        {place.category}
                      </span>
                      <span className="badge text-bg-warning position-absolute top-0 end-0 m-2">
                        ★ {place.rating.toFixed(1)}
                      </span>

                      <button
                        type="button"
                        className={`gt-wish-icon-btn ${isSaved ? "saved" : ""}`}
                        onClick={() => onToggleWishlist(place)}
                        aria-label={`Save ${place.name} to Wishlist`}
                        aria-pressed={isSaved}
                      >
                        ♥
                      </button>
                    </div>

                    <div className="card-body d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                        <div>
                          <h5 className="card-title fw-bold mb-0">{place.name}</h5>
                          <small className="text-secondary">{locationLabel}</small>
                        </div>
                        <span className="fw-bold fs-6 text-primary text-nowrap">
                          ₹{place.price.toLocaleString("en-IN")}
                        </span>
                      </div>

                      <p className="card-text small text-secondary mt-2 mb-2">
                        {place.description || place.tagline}
                      </p>

                      {place.bestTime && (
                        <div className="small fw-semibold text-primary mb-2">
                          🕒 {place.bestTime}
                        </div>
                      )}

                      <div className="d-flex justify-content-between align-items-center mt-auto mb-3 pt-1">
                        <span className={`badge ${fatigueTone}`}>Fatigue: {place.fatiguePoints} pts</span>
                        <small className="text-secondary">
                          {place.lat.toFixed(2)}°N, {place.lng.toFixed(2)}°E
                        </small>
                      </div>

                      <div className="d-flex gap-2 align-items-center">
                        <div className="input-group input-group-sm flex-grow-1">
                          <span className="input-group-text">Day</span>
                          <input
                            type="number"
                            min="1"
                            max="3"
                            aria-label={`Target day number for ${place.name}`}
                            className="form-control"
                            style={{ maxWidth: "56px" }}
                            value={customDay}
                            onChange={(e) => {
                              const val = Math.min(3, Math.max(1, Number(e.target.value) || 1));
                              setCardDays((prev) => ({ ...prev, [place.id]: val }));
                            }}
                          />
                          <button
                            type="button"
                            className="btn gt-btn-primary"
                            onClick={() => onAddToItinerary(place, Number(customDay) || 1)}
                          >
                            + Add
                          </button>
                        </div>

                        <button
                          type="button"
                          className="btn btn-sm btn-outline-primary text-nowrap"
                          onClick={() => {
                            onSelectCity(place);
                            document.getElementById("map-weather")?.scrollIntoView({ behavior: "smooth" });
                          }}
                        >
                          Map
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
