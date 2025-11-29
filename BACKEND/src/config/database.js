const mongoose = require("mongoose");
require("dotenv").config();

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "bodega"
    });
    console.log("✅ MongoDB conectado exitosamente a la BD ➝ bodega");
  } catch (error) {
    console.error("❌ Error al conectar a MongoDB:", error);
    process.exit(1);
  }
}

module.exports = connectDB;
