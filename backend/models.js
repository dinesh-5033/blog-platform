import { db } from "./db.js";

export const createUser = (user) => {
  db.users.push(user);
  return user;
};

export const findUser = (username) => {
  return db.users.find(u => u.username === username);
};

export const createPost = (post) => {
  db.posts.push(post);
  return post;
};

export const getPosts = () => {
  return db.posts;
};