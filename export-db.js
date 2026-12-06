
const mongoose = require("mongoose");
const fs = require("fs");

async function exportDatabase() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/CollegeERP");

    const collections = await mongoose.connection.db
      .listCollections()
      .toArray();

    for (const collection of collections) {
      const data = await mongoose.connection.db
        .collection(collection.name)
        .find({})
        .toArray();

      fs.writeFileSync(
        `${collection.name}.json`,
        JSON.stringify(data, null, 2)
      );

      console.log(`Exported ${collection.name}`);
    }

    await mongoose.disconnect();
    console.log("Database export completed!");
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
    await mongoose.disconnect();
  }
}

exportDatabase();
