import User from "../models/UserModel.js";

export const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

export const createUser = async (req, res) => {
  const { name, email, password } = req.body;

  const user = await User.create({ name, email, password });
  res.json(user);
};
