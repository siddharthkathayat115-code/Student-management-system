import pool from "../config/db.js";

const COLUMNS = "id, name, email, phone, created_at";

export const getAllStudents = async () => {
    const result = await pool.query(`SELECT ${COLUMNS} FROM students ORDER BY id ASC`);
    return result.rows;
};

export const getStudentById = async (id) => {
    const result = await pool.query(`SELECT ${COLUMNS} FROM students WHERE id = $1`, [id]);
    return result.rows[0];
};

export const createStudent = async (name, email, password, phone) => {
    const result = await pool.query(
        `INSERT INTO students (name, email, password, phone)
         VALUES ($1, $2, $3, $4)
         RETURNING ${COLUMNS}`,
        [name, email, password, phone || null]
    );
    return result.rows[0];
};

export const updateStudent = async (id, name, email, phone) => {
    const result = await pool.query(
        `UPDATE students SET name = $1, email = $2, phone = $3
         WHERE id = $4
         RETURNING ${COLUMNS}`,
        [name, email, phone || null, id]
    );
    return result.rows[0];
};

export const deleteStudent = async (id) => {
    const result = await pool.query(
        `DELETE FROM students WHERE id = $1 RETURNING id, name, email`,
        [id]
    );
    return result.rows[0];
};
