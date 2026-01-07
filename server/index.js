const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

console.log("Starting backend...");

// Log whether JWT_SECRET is available (don't print the secret itself)
if (process.env.JWT_SECRET) {
  console.log('✅ JWT_SECRET is set');
} else {
  console.warn('⚠️ JWT_SECRET is NOT set - token generation will fail');
}

app.use(cors({
  origin: "*"
}));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.use("/api/auth", require("./routes/authRoutes"));

const PORT = process.env.PORT || 5001;


app.listen(PORT, "127.0.0.1", () => {
  console.log(`✅ Server running on http://127.0.0.1:${PORT}`);
});

// Global error handler to ensure we return JSON and log stack traces
app.use((err, req, res, next) => {
  console.error('[GLOBAL ERROR]', err && err.stack ? err.stack : err);
  if (res.headersSent) return next(err);
  res.status(500).json({ message: 'Internal server error' });
});

