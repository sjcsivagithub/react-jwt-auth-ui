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

  const token = jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

router.get("/profile", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
