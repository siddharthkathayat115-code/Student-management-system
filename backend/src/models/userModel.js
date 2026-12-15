
import pool from "../config/db.js";

// Select database table based on user role
const tableFor = (role) => (role === "admin" ? "admins" : "students");

// Create a new user
export const createUser = async (name, email, password, role) => {
    const result = await pool.query(
        `INSERT INTO ${tableFor(role)} (name, email, password)
         VALUES ($1, $2, $3)
         RETURNING id, name, email, created_at`,
        [name, email, password]
    );

    return result.rows[0];
};

// Find user by email
export const findUserByEmail = async (email, role) => {
    const result = await pool.query(
        `SELECT * FROM ${tableFor(role)} WHERE email = $1`,
        [email]
    );

    return result.rows[0];
};

// Find user by ID
export const findUserById = async (id, role) => {
    const result = await pool.query(
        `SELECT id, name, email, created_at
         FROM ${tableFor(role)}
         WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};

// Get all students
export const getAllStudents = async () => {
    const result = await pool.query(
        `SELECT id, name, email, created_at
         FROM students
         ORDER BY id ASC`
    );

    return result.rows;
};

// Get student by ID
export const getStudentById = async (id) => {
    const result = await pool.query(
        `SELECT id, name, email, created_at
         FROM students
         WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};

// Update student
export const updateStudent = async (id, name, email) => {
    const result = await pool.query(
        `UPDATE students
         SET name = $1, email = $2
         WHERE id = $3
         RETURNING id, name, email, created_at`,
        [name, email, id]
    );

    return result.rows[0];
};

// Delete student
export const deleteStudent = async (id) => {
    const result = await pool.query(
        `DELETE FROM students
         WHERE id = $1
         RETURNING id, name, email`,
        [id]
    );

    return result.rows[0];
};
