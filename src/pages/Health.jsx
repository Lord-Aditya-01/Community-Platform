import "../styles/health.css";

export default function Health() {
  return (
    <div className="health-page">

      {/* HEADER */}
      <div className="health-header">
        <h1>🏥 Community Health & Well-being</h1>
        <p>
          Promote healthy living, access emergency help, and stay informed about
          community health initiatives.
        </p>
      </div>

      {/* QUICK ACTIONS */}
      <div className="health-actions">

        <div className="health-card awareness">
          <h3>Health Awareness</h3>
          <p>
            Learn about hygiene, nutrition, mental health, and disease prevention.
          </p>
          <button>View Tips</button>
        </div>

        <div className="health-card emergency">
          <h3>Emergency Help</h3>
          <p>
            Access emergency contacts and nearby healthcare services quickly.
          </p>
          <button>Emergency Contacts</button>
        </div>

        <div className="health-card services">
          <h3>Healthcare Services</h3>
          <p>
            Discover nearby hospitals, clinics, and health camps in your area.
          </p>
          <button>Find Services</button>
        </div>

      </div>

      {/* HEALTH INFORMATION SECTION */}
      <div className="health-info">

        <h2>Community Health Topics</h2>

        <div className="info-grid">

          <div className="info-box">
            <h4>🧼 Hygiene & Sanitation</h4>
            <p>
              Regular handwashing, clean surroundings, and safe waste disposal
              reduce disease spread.
            </p>
          </div>

          <div className="info-box">
            <h4>🥗 Nutrition & Diet</h4>
            <p>
              Balanced meals with fruits, vegetables, and proteins improve
              overall health.
            </p>
          </div>

          <div className="info-box">
            <h4>🧠 Mental Health</h4>
            <p>
              Stress management, community support, and awareness improve
              emotional well-being.
            </p>
          </div>

          <div className="info-box">
            <h4>🏃 Physical Activity</h4>
            <p>
              Daily exercise strengthens immunity and promotes a healthier lifestyle.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
