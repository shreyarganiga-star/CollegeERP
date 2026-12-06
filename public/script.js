
// ====================================
// STUDENT REGISTRATION
// ====================================

const studentForm = document.getElementById("studentForm");

if (studentForm) {

    studentForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const message = document.getElementById("message");
        const button = document.getElementById("registerButton");

        const name = document.getElementById("name").value.trim();
        const usn = document.getElementById("usn").value.trim();
        const department = document.getElementById("department").value;
        const semester = document.getElementById("semester").value;
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        message.innerHTML = "";

        if (!name || !usn || !department ||
            !semester || !email || !password) {

            message.textContent = "Please fill all fields.";
            message.className = "alert alert-danger";
            return;
        }

        if (!/^[A-Za-z ]+$/.test(name)) {
            message.textContent = "Please enter a valid name.";
            message.className = "alert alert-danger";
            return;
        }

        if (password.length < 6) {
            message.textContent = "Password must have at least 6 characters.";
            message.className = "alert alert-danger";
            return;
        }

        const studentData = {
            name,
            usn,
            department,
            semester: Number(semester),
            email,
            password
        };

        try {

            button.disabled = true;
            button.textContent = "Registering...";

            const response = await fetch("/api/students", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(studentData)
            });

            const result = await response.json();

            message.textContent = result.message;

            message.className = response.ok
                ? "alert alert-success"
                : "alert alert-danger";

            if (response.ok) {
                studentForm.reset();
            }

        } catch (error) {

            message.textContent =
                "Unable to connect to server. Please try again.";

            message.className = "alert alert-danger";

            console.error(error);

        } finally {

            button.disabled = false;
            button.textContent = "Register Student";

        }

    });
}


// ====================================
// STUDENT LOGIN
// ====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const message = document.getElementById("loginMessage");

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        try {

            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "same-origin",
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const result = await response.json();

            if (response.ok) {

                message.textContent = "Login successful!";
                message.className = "alert alert-success";

                window.location.href = "dashboard.html";

            } else {

                message.textContent = result.message;
                message.className = "alert alert-danger";

            }

        } catch (error) {

            message.textContent = "Unable to connect to server.";
            message.className = "alert alert-danger";

            console.error(error);

        }

    });

}


// ====================================
// STUDENT DASHBOARD
// ====================================

async function loadDashboard() {

    const profile = document.getElementById("studentProfile");

    if (!profile) return;

    try {

        const response = await fetch("/api/auth/me", {
            credentials: "same-origin"
        });

        if (!response.ok) {
            window.location.href = "login.html";
            return;
        }

        const student = await response.json();

        document.getElementById("studentName").textContent = student.name;
        document.getElementById("studentUSN").textContent = student.usn;
        document.getElementById("studentDepartment").textContent = student.department;
        document.getElementById("studentSemester").textContent = student.semester;
        document.getElementById("studentEmail").textContent = student.email;

    } catch (error) {

        console.error(error);
        profile.textContent = "Unable to load student details.";

    }

}

loadDashboard();


// ====================================
// STUDENT LOGOUT
// ====================================

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", async function() {

        try {

            const response = await fetch("/api/auth/logout", {
                method: "POST",
                credentials: "same-origin"
            });

            if (response.ok) {
                window.location.href = "login.html";
            }

        } catch (error) {

            console.error(error);
            alert("Unable to logout. Please try again.");

        }

    });

}
