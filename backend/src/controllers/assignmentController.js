import pool from "../config/db.js";
import { isValidId } from "../utils/isValidId.js";
import { removeFile } from "../utils/removeFile.js";

const fail = async (req, res, status, message) => {
    await removeFile(req.file?.filename);
    return res.status(status).json({ success: false, message });
};
const urlOf = (req) => (req.file ? `/uploads/${req.file.filename}` : null);
const one = async (sql, values) => (await pool.query(sql, values)).rows[0];

export const listAssignments = async (req, res) => {
    const { rows } = await pool.query(
        `SELECT a.id, a.course_id, a.title, a.description, a.file_url,
                to_char(a.due_date, 'YYYY-MM-DD') AS due_date, c.course_code
         FROM assignments a JOIN courses c ON c.id = a.course_id
         ORDER BY a.due_date, a.id`
    );
    res.json({ success: true, assignments: rows });
};

// Handles both create (POST) and update (PUT)
export const saveAssignment = async (req, res) => {
    const { id } = req.params;
    const { course_id, title = "", description = "", due_date } = req.body || {};
    if (id && !isValidId(id)) return fail(req, res, 400, "Invalid assignment ID");
    if (!isValidId(course_id) || title.trim().length < 2 || Number.isNaN(Date.parse(due_date))) {
        return fail(req, res, 400, "Course, title and due date are required");
    }
    if (!(await one("SELECT id FROM courses WHERE id = $1", [course_id]))) {
        return fail(req, res, 404, "Course not found");
    }
    const old = id ? await one("SELECT file_url FROM assignments WHERE id = $1", [id]) : null;
    if (id && !old) return fail(req, res, 404, "Assignment not found");

    const values = [course_id, title.trim(), description.trim(), due_date, urlOf(req)];
    const assignment = id
        ? await one(`UPDATE assignments SET course_id=$1, title=$2, description=$3, due_date=$4,
                     file_url=COALESCE($5, file_url) WHERE id=$6 RETURNING *`, [...values, id])
        : await one(`INSERT INTO assignments (course_id, title, description, due_date, file_url)
                     VALUES ($1,$2,$3,$4,$5) RETURNING *`, values);
    if (req.file) await removeFile(old?.file_url);
    res.status(id ? 200 : 201).json({ success: true, assignment });
};

export const deleteAssignment = async (req, res) => {
    const { id } = req.params;
    if (!isValidId(id)) return fail(req, res, 400, "Invalid assignment ID");
    const { rows } = await pool.query("SELECT file_url FROM submissions WHERE assignment_id = $1", [id]);
    const row = await one("DELETE FROM assignments WHERE id = $1 RETURNING file_url", [id]);
    if (!row) return fail(req, res, 404, "Assignment not found");
    await Promise.all([row, ...rows].map((r) => removeFile(r.file_url)));
    res.json({ success: true, message: "Assignment deleted" });
};

export const listSubmissions = async (req, res) => {
    const own = req.user.role === "student";
    const { rows } = await pool.query(
        `SELECT s.*, st.name AS student_name FROM submissions s
         JOIN students st ON st.id = s.student_id
         ${own ? "WHERE s.student_id = $1" : ""} ORDER BY s.submitted_at DESC`,
        own ? [req.user.id] : []
    );
    res.json({ success: true, submissions: rows });
};

export const createSubmission = async (req, res) => {
    const { id } = req.params;
    if (!isValidId(id)) return fail(req, res, 400, "Invalid assignment ID");
    if (!req.file) return fail(req, res, 400, "Please choose a file to submit");
    if (!(await one("SELECT id FROM assignments WHERE id = $1", [id]))) {
        return fail(req, res, 404, "Assignment not found");
    }
    if (await one("SELECT id FROM submissions WHERE assignment_id=$1 AND student_id=$2", [id, req.user.id])) {
        return fail(req, res, 409, "You have already submitted this assignment");
    }
    const submission = await one(
        `INSERT INTO submissions (assignment_id, student_id, submission_text, file_url)
         VALUES ($1,$2,$3,$4) RETURNING *`,
        [id, req.user.id, req.body.submission_text || "", urlOf(req)]
    );
    res.status(201).json({ success: true, submission });
};

const findSubmission = (id) => (isValidId(id) ? one("SELECT * FROM submissions WHERE id = $1", [id]) : null);

export const updateSubmission = async (req, res) => {
    const old = await findSubmission(req.params.id);
    if (!old || old.student_id !== req.user.id) return fail(req, res, 404, "Submission not found");
    const submission = await one(
        `UPDATE submissions SET submission_text=$1, file_url=COALESCE($2, file_url),
         submitted_at=CURRENT_TIMESTAMP WHERE id=$3 RETURNING *`,
        [req.body?.submission_text ?? old.submission_text, urlOf(req), old.id]
    );
    if (req.file) await removeFile(old.file_url);
    res.json({ success: true, submission });
};

export const deleteSubmission = async (req, res) => {
    const old = await findSubmission(req.params.id);
    if (!old || (req.user.role === "student" && old.student_id !== req.user.id)) {
        return fail(req, res, 404, "Submission not found");
    }
    await pool.query("DELETE FROM submissions WHERE id = $1", [old.id]);
    await removeFile(old.file_url);
    res.json({ success: true, message: "Submission deleted" });
};
