// Static page (no API yet). Student only.
const assignments = [
  { title: "Web Development Assignment", course: "ST5007CEM", due: "05 Oct 2026", status: "Pending" },
  { title: "Database Systems Quiz", course: "ST4003CEM", due: "08 Oct 2026", status: "Pending" },
  { title: "Project Report", course: "ST6001CEM", due: "12 Oct 2026", status: "Submitted" },
];

export default function Assignments() {
  return (
    <>
      <h1 className="welcome">Assignments</h1>
      <p className="muted">Your upcoming and submitted assignments.</p>

      <div className="panel">
        <table>
          <thead><tr><th>Title</th><th>Course</th><th>Due date</th><th>Status</th></tr></thead>
          <tbody>
            {assignments.map((a) => (
              <tr key={a.title}>
                <td>{a.title}</td>
                <td>{a.course}</td>
                <td>{a.due}</td>
                <td><span className={a.status === "Submitted" ? "badge badge-green" : "badge badge-orange"}>{a.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">Sample data. Assignment submission will be connected in a later sprint.</p>
    </>
  );
}
