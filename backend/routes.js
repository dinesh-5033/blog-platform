import express from "express";
import { createUser, findUser, createPost, getPosts } from "./models.js";
import { authUser } from "./auth.js";
import mongoose from "mongoose";
const router = express.Router();

// REGISTER
router.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (findUser(username)) {
    return res.json({ message: "User already exists" });
  }

  createUser({ username, password });
  res.json({ message: "Registered successfully" });
});

// LOGIN
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = authUser(username, password);

  if (!user) {
    return res.json({ message: "Invalid credentials" });
  }

  res.json({ message: "Login successful", user });
});

// CREATE POST
router.post("/posts", (req, res) => {
  const { title, content, author } = req.body;

  const post = {
    id: Date.now(),
    title,
    content,
    author,
    comments: []
  };

  createPost(post);
  res.json(post);
});

// GET POSTS
router.get("/posts", (req, res) => {
  res.json(getPosts());
});

// ADD COMMENT
router.post("/comment/:id", (req, res) => {
  const post = getPosts().find(p => p.id == req.params.id);

  if (!post) return res.json({ message: "Post not found" });

  post.comments.push(req.body.comment);

  res.json(post);
});

export default router;