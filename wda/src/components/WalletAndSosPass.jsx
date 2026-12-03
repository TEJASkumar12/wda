import React, { useEffect, useState } from "react";

export default function WalletAndSosPass({ selectedCity }) {
  const [travelerName, setTravelerName] = useState("Smart Traveler");
  const [bloodGroup, setBloodGroup] = useState("O+");
  const [emergencyPhone, setEmergencyPhone] = useState("9876543210");
  const [sosGenerated, setSosGenerated] = useState(false);

  const cityName = selectedCity?.city || selectedCity?.name || "India";

  const drawSosCard = () => {
    const sCanvas = document.getElementById("gotrip-sos-canvas");
    if (!sCanvas) return;
    const sCtx = sCanvas.getContext?.("2d");
    if (!sCtx) return;

    sCtx.clearRect(0, 0, sCanvas.width, sCanvas.height);
    sCtx.fillStyle = "#fff5f5";
    sCtx.fillRect(0, 0, sCanvas.width, sCanvas.height);
    sCtx.strokeStyle = "#dc3545";
    sCtx.lineWidth = 4;
    sCtx.strokeRect(2, 2, sCanvas.width - 4, sCanvas.height - 4);

    sCtx.fillStyle = "#dc3545";
    sCtx.fillRect(0, 0, sCanvas.width, 52);
    sCtx.fillStyle = "#ffffff";
    sCtx.font = "bold 19px Segoe UI, sans-serif";
    sCtx.fillText("GOTRIP EMERGENCY SOS & MEDICAL AID CARD", 24, 33);

    sCtx.fillStyle = "#0f172a";
    sCtx.font = "bold 17px Segoe UI, sans-serif";
    sCtx.fillText(`Traveler: ${travelerName || "Smart Traveler"}  |  Blood Group: ${bloodGroup}`, 24, 88);
    sCtx.font = "15px Segoe UI, sans-serif";
    sCtx.fillText(`Emergency Contact: ${emergencyPhone}  |  City: ${cityName}`, 24, 116);

    const helplines = [
      ["112", "Police / National SOS"],
      ["108", "Ambulance / Medical"],
      ["1363", "Tourist Helpline"]
    ];
    helplines.forEach(([num, label], i) => {
      const x = 24 + i * 242;
      sCtx.fillStyle = "#ffffff";
      sCtx.fillRect(x, 140, 224, 86);
      sCtx.strokeStyle = "#f5c2c7";
      sCtx.lineWidth = 2;
      sCtx.strokeRect(x, 140, 224, 86);
      sCtx.fillStyle = "#dc3545";
      sCtx.font = "bold 28px Segoe UI, sans-serif";
      sCtx.fillText(num, x + 16, 182);
      sCtx.fillStyle = "#475569";
      sCtx.font = "bold 12px Segoe UI, sans-serif";
      sCtx.fillText(label, x + 16, 208);
    });
  };

  useEffect(() => {
    drawSosCard();
  }, [travelerName, bloodGroup, emergencyPhone, cityName, sosGenerated]);

  const handleDownloadSosPng = () => {
    const canvas = document.getElementById("gotrip-sos-canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "GoTrip-Emergency-SOS.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const osmHospitalUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
    `hospital near ${cityName}`
  )}`;
  const osmPoliceUrl = `https://www.openstreetmap.org/search?query=${encodeURIComponent(
    `police station near ${cityName}`
  )}`;

  return (
    <section id="sos-safety" className="gt-section gt-section-alt">
      <div className="container">
        <div className="mb-4">
          <span className="gt-section-kicker">Offline Traveler Safety &amp; Instant Aid</span>
          <h2 className="fw-bold mb-1">Offline Emergency SOS &amp; Medical Aid</h2>
          <p className="text-secondary mb-0">
            Access one-tap national emergency helplines, nearby hospital/police map searches, and generate your
            downloadable Emergency SOS Card.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-12 col-lg-5">
            <div className="card gt-surface-card p-3 p-md-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-center pb-2 mb-3 border-bottom">
                  <h5 className="fw-bold mb-0">One-Tap Emergency Helplines</h5>
                  <span className="badge text-bg-danger">24x7 Active</span>
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-4">
                    <a href="tel:112" className="btn btn-danger w-100 py-2">
                      <div className="fs-4 fw-bold">112</div>
                      <small>Police SOS</small>
                    </a>
                  </div>
                  <div className="col-4">
                    <a href="tel:108" className="btn btn-danger w-100 py-2">
                      <div className="fs-4 fw-bold">108</div>
                      <small>Ambulance</small>
                    </a>
                  </div>
                  <div className="col-4">
                    <a href="tel:1363" className="btn btn-outline-danger w-100 py-2">
                      <div className="fs-4 fw-bold">1363</div>
                      <small>Tourist Aid</small>
                    </a>
                  </div>
                </div>

                <div className="p-3 rounded border mb-3" style={{ backgroundColor: "var(--gt-surface-muted)" }}>
                  <div className="fw-bold small mb-2">Find Nearby Aid in {cityName}</div>
                  <div className="d-flex flex-wrap gap-2">
                    <a
                      href={osmHospitalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-primary"
                    >
                      Nearest Hospitals in {cityName} ↗
                    </a>
                    <a
                      href={osmPoliceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline-secondary"
                    >
                      Police Stations ↗
                    </a>
                  </div>
                </div>
              </div>

              <div className="alert alert-danger mb-0 small">
                <strong>Offline Safety Checklist:</strong> Keep an offline PNG copy of your Emergency SOS Card on your
                phone lock screen alongside your hotel address and blood group before heading out.
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="card gt-surface-card p-3 p-md-4 h-100">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 pb-2 mb-3 border-bottom">
                <h5 className="fw-bold mb-0">Emergency SOS Card Generator</h5>
                <span className="badge text-bg-danger">HTML5 Canvas PNG</span>
              </div>

              <form
                className="row g-2 mb-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSosGenerated(true);
                  drawSosCard();
                }}
              >
                <div className="col-12 col-md-4">
                  <label htmlFor="pass-name" className="form-label small fw-semibold">
                    Traveler Name
                  </label>
                  <input
                    id="pass-name"
                    type="text"
                    required
                    className="form-control form-control-sm"
                    value={travelerName}
                    onChange={(e) => setTravelerName(e.target.value)}
                  />
                </div>
                <div className="col-6 col-md-3">
                  <label htmlFor="pass-blood" className="form-label small fw-semibold">
                    Blood Group
                  </label>
                  <select
                    id="pass-blood"
                    className="form-select form-select-sm"
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                  >
                    <option value="O+">O+</option>
                    <option value="A+">A+</option>
                    <option value="B+">B+</option>
                    <option value="AB+">AB+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
                <div className="col-6 col-md-5">
                  <label htmlFor="pass-phone" className="form-label small fw-semibold">
                    Emergency Contact (10 digits)
                  </label>
                  <div className="input-group input-group-sm">
                    <input
                      id="pass-phone"
                      type="tel"
                      pattern="[0-9]{10}"
                      required
                      className="form-control"
                      value={emergencyPhone}
                      onChange={(e) => setEmergencyPhone(e.target.value)}
                    />
                    <button type="submit" className="btn gt-btn-primary">
                      Generate SOS Card
                    </button>
                  </div>
                </div>
              </form>

              <div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <small className="fw-bold text-danger">Emergency SOS Card</small>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger py-0"
                    disabled={!sosGenerated}
                    onClick={handleDownloadSosPng}
                  >
                    Download SOS PNG
                  </button>
                </div>
                <canvas
                  id="gotrip-sos-canvas"
                  width="760"
                  height="245"
                  className="gt-preview-canvas"
                ></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
