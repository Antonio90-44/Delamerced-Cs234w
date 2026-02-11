const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const controller = require("../controllers/userControllers");
const authenticate = require("../middleware/requireAuth");

// LOGIN
router.post("/login", controller.loginUser);

// GET all users (
router.get("/", authenticate, controller.getAllUsers);

// GET single user 
router.get("/:theUserName", authenticate, controller.getUserByName);

// CREATE new user
router.post(
  "/",
  body("userName").trim().notEmpty().escape().withMessage("Username is required"),
  body("password")
    .isLength({ min: 12 })
    .withMessage("Password must be at least 12 characters")
    .matches(/[a-z]/)
    .withMessage("Password must have a lowercase letter")
    .matches(/[A-Z]/)
    .withMessage("Password must have an uppercase letter")
    .matches(/[0-9]/)
    .withMessage("Password must have a number")
    .escape(),
  body("email").trim().notEmpty().isEmail().escape().withMessage("Email is required"),
  controller.addNewUser
);

// DELETE user 
router.delete("/:theUserId", authenticate, controller.deleteUserById);

// EDIT user 
router.put(
  "/:theUserId",
  authenticate,
  body("userName").trim().notEmpty().escape().withMessage("Username is required"),
  body("password")
    .isLength({ min: 12 })
    .withMessage("Password must be at least 12 characters")
    .matches(/[a-z]/)
    .withMessage("Password must have a lowercase letter")
    .matches(/[A-Z]/)
    .withMessage("Password must have an uppercase letter")
    .matches(/[0-9]/)
    .withMessage("Password must have a number")
    .escape(),
  body("email").trim().notEmpty().isEmail().escape().withMessage("Email is required"),
  controller.editUserById
);

module.exports = router;
