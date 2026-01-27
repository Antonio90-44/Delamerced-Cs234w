/*
  userRouter.js
*/

//imports
const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const controller = require('../controllers/userControllers.js'); 
const authenticate = require('../middleware/requireAuth'); 

//Login feature
//method    = POST 
//path      = http://localhost:3000/users/login
//response  = set a JWT on the client and start a session
router.post("/login",controller.loginUser);

//method    = GET
//path      = http://localhost:3000/users
//response  = full list of all users in collection
//Protected route
router.get("/",authenticate,controller.getAllUsers);

//method    = GET
//path      = http://localhost:3000/users/:theUserName
//response  = user data for the document that matches the username
//Protected route
router.get(
  "/:theUserName",
  authenticate,
  controller.getUserByName
);

//method    = POST
//path      = http://localhost:3000/users
//response  = add user data to collection and return success message
router.post(
  "/",
  body("userName")
  .trim()
  .notEmpty()
  .escape()
  .withMessage("Username is required"),
  body("password").isLength({ min: 12 })
      .withMessage("Password must be at least 12 characters")
      .matches(/[a-z]/)
      .withMessage("Password must have at least one lowercase letter")
      .matches(/[A-Z]/)
      .withMessage("Password must contain at least one uppercase letter")
      .matches(/[0-9]/)
      .escape()
      .withMessage("Password must contain at least one number"),
  body("email")
  .trim()
  .notEmpty()
  .isEmail()
  .escape()
  .withMessage("You must provide an email address"),
  controller.addNewUser
);

//method    = DELETE
//path      = http://localhost:3000/users/:theUserId
//response  = remove user data from collection and return success message
//Protected route
router.delete(
  "/:theUserId",
  authenticate,
  controller.deleteUserById
);

//method    = PUT
//path      = http://localhost:3000/users/:theUserId
//response  = edit user data in collection and return success message
//Protected route
router.put(
  "/:theUserId",
  authenticate,
  body("userName").trim().notEmpty().escape().withMessage("Username is required"),
  body("password").isLength({ min: 12 })
      .withMessage("Password must be at least 12 characters")
      .matches(/[a-z]/)
      .withMessage("Password must have at least one lowercase letter")
      .matches(/[A-Z]/)
      .withMessage("Password must contain at least one uppercase letter")
      .matches(/[0-9]/)
      .escape()
      .withMessage("Password must contain at least one number"),
  body("email")
  .trim()
  .notEmpty()
  .isEmail()
  .escape()
  .withMessage("You must provide an email address"),
  controller.editUserById
);

module.exports = router;
