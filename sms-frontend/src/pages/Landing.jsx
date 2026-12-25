import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import campus from "../assets/campus.svg";
import Icon from "../components/Icon";

const features = [
  ["users", "Student records", "Create, search, update and maintain student information from one organised workspace."],
  ["book", "Course information", "Keep course details and academic information easy to access."],
  ["clipboard", "Academic activities", "Give students a clear place to view learning activities and updates."],
  ["chart", "Progress overview", "Review key information through clear summaries and reports."],
  ["shield", "Role-based access", "Separate administrative tools from student features with secure role access."],
  ["bell", "Announcements", "Keep important academic notices visible to the student community."],
];

export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero">
          <div className="hero-text">
            <h1>Courses, assignments and student records in one place</h1>
            <p>EduTrack brings student information and academic activities together in one clear, secure and easy-to-use system.</p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-lg">Create an account <Icon name="arrow" size={18} /></Link>
              <Link to="/login" className="btn btn-text btn-lg">Sign in to your account</Link>
            </div>
            <div className="hero-trust"><span><Icon name="shield" size={17} /> Role-based access</span><span><Icon name="users" size={17} /> Simple student records</span></div>
          </div>
          <img className="hero-image" src={campus} alt="Students walking to a campus below the hills" />
        </section>

        <section id="features" className="section features-section">
          <div className="section-heading"><h2>Everything in one organised place</h2><p>Tools designed to make everyday academic administration simpler.</p></div>
          <div className="feature-grid">
            {features.map(([icon, title, text], index) => <article className="feature" key={title}><span className="feature-icon"><Icon name={icon} size={23} /></span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section id="roles" className="section roles-section">
          <div className="section-heading"><h2>The right tools for every user</h2><p>A focused experience with the information and actions each user needs.</p></div>
          <div className="role-grid">
            <article className="role-card role-admin"><span className="role-symbol"><Icon name="shield" size={26} /></span><div><span className="role-kicker">ADMINISTRATOR</span><h3>Manage with confidence</h3><p>Maintain student records, oversee academic information and access administrative tools from one dashboard.</p></div></article>
            <article className="role-card role-student"><span className="role-symbol"><Icon name="graduation" size={26} /></span><div><span className="role-kicker">STUDENT</span><h3>Stay on track</h3><p>Access your learning information, courses and relevant academic updates in a clear personal workspace.</p></div></article>
          </div>
        </section>
        <section className="closing-cta"><div><h2>Make student management simpler.</h2></div><Link to="/register" className="btn btn-light btn-lg">Get started <Icon name="arrow" size={18} /></Link></section>
      </main>
      <Footer />
    </>
  );
}
