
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

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests without an Origin header, such as server-to-server requests.
    if (!origin) return callback(null, true);

    const isAllowed =
      allowedOrigins.includes(origin) ||
      /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin);

    if (isAllowed) {
      return callback(null, true);
    }

    return callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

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
