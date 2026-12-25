import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { fileUrl } from "../utils/files";
import { getErrorMessage } from "../utils/format";

export default function Assignments() {
  const isAdmin = useAuth().user.role === "admin";
  const [items, setItems] = useState([]);
  const [subs, setSubs] = useState([]);
  const [courses, setCourses] = useState([]);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  const load = async () => {
    const [a, s, c] = await Promise.all([api.get("/assignments"), api.get("/submissions"), api.get("/courses")]);
    setItems(a.data.assignments);
    setSubs(s.data.submissions);
    setCourses(c.data.courses);
  };
  const run = async (action, done) => {
    try {
      await action();
      await load();
      setMessage(done);
      return true;
    } catch (err) {
      setMessage(getErrorMessage(err, "Something went wrong"));
      return false;
    }
  };
  useEffect(() => { run(async () => {}, ""); }, []);

  const save = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const ok = await run(() => editing ? api.put(`/assignments/${editing.id}`, data) : api.post("/assignments", data), "Assignment saved");
    if (ok) { setEditing(null); form.reset(); }
  };
  const submit = (e, assignment, mine) => {
    e.preventDefault();
    const data = new FormData(e.target);
    run(() => mine ? api.put(`/submissions/${mine.id}`, data) : api.post(`/assignments/${assignment.id}/submission`, data), "Submission saved");
  };
  const remove = (url, text) => window.confirm(text) && run(() => api.delete(url), "Deleted");
  const link = (path, text) => path && <a href={fileUrl(path)} target="_blank" rel="noreferrer">{text}</a>;

  return (
    <>
      <h1 className="welcome">Assignments</h1>
      <p role="status">{message}</p>
      {isAdmin && (
        <form className="panel assignment-form" onSubmit={save} key={editing?.id || "new"}>
          <select name="course_id" defaultValue={editing?.course_id || ""} required aria-label="Course">
            <option value="" disabled>Choose a course</option>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.course_code} {c.course_name}</option>)}
          </select>
          <input name="title" placeholder="Title" defaultValue={editing?.title} required aria-label="Title" />
          <input name="due_date" type="date" defaultValue={editing?.due_date} required aria-label="Due date" />
          <input name="description" placeholder="Instructions" defaultValue={editing?.description} aria-label="Instructions" />
          <input name="file" type="file" accept=".pdf,.docx,.zip,.png,.jpg,.jpeg" aria-label="Attachment" />
          <button className="btn btn-primary">{editing ? "Save changes" : "Add assignment"}</button>
          {editing && <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>Cancel</button>}
        </form>
      )}
      {items.length === 0 && <p className="panel">No assignments yet.</p>}
      {items.map((a) => {
        const list = subs.filter((s) => s.assignment_id === a.id);
        const mine = !isAdmin && list[0];
        return (
          <article className="panel assignment" key={a.id}>
            <h3>{a.title}</h3>
            <p className="muted">{a.course_code}, due {a.due_date}</p>
            <p>{a.description}</p>
            {link(a.file_url, "Download attachment")}
            {isAdmin ? (
              <>
                <div className="row">
                  <button className="btn btn-outline btn-sm" onClick={() => setEditing(a)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => remove(`/assignments/${a.id}`, "Delete this assignment and its submissions?")}>Delete</button>
                </div>
                {list.map((s) => (
                  <div className="row" key={s.id}>
                    <span>{s.student_name}: {s.submission_text}</span>
                    {link(s.file_url, "Open file")}
                    <button className="btn btn-danger btn-sm" onClick={() => remove(`/submissions/${s.id}`, "Delete this submission?")}>Delete</button>
                  </div>
                ))}
              </>
            ) : (
              <form className="row" onSubmit={(e) => submit(e, a, mine)}>
                <input name="submission_text" placeholder="Note" defaultValue={mine?.submission_text} aria-label="Note" />
                <input name="file" type="file" required={!mine} accept=".pdf,.docx,.zip,.png,.jpg,.jpeg" aria-label="Your file" />
                <button className="btn btn-primary btn-sm">{mine ? "Update submission" : "Submit work"}</button>
                {mine && link(mine.file_url, "My file")}
                {mine && <button type="button" className="btn btn-danger btn-sm" onClick={() => remove(`/submissions/${mine.id}`, "Delete your submission?")}>Delete</button>}
              </form>
            )}
          </article>
        );
      })}
    </>
  );
}
