const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

console.log("Starting backend...");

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

