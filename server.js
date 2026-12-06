const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);



require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const bookRoutes = require("./routes/bookRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

let isConnected = false;

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  await mongoose.connect(process.env.MONGO_URI);

  console.log("MongoDB connected");
}

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database error:", error.message);
    res.status(500).json({
      success: false,
      message: "Database connection failed"
    });
  }
});

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Book API is running"
  });
});

app.use("/api/books", bookRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.use(errorHandler);

// Local development
if (process.env.VERCEL !== "1") {
  app.listen(process.env.PORT || 5000, () => {
    console.log("Server running");
  });
}

module.exports = app;
