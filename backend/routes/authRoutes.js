import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, password: hash });

  res.json(user);
});

// LOGIN
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (!user) return res.json({ msg: "User not found" });

  const ok = await bcrypt.compare(password, user.password);

  if (!ok) return res.json({ msg: "Wrong password" });

  const token = jwt.sign({ username }, "secret");

  res.json({ token, username });
});

export default router;