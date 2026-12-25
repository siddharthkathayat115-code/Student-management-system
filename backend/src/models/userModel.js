import pool from "../config/db.js";

// Select the correct table based on user role
const tableFor = (role) => {
    if (role === "admin") return "admins";
    if (role === "student") return "students";

    throw new Error("Invalid user role");
};

// Create a user
export const createUser = async (name, email, password, role) => {
    const table = tableFor(role);

    const result = await pool.query(
        `INSERT INTO ${table} (name, email, password)
         VALUES ($1, $2, $3)
         RETURNING id, name, email, created_at`,
        [name, email, password]
    );

    return {
        ...result.rows[0],
        role
    };
};

// Find a user by email
export const findUserByEmail = async (email, role) => {
    const table = tableFor(role);

    const result = await pool.query(
        `SELECT id, name, email, password, created_at
         FROM ${table}
         WHERE email = $1`,
        [email]
    );

    if (!result.rows[0]) return null;

    return {
        ...result.rows[0],
        role
    };
};

// Find a user by ID
export const findUserById = async (id, role) => {
    const table = tableFor(role);

    const result = await pool.query(
        `SELECT id, name, email, created_at
         FROM ${table}
         WHERE id = $1`,
        [id]
    );

    if (!result.rows[0]) return null;

    return {
        ...result.rows[0],
        role
    };
};