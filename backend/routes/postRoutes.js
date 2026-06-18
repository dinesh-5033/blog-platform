import express from "express";
import Post from "../models/Post.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

// CREATE POST
router.post("/", auth, async (req, res) => {
  const post = await Post.create(req.body);
  res.json(post);
});

// GET FEED
router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

// LIKE POST
router.post("/like/:id", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post.likedBy.includes(req.body.user)) {
    post.likes += 1;
    post.likedBy.push(req.body.user);
  }

  await post.save();
  res.json(post);
});

// COMMENT
router.post("/comment/:id", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);

  post.comments.push({
    user: req.body.user,
    text: req.body.text
  });

  await post.save();
  res.json(post);
});

export default router;