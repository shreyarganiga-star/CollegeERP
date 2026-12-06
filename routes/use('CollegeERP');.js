use('CollegeERP');

// Create students collection
db.createCollection('students');

// Insert a test student
db.students.insertOne({
    name: "Shreya",
    usn: "MCA001",
    department: "MCA",
    semester: 2,
    email: "shreya@gmail.com"
});

// Display student records
db.students.find();