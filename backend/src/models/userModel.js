
import pool from "../config/db.js";

const tableFor = (role) => {
    if (role === "admin") return "admins";
    if (role === "student") return "students";

    throw new Error("Invalid user role");
};

export const createUser = async (
    name,
    email,
    password,
    role,
    profilePicture = null
) => {
    const table = tableFor(role);

    const result = await pool.query(
        `INSERT INTO ${table}
            (name, email, password, profile_picture)
         VALUES ($1, $2, $3, $4)
         RETURNING id, name, email, profile_picture, created_at`,
        [name, email, password, profilePicture]
    );

    return {
        ...result.rows[0],
        role
    };
};

export const findUserByEmail = async (email, role) => {
    const table = tableFor(role);

    const result = await pool.query(
        `SELECT id, name, email, password,
                profile_picture, created_at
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

export const findUserById = async (id, role) => {
    const table = tableFor(role);

    const result = await pool.query(
        `SELECT id, name, email, profile_picture, created_at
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

export const updateUserProfilePicture = async (
    id,
    role,
    profilePicture
) => {
    const table = tableFor(role);

    const result = await pool.query(
        `UPDATE ${table}
         SET profile_picture = $1
         WHERE id = $2
         RETURNING id, name, email, profile_picture, created_at`,
        [profilePicture, id]
    );

    if (!result.rows[0]) return null;

    return {
        ...result.rows[0],
        role
    };
};
