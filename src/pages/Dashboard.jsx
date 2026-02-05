import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const modules = [
    {
      title: "Food Management",
      desc: "Donate surplus food & manage hunger relief",
      color: "food",
      path: "/food",
      icon: "🍽️",
    },
    {
      title: "Education",
      desc: "Share resources & support learning",
      color: "education",
      path: "/education",
      icon: "📚",
    },
    {
      title: "Health",
      desc: "Health awareness & emergency support",
      color: "health",
      path: "/health",
      icon: "🏥",
    },
    {
      title: "Governance",
      desc: "Report issues & improve transparency",
      color: "governance",
      path: "/governance",
      icon: "⚖️",
    },
  ];

  return (
    <div className="dashboard-page">
      {/* HEADER */}
      <header className="dashboard-header">
        <div className="logo">
          🌍 <span>Community Platform</span>
        </div>
        <p>Building sustainable communities through technology</p>
      </header>

      {/* STATS */}
      <div className="stats-row">
        <div className="stat">32<br /><span>Food Donations</span></div>
        <div className="stat">14<br /><span>Active Requests</span></div>
        <div className="stat">56<br /><span>Resources</span></div>
        <div className="stat">9<br /><span>Issues</span></div>
      </div>

      {/* MODULE CARDS */}
      <div className="modules-grid">
        {modules.map((m, i) => (
          <div
            key={i}
            className={`module-card ${m.color}`}
            onClick={() => navigate(m.path)}
          >
            <div className="icon">{m.icon}</div>
            <h3>{m.title}</h3>
            <p>{m.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
