
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const path = require("path");

const studentRoutes = require("./routes/students");
const authRoutes = require("./routes/auth");

const app = express();
const PORT = 3000;

// 1. Parse incoming request data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Session configuration
app.use(
    session({
        secret: "college-erp-secret-key",
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 1000 * 60 * 60,
            httpOnly: true,
            sameSite: "lax",
            secure: false
        }
    })
);

// 3. Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// 4. Register API routes
app.use("/api/students", studentRoutes);
app.use("/api/auth", authRoutes);

// 5. Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// 6. Backend test
app.get("/api/test", (req, res) => {
    res.json({
        message: "College ERP Backend is working!"
    });
});

// 7. Connect MongoDB and start server
mongoose.connect("mongodb://127.0.0.1:27017/CollegeERP")
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });
