import React, { useEffect, useState } from "react";
import { analyzeHotelOffers, generateHotelsForCity, sortAndFilterHotels } from "../utils/travelLogic";

export default function HotelComparator({
  hotels,
  activeCity = "",
  onCityChange
}) {
  const [cityInput, setCityInput] = useState(activeCity);
  const [sortBy, setSortBy] = useState("rating-desc");
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    setCityInput(activeCity);
  }, [activeCity]);

  const query = cityInput.trim();
  const cityHotels = generateHotelsForCity(query, hotels);
  const displayedHotels = sortAndFilterHotels(cityHotels, { sortBy, minRating });

  return (
    <section id="hotels" className="gt-section">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
          <div>
            <span className="gt-section-kicker">Multi-Platform Local Hotel Comparison</span>
            <h2 className="fw-bold mb-1">
              {query ? `Hotels in ${query}` : "Compare Hotel Deals & Savings"}
            </h2>
            <p className="text-secondary mb-0">
              Showing {displayedHotels.length} hotels with star ratings, amenities, and lowest nightly rates across
              Goibibo, Agoda, and MakeMyTrip.
            </p>
          </div>
          <span className="badge rounded-pill text-bg-primary px-3 py-2" data-testid="hotel-count-badge">
            {displayedHotels.length} Hotel{displayedHotels.length === 1 ? "" : "s"} Shown
          </span>
        </div>

        <div className="card gt-surface-card p-3 mb-4">
          <div className="row g-3 align-items-end">
            <div className="col-12 col-lg-5">
              <label htmlFor="hotel-city-search" className="form-label small fw-semibold mb-1">
                Search Hotels by Indian City
              </label>
              <input
                id="hotel-city-search"
                type="search"
                className="form-control"
                value={cityInput}
                onChange={(e) => {
                  const val = e.target.value;
                  setCityInput(val);
                  if (onCityChange) onCityChange(val);
                }}
                placeholder="Type an Indian city (e.g. Mumbai, Jaipur, Manali, Udaipur)..."
              />
            </div>

            <div className="col-6 col-lg-3">
              <label htmlFor="hotel-sort-select" className="form-label small fw-semibold mb-1">
                Sort Hotels By
              </label>
              <select
                id="hotel-sort-select"
                className="form-select"
                data-testid="hotel-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="rating-desc">Highest Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="savings-desc">Biggest Savings</option>
              </select>
            </div>

            <div className="col-6 col-lg-4">
              <div className="d-flex flex-wrap gap-1 justify-content-lg-end align-items-center mb-1">
                <small className="text-secondary fw-semibold me-1">Rating:</small>
                {[
                  { label: "All", value: 0 },
                  { label: "4.0★+", value: 4.0 },
                  { label: "4.5★+", value: 4.5 }
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`btn btn-sm rounded-pill ${
                      minRating === opt.value ? "gt-btn-primary" : "btn-outline-secondary"
                    }`}
                    onClick={() => setMinRating(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="d-flex flex-wrap gap-1 justify-content-lg-end">
                {["Mumbai", "Jaipur", "Manali", "South Goa", "Udaipur"].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`btn btn-sm rounded-pill ${
                      query.toLowerCase() === preset.toLowerCase() ? "gt-btn-accent" : "btn-outline-secondary"
                    }`}
                    onClick={() => {
                      setCityInput(preset);
                      if (onCityChange) onCityChange(preset);
                    }}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {displayedHotels.length === 0 ? (
          <div className="alert alert-info text-center py-4" role="status" data-testid="no-hotels-msg">
            No hotels match the selected rating filter in <strong>{query || "this city"}</strong>.
            <div className="mt-2">
              <button
                type="button"
                className="btn btn-sm gt-btn-primary"
                onClick={() => setMinRating(0)}
              >
                Reset Rating Filter
              </button>
            </div>
          </div>
        ) : (
          <div className="row g-4" data-testid="hotels-grid">
            {displayedHotels.map((hotel) => {
              const analysis = analyzeHotelOffers(hotel);
              if (!analysis.winningOffer) return null;

              return (
                <div key={hotel.id} className="col-12 col-md-6 col-lg-4">
                  <article className="card h-100 gt-surface-card" data-testid={`hotel-card-${hotel.id}`}>
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                        <div>
                          <h5 className="card-title fw-bold mb-0">{hotel.name}</h5>
                          <small className="text-secondary d-block">
                            {hotel.city} &bull;{" "}
                            <strong className="text-warning">★ {hotel.rating}</strong> ({hotel.reviewCount} reviews)
                          </small>
                        </div>
                        <span className="badge text-bg-secondary">
                          {analysis.offers.length} Site{analysis.offers.length === 1 ? "" : "s"}
                        </span>
                      </div>

                      {Array.isArray(hotel.amenities) && hotel.amenities.length > 0 && (
                        <div className="d-flex flex-wrap gap-1 mb-2">
                          {hotel.amenities.map((perk) => (
                            <span key={perk} className="gt-nearby-pill">
                              {perk}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="table-responsive my-2 flex-grow-1">
                        <table className="table table-sm align-middle mb-0">
                          <thead>
                            <tr>
                              <th>Platform</th>
                              <th>Perks</th>
                              <th className="text-end">Rate</th>
                            </tr>
                          </thead>
                          <tbody>
                            {analysis.offers.map((offer) => {
                              const isLowest = offer.price === analysis.lowestPrice;
                              return (
                                <tr key={offer.site} className={isLowest ? "table-success" : ""}>
                                  <td className="fw-semibold">
                                    <a
                                      href={offer.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-decoration-none text-reset"
                                    >
                                      {offer.site}
                                    </a>
                                    {isLowest && (
                                      <span className="badge text-bg-success ms-1">Lowest</span>
                                    )}
                                  </td>
                                  <td className="small">
                                    {offer.freeBreakfast ? "✓ B'fast " : ""}
                                    {offer.freeCancellation ? "✓ Free Cancel" : "Standard"}
                                  </td>
                                  <td className="text-end fw-bold">
                                    ₹{offer.price.toLocaleString("en-IN")}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      <div className="d-flex justify-content-between align-items-center mt-2 mb-3">
                        {analysis.hasComparison && analysis.savings > 0 ? (
                          <span className="text-success fw-bold small" data-testid={`hotel-savings-${hotel.id}`}>
                            Save ₹{analysis.savings.toLocaleString("en-IN")}
                          </span>
                        ) : (
                          <span className="text-secondary small">Direct single-site listing</span>
                        )}
                        <span className="fw-bold text-primary">
                          Best: ₹{analysis.lowestPrice.toLocaleString("en-IN")}/night
                        </span>
                      </div>

                      <a
                        href={analysis.winningOffer.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn gt-btn-primary w-100 mt-auto"
                      >
                        Book on {analysis.winningOffer.site} &rarr;
                      </a>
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
