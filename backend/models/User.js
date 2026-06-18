import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  bio: { type: String, default: "Hey there! I am using InstaBlog" },
  followers: [{ type: String }]
});

export default mongoose.model("User", userSchema);