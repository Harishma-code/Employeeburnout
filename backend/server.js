const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const User = require("./Models/User");
const BurnoutData = require("./Models/BurnoutData");

const app = express();

/* =======================
   MIDDLEWARE
======================= */
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

/* =======================
   DATABASE
======================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ Mongo error:", err));

/* =======================
   AUTH MIDDLEWARE
======================= */
const auth = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");

  if (!token)
    return res.status(401).json({ msg: "No token provided" });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ msg: "Invalid token" });
  }
};

/* =======================
   TEST ROUTE
======================= */
app.get("/", (req, res) => {
  res.json({ message: "Backend OK!" });
});

/* =======================
   REGISTER
======================= */
app.post("/api/register", async (req, res) => {
  try {
    const { name, role, email, password } = req.body;

    if (!name || !role || !email || !password)
      return res.status(400).json({ msg: "All fields required" });

    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({ msg: "User already exists" });

    const password_hash = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      role,
      email,
      password_hash,
    });

    await user.save();

    const token = jwt.sign(
      { user_id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, role: user.role });

  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
});

/* =======================
   LOGIN
======================= */
app.post("/api/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role)
      return res.status(400).json({ msg: "All fields required" });

    const user = await User.findOne({ email });

    if (!user || user.role !== role)
      return res.status(400).json({ msg: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.password_hash);

    if (!valid)
      return res.status(400).json({ msg: "Invalid credentials" });

    const token = jwt.sign(
      { user_id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, role: user.role });

  } catch (error) {
    res.status(500).json({ msg: "Login failed" });
  }
});

/* =======================
   EMPLOYEE ASSESSMENT
======================= */
app.post("/api/assess", auth, async (req, res) => {
  if (req.user.role !== "Employee")
    return res
      .status(403)
      .json({ msg: "Only employees can submit assessment" });

  try {
    const { work_hours, stress_level, fatigue } = req.body;

    const mlRes = await axios.post(process.env.ML_API_URL, {
      work_hours,
      stress_level,
      fatigue,
    });

    const burnout = new BurnoutData({
      user_id: req.user.user_id,
      work_hours,
      stress_level,
      fatigue,
      burnout_score: mlRes.data.burnout_score,
      burnout_level: mlRes.data.burnout_level,
    });

    await burnout.save();

    res.json(mlRes.data);

  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ msg: "Prediction failed" });
  }
});

/* =======================
   HR STATISTICS
======================= */
app.get("/api/stats", auth, async (req, res) => {
  if (req.user.role !== "HR")
    return res.status(403).json({ msg: "Employees cannot view stats" });

  const stats = await BurnoutData.aggregate([
    {
      $group: {
        _id: "$burnout_level",
        total: { $sum: 1 },
        avg_score: { $avg: "$burnout_score" },
      },
    },
  ]);

  res.json(stats);
});

/* =======================
   SERVER
======================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
