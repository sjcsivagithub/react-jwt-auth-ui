const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// In-memory user
const user = {
  id: 1,
  email: "admin@test.com",
  username: "AdminUser",
  password: bcrypt.hashSync("123456", 10)
};

router.post("/login", (req, res) => {
  console.log("[authRoutes] login payload:", req.body);
  const { email, password } = req.body;

  if (email !== user.email)
    return res.status(401).json({ message: "Invalid credentials" });

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch)
    return res.status(401).json({ message: "Invalid credentials" });

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    console.error('[authRoutes] JWT_SECRET is not set in environment');
    return res.status(500).json({ message: 'Server configuration error: JWT_SECRET not set' });
  }

  try {
    const token = jwt.sign({ id: user.id, username: user.username }, secret, { expiresIn: '1h' });
    return res.json({ token });
  } catch (err) {
    console.error('[authRoutes] Error signing token:', err);
    return res.status(500).json({ message: 'Server error while generating token' });
  }
});

router.get("/profile", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
