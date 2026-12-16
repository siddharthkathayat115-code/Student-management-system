import pool from "../config/db.js";

const COLUMNS = "id, course_name, course_code, description, created_at";

export const getAllCourses = async () => {
    const result = await pool.query(`SELECT ${COLUMNS} FROM courses ORDER BY id ASC`);
    return result.rows;
};

export const getCourseById = async (id) => {
    const result = await pool.query(`SELECT ${COLUMNS} FROM courses WHERE id = $1`, [id]);
    return result.rows[0];
};

export const createCourse = async (courseName, courseCode, description) => {
    const result = await pool.query(
        `INSERT INTO courses (course_name, course_code, description)
         VALUES ($1, $2, $3)
         RETURNING ${COLUMNS}`,
        [courseName, courseCode, description || null]
    );
    return result.rows[0];
};

export const updateCourse = async (id, courseName, courseCode, description) => {
    const result = await pool.query(
        `UPDATE courses SET course_name = $1, course_code = $2, description = $3
         WHERE id = $4
         RETURNING ${COLUMNS}`,
        [courseName, courseCode, description || null, id]
    );
    return result.rows[0];
};

export const deleteCourse = async (id) => {
    const result = await pool.query(
        `DELETE FROM courses WHERE id = $1 RETURNING id, course_name, course_code`,
        [id]
    );
    return result.rows[0];
};
