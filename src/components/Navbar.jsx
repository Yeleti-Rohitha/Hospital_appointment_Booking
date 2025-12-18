import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>🏥 Hospital System</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/book">Book Appointment</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
}