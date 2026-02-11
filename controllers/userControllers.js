/**
 * userControllers.js
 
 */

const { validationResult } = require("express-validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/user");

exports.findSum = (num1, num2) => {
  if (!isNaN(num1) && !isNaN(num2)) return Number(num1) + Number(num2);
  return "not a number";
};

// GET all users
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({}, { userName: 1, email: 1, createdAt: 1 });
    res.status(200).json(users);
  } catch (err) {
    next(err);
  }
};

// GET single user by username
exports.getUserByName = async (req, res, next) => {
  try {
    const user = await User.findOne({ userName: req.params.theUserName });

    if (!user) return res.status(404).json({ error: "User not found" });

    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};

// ADD new user
exports.addNewUser = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const exists = await User.findOne({ userName: req.body.userName });
    if (exists) return res.status(409).json({ error: "Username already exists" });

    const passwordHash = await bcrypt.hash(req.body.password, 10);

    const user = await User.create({
      userName: req.body.userName,
      email: req.body.email,
      passwordHash,
    });

    res.status(201).json({
      message: "User created",
      id: user._id,
      userName: user.userName,
      email: user.email,
      createdAt: user.createdAt,
    });
  } catch (err) {
    next(err);
  }
};

// LOGIN user
exports.loginUser = async (req, res, next) => {
  try {
    const user = await User.findOne({ userName: req.body.userName });
    if (!user) return res.status(401).json({ error: "Username or password incorrect" });

    const match = await bcrypt.compare(req.body.password, user.passwordHash);
    if (!match) return res.status(401).json({ error: "Username or password incorrect" });

    const token = jwt.sign(
      { id: user._id, userName: user.userName },
      process.env.JWT_SECRET,
      { expiresIn: "30m" }
    );

    res.json({ token });
  } catch (err) {
    next(err);
  }
};

// DELETE user by ID
exports.deleteUserById = async (req, res, next) => {
  const { theUserId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(theUserId))
    return res.status(400).json({ error: "Invalid user ID" });

  try {
    const deleted = await User.findByIdAndDelete(theUserId);
    if (!deleted) return res.status(404).json({ error: "User not found" });

    res.status(200).json({ message: "User deleted", deleted });
  } catch (err) {
    next(err);
  }
};

// EDIT user by ID
exports.editUserById = async (req, res, next) => {
  const { theUserId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(theUserId))
    return res.status(400).json({ error: "Invalid user ID" });

  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const update = { ...req.body };
    if (update.password) update.passwordHash = await bcrypt.hash(update.password, 10);

    const edited = await User.findByIdAndUpdate(theUserId, update, { new: true });
    if (!edited) return res.status(404).json({ error: "User not found" });

    res.status(200).json({ message: "User updated", edited });
  } catch (err) {
    next(err);
  }
};
