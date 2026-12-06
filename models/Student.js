
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    usn: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        uppercase: true
    },

    department: {
        type: String,
        required: true
    },

    semester: {
        type: Number,
        required: true,
        min: 1,
        max: 8
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        select: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Student", studentSchema);
