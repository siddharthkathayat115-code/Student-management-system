
import pool from "../config/db.js";


export const createUser = async (name, email, password, role) => {
    const query = `
        INSERT INTO ${role === "admin" ? "admins" : "students"}
        (name, email, password)
        VALUES ($1, $2, $3)
        RETURNING id, name, email
    `;

    const result = await pool.query(query, [name, email, password]);
    return result.rows[0];
};


export const findUserByEmail = async (email, role) => {
    const table = role === "admin" ? "admins" : "students";

    const result = await pool.query(
        `SELECT * FROM ${table} WHERE email = $1`,
        [email]
    );

    return result.rows[0];
};


export const getAllStudents = async () => {
    const result = await pool.query(
        `SELECT id, name, email FROM students ORDER BY id ASC`
    );

    return result.rows;
};


// Get a single student by ID
export const getStudentById = async (id) => {
    const result = await pool.query(
        `SELECT id, name, email FROM students WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};


 // Update student details
export const updateStudent = async (id, name, email) => {
    const result = await pool.query(
        `UPDATE students
         SET name = $1, email = $2
         WHERE id = $3
         RETURNING id, name, email`,
        [name, email, id]
    );

    return result.rows[0];
};

 // Delete student by ID
export const deleteStudent = async (id) => {
    const result = await pool.query(
        `DELETE FROM students
         WHERE id = $1
         RETURNING id, name, email`,
        [id]
    );

    return result.rows[0];
};
