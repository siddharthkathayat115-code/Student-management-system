export default function Logo({ light = false }) {
  return (
    <div className={`logo ${light ? "logo-light" : ""}`}>
      <span className="logo-icon">🎓</span>
      <span className="logo-text">Student<br />Management System</span>
    </div>
  );
}
