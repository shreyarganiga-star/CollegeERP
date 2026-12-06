
const mongoose = require("mongoose");
const fs = require("fs");

async function importDatabase() {
  try {
    await mongoose.connect(
      "mongodb://127.0.0.1:27017/CollegeERP"
    );

    const data = JSON.parse(
      fs.readFileSync("./students.json", "utf8")
    );

    const collection = mongoose.connection.db.collection("students");

    await collection.deleteMany({});
    
    if (data.length > 0) {
      await collection.insertMany(data);
    }

    console.log("Student records imported successfully!");

    await mongoose.disconnect();
  } catch (error) {
    console.error(error);
    await mongoose.disconnect();
    process.exitCode = 1;
  }
}

importDatabase();
