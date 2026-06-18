import { findUser } from "./models.js";

export const authUser = (username, password) => {
  const user = findUser(username);
  if (!user) return null;
  if (user.password !== password) return null;
  return user;
};