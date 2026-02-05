import "../styles/governance.css";

export default function Governance() {
  return (
    <div className="governance-page">

      {/* HEADER */}
      <div className="governance-header">
        <h1>⚖️ Governance & Community Reporting</h1>
        <p>
          Promote transparency, report issues, and contribute to building
          stronger communities.
        </p>
      </div>

      {/* QUICK ACTIONS */}
      <div className="governance-actions">

        <div className="gov-card report">
          <h3>Report Issue</h3>
          <p>
            Report sanitation problems, infrastructure issues, or community concerns.
          </p>
          <button>Report Now</button>
        </div>

        <div className="gov-card track">
          <h3>Track Reports</h3>
          <p>
            Monitor progress and status of previously submitted reports.
          </p>
          <button>View Reports</button>
        </div>

        <div className="gov-card participation">
          <h3>Community Participation</h3>
          <p>
            Engage with local initiatives and collaborate with NGOs.
          </p>
          <button>Join Now</button>
        </div>

      </div>

      {/* ACTIVE ISSUES */}
      <div className="issues-section">

        <h2>Recent Community Issues</h2>

        <div className="issues-grid">

          <div className="issue-card">
            <h4>🚧 Road Damage</h4>
            <p>Reported near Main Street. Status: Pending</p>
          </div>

          <div className="issue-card">
            <h4>🗑️ Waste Management</h4>
            <p>Garbage collection delay in North Area. Status: In Progress</p>
          </div>

          <div className="issue-card">
            <h4>💡 Street Lights</h4>
            <p>Non-working lights reported near school zone.</p>
          </div>

        </div>

      </div>

      {/* TRANSPARENCY INFO */}
      <div className="transparency-section">

        <h2>Transparency & Accountability</h2>

        <p>
          Our platform promotes community-driven governance by enabling
          citizens to report problems, track resolutions, and collaborate
          with local authorities.
        </p>

      </div>

    </div>
  );
}
