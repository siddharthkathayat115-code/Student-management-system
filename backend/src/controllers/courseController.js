
import {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse
} from "../models/courseModel.js";

import { isValidId } from "../utils/isValidId.js";

// Get all courses
export const getCourses = async (req, res) => {
    try {
        const courses = await getAllCourses();

        return res.status(200).json({
            success: true,
            message: "Courses retrieved successfully",
            total: courses.length,
            courses
        });
    } catch (error) {
        console.error("Get courses error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while retrieving courses"
        });
    }
};

// Get one course
export const getCourse = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid course ID"
            });
        }

        const course = await getCourseById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course retrieved successfully",
            course
        });
    } catch (error) {
        console.error("Get course error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while retrieving course"
        });
    }
};

// Create course
export const addCourse = async (req, res) => {
    try {
        const { course_name, course_code, description } = req.body;

        const course = await createCourse(
            course_name,
            course_code,
            description
        );

        return res.status(201).json({
            success: true,
            message: "Course created successfully",
            course
        });
    } catch (error) {
        console.error("Create course error:", error.message);

        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "This course code already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Server error while creating course"
        });
    }
};

// Update course
export const editCourse = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid course ID"
            });
        }

        const { course_name, course_code, description } = req.body;

        const course = await updateCourse(
            req.params.id,
            course_name,
            course_code,
            description
        );

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course updated successfully",
            course
        });
    } catch (error) {
        console.error("Update course error:", error.message);

        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "This course code already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Server error while updating course"
        });
    }
};

// Delete course
export const removeCourse = async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid course ID"
            });
        }

        const course = await deleteCourse(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course deleted successfully",
            course
        });
    } catch (error) {
        console.error("Delete course error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while deleting course"
        });
    }
};
