import Icon from "./Icon";

export default function Logo({ light = false }) {
  return (
    <div className={`logo ${light ? "logo-light" : ""}`}>
      <span className="logo-icon"><Icon name="graduation" size={22} /></span>
      <span className="logo-text">Student<br />Management System</span>
    </div>
  );
}
