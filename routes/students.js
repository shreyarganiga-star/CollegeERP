
const express = require("express");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const router = express.Router();
const Student = require("../models/Student");

// GET: Display all students
router.get("/", async (req, res) => {
    try {
        const students = await Student.find().select("-password");
        res.json(students);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// POST: Register a student
router.post("/", async (req, res) => {
    try {
        const {
            name,
            usn,
            department,
            semester,
            email,
            password
        } = req.body;

        if (!name || !usn || !department ||
            !semester || !email || !password) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        if (!/^[A-Za-z ]+$/.test(name.trim())) {
            return res.status(400).json({
                message: "Enter a valid student name"
            });
        }

        if (Number(semester) < 1 || Number(semester) > 8 ||
            !Number.isInteger(Number(semester))) {
            return res.status(400).json({
                message: "Invalid semester"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must contain at least 6 characters"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = new Student({
            name,
            usn,
            department,
            semester: Number(semester),
            email,
            password: hashedPassword
        });

        const savedStudent = await student.save();

        res.status(201).json({
            message: "Student registered successfully!",
            student: {
                id: savedStudent._id,
                name: savedStudent.name,
                usn: savedStudent.usn,
                email: savedStudent.email
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "USN or email already exists"
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
});

// PUT: Update student details
router.put("/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const allowedFields = [
            "name",
            "usn",
            "department",
            "semester",
            "email"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided"
            });
        }

        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student updated successfully",
            student: updatedStudent
        });

    } catch (error) {
        res.status(error.code === 11000 ? 409 : 400).json({
            message: error.code === 11000
                ? "USN or email already exists"
                : error.message
        });
    }
});

// DELETE: Delete student
router.delete("/:id", async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid student ID"
            });
        }

        const deletedStudent = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
