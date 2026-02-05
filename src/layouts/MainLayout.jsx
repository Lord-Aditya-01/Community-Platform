import { Link } from "react-router-dom";

export default function MainLayout({ children }) {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> |
        <Link to="/login">Login</Link>
      </nav>

      {children}
    </div>
  );
}
