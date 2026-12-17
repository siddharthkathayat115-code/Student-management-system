import { useAuth } from "../context/AuthContext";
import Icon from "../components/Icon";

// Static page (no API yet). Admin sees statistics, student sees grades.
const enrollment = [
  { name: "BSc IT", value: 45 },
  { name: "BCA", value: 38 },
  { name: "BSc CS", value: 50 },
  { name: "BA English", value: 28 },
  { name: "BCom", value: 40 },
];

const grades = [
  { course: "Web Development", marks: 82, grade: "A" },
  { course: "Database Systems", marks: 74, grade: "B+" },
  { course: "Software Engineering", marks: 68, grade: "B" },
];

export default function Reports() {
  const { user } = useAuth();

  if (user.role !== "admin") {
    return (
      <>
        <h1 className="welcome">My Reports</h1>
        <p className="muted">Your marks and grades.</p>
        <div className="panel">
          <table>
            <thead><tr><th>Course</th><th>Marks</th><th>Grade</th></tr></thead>
            <tbody>
              {grades.map((g) => (
                <tr key={g.course}><td>{g.course}</td><td>{g.marks}</td><td><span className="badge badge-green">{g.grade}</span></td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">Sample data. Real grades will be connected in a later sprint.</p>
      </>
    );
  }

  return (
    <>
      <h1 className="welcome">Reports</h1>
      <p className="muted">Insights and statistics about students and courses.</p>

      <div className="stats">
        <div className="stat"><span className="stat-icon blue"><Icon name="users" /></span><div><small>Total Students</small><strong>120</strong></div></div>
        <div className="stat"><span className="stat-icon green"><Icon name="graduation" /></span><div><small>Active Students</small><strong>110</strong></div></div>
        <div className="stat"><span className="stat-icon amber"><Icon name="chart" /></span><div><small>Inactive Students</small><strong>10</strong></div></div>
      </div>

      <div className="panel">
        <h3>Student enrollment by course</h3>
        {enrollment.map((e) => (
          <div className="bar-row" key={e.name}>
            <span className="bar-label">{e.name}</span>
            <div className="bar-track"><div className="bar-fill" style={{ width: `${e.value * 2}%` }} /></div>
            <span className="bar-value">{e.value}</span>
          </div>
        ))}
      </div>
      <p className="note">Sample data. Real reports will be connected in a later sprint.</p>
    </>
  );
}
