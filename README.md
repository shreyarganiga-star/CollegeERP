# College ERP – College Management System

A web-based College ERP application developed as part of the Web Technology Lab project.

The application provides student registration, login authentication, student profile management and CRUD operations using REST APIs and MongoDB.

---

# 1. Project Overview

The College ERP system is designed to manage student information through a web-based application.

### Main Features

- Student registration
- Student login and authentication
- Student dashboard
- Display student details
- Add, view, update and delete student records
- Session and cookie management
- Responsive web interface
- Asynchronous data retrieval using Fetch API

# 2. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling |
| Bootstrap 5 | Responsive design |
| JavaScript | Client-side functionality |
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database management |
| Mongoose | MongoDB connection and modelling |
| bcryptjs | Password hashing |
| Express-session | Session management |
| Fetch API | Asynchronous communication |
| Postman | API testing |
| VS Code | Code editor |

# 3. Project Folder Structure

```text
CollegeERP/
│
├── models/
│   └── Student.js
│
├── routes/
│   ├── students.js
│   └── auth.js
│
├── public/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── dashboard.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
├── students.json
├── export-db.js
├── import-db.js
├── start.bat
└── README.md
```

# 4. Software Requirements

Install the following software before running the project.

## 4.1 Visual Studio Code

VS Code is used to open and run the project.

Download: https://code.visualstudio.com/

Installation:

1. Open the official website.
2. Click Download for Windows.
3. Open the downloaded installer.
4. Accept the agreement.
5. Click Next.
6. Click Install.
7. Open Visual Studio Code.

## 4.2 Node.js Installation

Node.js is required to run the College ERP backend server.

Download: https://nodejs.org/

Installation:

1. Open the official Node.js website.
2. Download the latest LTS version.
3. Select Windows Installer (.msi).
4. Open the downloaded installer.
5. Accept the licence agreement.
6. Keep the default installation settings.
7. Make sure Add to PATH is enabled.
8. Click Install.
9. Complete the installation.

### Verify Node.js Installation

1. Open VS Code.
2. Click Terminal → New Terminal.
3. Type:

```bash
node -v
```

4. Press Enter.
5. Then type:

```bash
npm -v
```

6. Press Enter.

Both commands should display version numbers.

**Important:** Installing a Node.js extension in VS Code does not install the actual Node.js runtime. Node.js must be installed separately on Windows.

## 4.3 VS Code Extensions

Open VS Code and press:

`Ctrl + Shift + X`

Search for and install the following extensions.

### MongoDB for VS Code

This extension is used to connect to MongoDB and view databases directly inside VS Code.

Extension link:

https://marketplace.visualstudio.com/items?itemName=mongodb.mongodb-vscode

Installation:

1. Open VS Code.
2. Press Ctrl + Shift + X.
3. Search for MongoDB for VS Code.
4. Click Install.

### Prettier – Code Formatter (Optional)

Used to format code neatly.

https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode

### ESLint (Optional)

Used to identify JavaScript coding problems.

https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint

These extensions are optional except MongoDB for VS Code if you want to follow the same database viewing method used during project development.

## 4.4 MongoDB Community Server Installation

MongoDB is used to store student registration and login information.

Download:

https://www.mongodb.com/try/download/community

Installation:

1. Open the official MongoDB website.
2. Select the latest stable version.
3. Select Windows as the platform.
4. Select MSI as the package.
5. Download the installer.
6. Open the downloaded MSI file.
7. Select Complete installation.
8. Keep Install MongoD as a Service checked.
9. Keep the default service settings.
10. Complete the installation.

### Check MongoDB Service

1. Press the Windows key.
2. Search for Services.
3. Open the Services application.
4. Find MongoDB Server.
5. Check that its status is Running.

## 4.5 Connect MongoDB Using VS Code Extension

After installing MongoDB Community Server and the VS Code extension:

1. Open VS Code.
2. Click the MongoDB icon in the left sidebar.
3. Click Add Connection.
4. Enter the connection string:

```text
mongodb://127.0.0.1:27017
```

5. Click Connect.

After connecting, you can view the available databases and collections inside VS Code.

The CollegeERP database will be available after importing the supplied student records.

**Note:** MongoDB Community Server must be running before connecting through the extension.

## 4.6 Postman Installation

Postman is used to test REST API operations.

Download:

https://www.postman.com/downloads/

Installation:

1. Open the official Postman website.
2. Download Postman for Windows.
3. Open the downloaded installer.
4. Complete installation.
5. Open Postman.
6. Sign in or create a free account if prompted.

Postman is used to test:

- GET – Retrieve student records.
- POST – Add student records.
- PUT – Update student records.
- DELETE – Delete student records.

# 5. Download the College ERP Project

The complete project is available through GitHub.

### Steps

1. Accept the GitHub repository invitation.
2. Open the CollegeERP repository.
3. Click the green Code button.
4. Select Download ZIP.
5. Wait for the ZIP file to download.
6. Right-click the downloaded ZIP file.
7. Select Extract All.
8. Open the extracted CollegeERP folder.

Alternatively, clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

# 6. Open the Project in VS Code

1. Open Visual Studio Code.
2. Click File → Open Folder.
3. Select the extracted CollegeERP folder.
4. Click Select Folder.
5. Open Terminal → New Terminal.

Make sure the terminal is inside the CollegeERP project directory.

# 7. Install Project Dependencies

Execute:

```bash
npm install
```

This installs the required packages listed in package.json.

The main dependencies include:

- Express
- Mongoose
- Express-session
- bcryptjs

# 8. Database Configuration and Restoration

### Database Information

Database Name:

```text
CollegeERP
```

Collection Name:

```text
students
```

The students collection stores:

- Student name
- USN
- Department
- Semester
- Email
- Hashed password

The project includes a database backup file named:

`students.json`

### Restore Existing Student Records

1. Make sure MongoDB Community Server is running.
2. Open the CollegeERP folder in VS Code.
3. Open Terminal → New Terminal.
4. Execute:

```bash
node import-db.js
```

Expected output:

```text
Student records imported successfully!
```

This restores the supplied student records into the MongoDB database.

**Important:** The import script replaces existing records in the students collection. Run it only when you intend to restore the supplied backup, preferably on a fresh database.

# 9. Run the College ERP Application

After installing dependencies and restoring the database, start the backend server.

Execute:

```bash
node server.js
```

Expected output:

```text
MongoDB connected successfully!
Server running at http://localhost:3000
```

Keep the terminal open while using the application.

# 10. Access the Application

Open Google Chrome and visit:

| Page | URL |
|---|---|
| Home Page | http://localhost:3000/ |
| Registration | http://localhost:3000/register.html |
| Login | http://localhost:3000/login.html |
| Dashboard | http://localhost:3000/dashboard.html |
| Student Records API | http://localhost:3000/api/students |

# 11. REST API Documentation

Base URL:

```text
http://localhost:3000
```

### Student CRUD APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Retrieve all students |
| POST | /api/students | Add a new student |
| PUT | /api/students/:id | Update student details |
| DELETE | /api/students/:id | Delete student records |

### Authentication APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/login | Student login |
| GET | /api/auth/me | Check login session |
| POST | /api/auth/logout | Logout student |

### Example: POST – Add Student

URL:

```text
http://localhost:3000/api/students
```

Request Body:

```json
{
  "name": "Ananya Sharma",
  "usn": "MCA1001",
  "department": "MCA",
  "semester": 2,
  "email": "ananya1001@gmail.com",
  "password": "Ananya@123"
}
```

In Postman:

1. Select POST.
2. Enter the URL.
3. Select Body.
4. Select raw.
5. Choose JSON.
6. Enter the request body.
7. Click Send.

### Example: GET – Retrieve Students

```text
http://localhost:3000/api/students
```

### Example: PUT – Update Student

```text
http://localhost:3000/api/students/STUDENT_ID
```

Request Body:

```json
{
  "semester": 3
}
```

Replace STUDENT_ID with the actual MongoDB document ID.

### Example: DELETE – Delete Student

```text
http://localhost:3000/api/students/STUDENT_ID
```

Replace STUDENT_ID with the actual MongoDB document ID.

# 12. Testing Using Postman

1. Open Postman.
2. Create a new HTTP request.
3. Select the appropriate HTTP method.
4. Enter the API endpoint.
5. For POST and PUT, select Body → raw → JSON.
6. Enter the required JSON data.
7. Click Send.
8. Verify the response.

The following operations should be tested:

- GET: Retrieve student records.
- POST: Register a new student.
- PUT: Update student details.
- DELETE: Remove a student record.
- Login: Authenticate a student.
- Session: Check the login session.
- Logout: End the login session.

# 13. Academic Requirements Covered

| Requirement | Implementation |
|---|---|
| Responsive web pages | Bootstrap 5 |
| Login page | HTML and JavaScript |
| Student registration | JavaScript validation |
| DOM manipulation | Display student details |
| REST API | Express.js CRUD routes |
| Session management | Express-session |
| Asynchronous data retrieval | Fetch API |
| Database connectivity | MongoDB and Mongoose |

# 14. Troubleshooting

### Node.js is not recognized

- Install Node.js LTS from the official website.
- Restart VS Code.
- Run node -v again.

### npm is not recognized

- Verify Node.js installation.
- Reopen the terminal.
- Run npm -v.

### MongoDB connection failed

- Check whether MongoDB Community Server is installed.
- Open Windows Services.
- Make sure MongoDB Server is running.

### Port 3000 is already in use

Stop the other application using port 3000 before starting the project.

### Registration failed

Check:

- All required fields are entered.
- Email and USN are unique.
- MongoDB is running.
- The backend server is active.

### Login failed

Check the registered email and password. The database backup contains password hashes, not the original readable passwords. Existing account passwords must be obtained securely from the account owner.

# 15. Important Instructions

- Keep MongoDB running while using the application.
- Keep the VS Code terminal open while the backend is running.
- Run npm install after downloading the project.
- Run node import-db.js when restoring the supplied backup.
- Run node server.js to start the application.
- Do not share database backups publicly.
- Keep student information and password hashes private.

# 16. Conclusion

The College ERP application demonstrates the development of a full-stack web application using modern web technologies.

It integrates frontend development, backend programming, REST API operations, MongoDB database management, student registration, authentication and session management into a single application.

---

**Project Name:** College ERP – College Management System

**Project Type:** Web Technology Lab Project

**Frontend:** HTML, CSS, Bootstrap 5 and JavaScript

**Backend:** Node.js and Express.js

**Database:** MongoDB

**Database Interface:** MongoDB for VS Code Extension

**API Testing:** Postman

**Code Editor:** Visual Studio Code
