const mongoose = require("mongoose");

console.log("DEBUG MONGO_URI:", process.env.MONGO_URI);

// ✅ Safe logger fallback (prevents crash if logger not found)
let logger;
try {
  logger = require("./logger");
} catch (err) {
  logger = {
    info: console.log,
    warn: console.warn,
    error: console.error,
  };
}

// ✅ Use correct env variable name
const MONGODB_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/devsetup";

// ✅ Updated options (modern & stable)
const options = {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  maxPoolSize: 10,
  minPoolSize: 2,
};

async function connectDB() {
  try {
    const conn = await mongoose.connect(MONGODB_URI, options);

    logger.info(
      `MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`
    );
  } catch (err) {
  console.log("❌❌❌ REAL ERROR START ❌❌❌");
  console.error(err);
  console.log("❌❌❌ REAL ERROR END ❌❌❌");


    // ❗ Do not crash immediately (better for dev)
    setTimeout(connectDB, 5000);
  }
}

// ✅ Connection event listeners
mongoose.connection.on("connected", () =>
  logger.info("MongoDB connection established")
);

mongoose.connection.on("disconnected", () =>
  logger.warn("MongoDB disconnected")
);

mongoose.connection.on("reconnected", () =>
  logger.info("MongoDB reconnected")
);

mongoose.connection.on("error", (err) =>
  logger.error("MongoDB error:", err.message)
);

module.exports = connectDB;