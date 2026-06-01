const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const loggerMiddleware = require("./middleware/loggerMiddleware");
const errorMiddleware = require("./middleware/errorMiddleware");

const authRoutes = require("./routes/authRoutes");
const challengeRoutes = require("./routes/challengeRoutes");

dotenv.config();

// MongoDB Connection
connectDB();

const app = express();

// Built-in Middleware
app.use(express.json());

// Custom Middleware
app.use(loggerMiddleware);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/challenges", challengeRoutes);

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Fitness Challenge Tracker API Running",
  });
});

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

// Error Middleware
app.use(errorMiddleware);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});