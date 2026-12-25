import pool from "../config/db.js";

// Get all courses
export const getAllCourses = async () => {
    const result = await pool.query(
        `SELECT * FROM courses ORDER BY id ASC`
    );

    return result.rows;
};

// Get one course
export const getCourseById = async (id) => {
    const result = await pool.query(
        `SELECT * FROM courses WHERE id = $1`,
        [id]
    );

    return result.rows[0];
};

// Create course
export const createCourse = async (courseName, courseCode, description) => {
    const result = await pool.query(
        `INSERT INTO courses (course_name, course_code, description)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [courseName, courseCode, description || null]
    );

    return result.rows[0];
};

// Update course
export const updateCourse = async (id, courseName, courseCode, description) => {
    const result = await pool.query(
        `UPDATE courses
         SET course_name = $1, course_code = $2, description = $3
         WHERE id = $4
         RETURNING *`,
        [courseName, courseCode, description || null, id]
    );

    return result.rows[0];
};

// Delete course
export const deleteCourse = async (id) => {
    const result = await pool.query(
        `DELETE FROM courses
         WHERE id = $1
         RETURNING *`,
        [id]
    );

    return result.rows[0];
};