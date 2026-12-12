import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Student Management System · Softwarica College of IT &amp; E-commerce</p>
      <Link to="/terms">Terms and Conditions</Link>
    </footer>
  );
}
