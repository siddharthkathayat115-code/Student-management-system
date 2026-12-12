import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const features = [
  ["👤", "Student Record Management", "Add, view, search, edit and delete student records in one place."],
  ["📘", "Course Management", "Create and manage courses, enrolments and academic details."],
  ["📝", "Assignments", "Students view assignments and track what is due and completed."],
  ["✅", "Attendance", "Record and view attendance for every student and course."],
  ["📊", "Reports", "Statistics, charts and tables to understand academic performance."],
  ["🔔", "Notifications", "Announcements and updates delivered straight to students."],
];

export default function Landing() {
  return (
    <>
      <Navbar />
      <section className="hero">
        <div className="hero-text">
          <h1>Student<br />Management<br /><span>System</span></h1>
          <p>Manage students. Track progress. Build a better learning environment.</p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary btn-lg">Get started</Link>
            <Link to="/login" className="btn btn-outline btn-lg">Login</Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-card">
            <div className="art-row"><b>ID</b><b>Name</b><b>Course</b><b>Status</b></div>
            <div className="art-row"><span>ST001</span><span>John Smith</span><span>BCA</span><em className="ok">Active</em></div>
            <div className="art-row"><span>ST002</span><span>Maria Garcia</span><span>BSc IT</span><em className="ok">Active</em></div>
            <div className="art-row"><span>ST003</span><span>David Lee</span><span>BBA</span><em className="bad">Inactive</em></div>
            <div className="art-row"><span>ST004</span><span>Sarah Kim</span><span>BCA</span><em className="ok">Active</em></div>
          </div>
          <div className="art-cap">🎓</div>
        </div>
      </section>

      <section id="features" className="section">
        <h2>Everything you need to manage student records</h2>
        <div className="feature-grid">
          {features.map(([icon, title, text]) => (
            <div className="feature" key={title}>
              <span className="feature-icon">{icon}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="roles" className="section section-alt">
        <h2>Built for two kinds of users</h2>
        <div className="role-grid">
          <div className="role-card">
            <h3>Admin</h3>
            <p>Manage student records, courses, assignments, attendance and reports from one dashboard.</p>
          </div>
          <div className="role-card">
            <h3>Student</h3>
            <p>View your own courses, assignments, attendance, grades and announcements.</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
