import pool from "../config/db.js";

// Admins and students live in separate tables
const tableFor = (role) => (role === "admin" ? "admins" : "students");

export const createUser = async (name, email, password, role) => {
    const result = await pool.query(
        `INSERT INTO ${tableFor(role)} (name, email, password)
         VALUES ($1, $2, $3)
         RETURNING id, name, email, created_at`,
        [name, email, password]
    );
    return result.rows[0];
};

// Email is compared without caring about upper/lower case
export const findUserByEmail = async (email, role) => {
    const result = await pool.query(
        `SELECT * FROM ${tableFor(role)} WHERE LOWER(email) = LOWER($1)`,
        [email]
    );
    return result.rows[0];
};

export const findUserById = async (id, role) => {
    const result = await pool.query(
        `SELECT id, name, email, created_at FROM ${tableFor(role)} WHERE id = $1`,
        [id]
    );
    return result.rows[0];
};
