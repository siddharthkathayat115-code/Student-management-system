import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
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
            <span className="eyebrow"><span className="eyebrow-line" /> SMARTER ACADEMIC MANAGEMENT</span>
            <h1>One platform.<br /><span>Better learning</span><br />experiences.</h1>
            <p>EduTrack brings student information and academic activities together in one clear, secure and easy-to-use system.</p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-lg">Create an account <Icon name="arrow" size={18} /></Link>
              <Link to="/login" className="btn btn-text btn-lg">Sign in to your account</Link>
            </div>
            <div className="hero-trust"><span><Icon name="shield" size={17} /> Role-based access</span><span><Icon name="users" size={17} /> Simple student records</span></div>
          </div>
          <div className="hero-art" aria-label="Illustration of the student management dashboard">
            <div className="hero-glow" />
            <div className="dashboard-preview">
              <div className="preview-top"><div className="preview-brand"><span className="preview-mark">E</span><b>EduTrack</b></div><span className="preview-dot" /></div>
              <div className="preview-body"><div className="preview-side"><i /><i /><i /><i /></div><div className="preview-main"><div className="preview-heading"><div><small>OVERVIEW</small><b>Good morning, Admin</b></div><span className="preview-avatar">AD</span></div><div className="preview-cards"><div><small>Total students</small><b>1,248</b><span className="preview-up">+8.2%</span></div><div><small>Active courses</small><b>24</b><span className="preview-up">+2 this term</span></div></div><div className="preview-table"><div className="preview-table-head"><b>Recent students</b><small>View all</small></div>{["Alex Morgan","Sofia Williams","Daniel Carter"].map((name, i) => <div className="preview-person" key={name}><span className="preview-initial">{name.split(" ").map(x=>x[0]).join("")}</span><span>{name}</span><i>{["Active","Active","Pending"][i]}</i></div>)}</div></div></div>
            </div>
            <div className="floating-note"><span className="floating-check"><Icon name="shield" size={18} /></span><span><b>Secure by design</b><small>Access tailored to each role</small></span></div>
          </div>
        </section>

        <section id="features" className="section features-section">
          <div className="section-heading"><span className="eyebrow">A CONNECTED WORKSPACE</span><h2>Everything in one organised place</h2><p>Tools designed to make everyday academic administration simpler.</p></div>
          <div className="feature-grid">
            {features.map(([icon, title, text], index) => <article className="feature" key={title}><span className="feature-icon"><Icon name={icon} size={23} /></span><span className="feature-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section id="roles" className="section roles-section">
          <div className="section-heading"><span className="eyebrow">BUILT FOR YOUR ROLE</span><h2>The right tools for every user</h2><p>A focused experience with the information and actions each user needs.</p></div>
          <div className="role-grid">
            <article className="role-card role-admin"><span className="role-symbol"><Icon name="shield" size={26} /></span><div><span className="role-kicker">ADMINISTRATOR</span><h3>Manage with confidence</h3><p>Maintain student records, oversee academic information and access administrative tools from one dashboard.</p></div></article>
            <article className="role-card role-student"><span className="role-symbol"><Icon name="graduation" size={26} /></span><div><span className="role-kicker">STUDENT</span><h3>Stay on track</h3><p>Access your learning information, courses and relevant academic updates in a clear personal workspace.</p></div></article>
          </div>
        </section>
        <section className="closing-cta"><div><span className="eyebrow">GET STARTED WITH EDUTRACK</span><h2>Make student management simpler.</h2></div><Link to="/register" className="btn btn-light btn-lg">Get started <Icon name="arrow" size={18} /></Link></section>
      </main>
      <Footer />
    </>
  );
}
