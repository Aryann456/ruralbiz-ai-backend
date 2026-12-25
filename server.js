require("dotenv").config();

const express = require("express");
const cors = require("cors");

const businessRoutes = require("./routes/businessRoutes");
const chatRoutes = require("./routes/chat");

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://ruralbiz-ai-frontend-cyan.vercel.app",
  process.env.FRONTEND_URL
].filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) {
      return callback(null, true);
    }

    if (allowedOrigins.includes(origin)) {
      return callback(null, origin);
    }

    console.log("Blocked CORS origin:", origin);
    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  optionsSuccessStatus: 204
};

app.use(cors(corsOptions));

app.use(express.json({ limit: "16kb" }));

app.get("/", (req, res) => {
  res.send("RuralBiz AI Backend is Running!");
});

app.use("/api/business", businessRoutes);
app.use("/api/chat", chatRoutes);

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;