import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const sections = [
  ["1. Acceptance of terms", "By creating an account or using the Student Management System, you agree to follow these terms. If you do not agree, please do not use the system."],
  ["2. User accounts", "You must provide accurate information when registering. You are responsible for keeping your password confidential and for all activity under your account."],
  ["3. Roles and access", "The system has two roles: Admin and Student. Admins manage student records, courses, attendance and reports. Students can view only their own information. You must not try to access data outside your role."],
  ["4. Acceptable use", "Do not misuse the system, attempt to break its security, upload harmful content, or enter false information about yourself or others."],
  ["5. Privacy and data", "Personal and academic information is stored only to run the system. It is shown only to authorised users and is not shared with third parties without consent."],
  ["6. Academic records", "Records such as grades, attendance and assignments are maintained by the institution. Contact an Admin if you believe a record is wrong."],
  ["7. Account suspension", "Accounts that break these terms may be suspended or removed by an Admin."],
  ["8. Changes to terms", "These terms may be updated from time to time. Continued use of the system means you accept the updated terms."],
];

export default function Terms() {
  return (
    <>
      <Navbar />
      <main className="terms">
        <h1>Terms and Conditions</h1>
        <p className="muted">Last updated: December 2026</p>
        {sections.map(([title, text]) => (
          <section key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </section>
        ))}
        <Link to="/register" className="btn btn-primary">Back to Register</Link>
      </main>
      <Footer />
    </>
  );
}
