/** 
 * userController.js
 */
 
//make sure we have access to the express validator, bcrypt, and jsonwebtoken libraries
//in addition to the User model
const { validationResult } = require('express-validator');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require('../models/User');

//get the whole collection of users
exports.getAllUsers = async (request, response) => {
    try {
        const allUsers = await User.find({}, {userName: 1, email: 1, createdAt: 1});
        response.status(200).json(allUsers);
    }
    catch (errMsg) {
        response.status(500).json({ error: "Server error: " + errMsg});
    }
}

//get a single user record from a username
exports.getUserByName = async (request, response) => {
    const myUserName = request.params.theUserName;

    try {
        const myUserRecord = await User.findOne({userName: myUserName}, {userName: 1, email: 1, createdAt: 1});
        if(!myUserRecord) return response.status(404).json({ message: "User not found" });
        response.status(200).json(myUserRecord);
    }
    catch (errMsg) {
        response.status(500).json({ error: "Server error: " + errMsg});
    }
}

//add a new record
exports.addNewUser = async (request, response) => {
    const errors = validationResult(request);

    if(!errors.isEmpty()) {
        return response.status(400).json({ errors: errors.array() });
    }

    try {
        const userExists = await User.findOne({ userName: request.body.userName });
        if (userExists) {
            return response.status(409).json({ message: "Username already exists" });
        }

        const passwordHash = await bcrypt.hash(request.body.password, 10);

        const myUser = await User.create({
            userName: request.body.userName, email: request.body.email, passwordHash,
        });

        response.status(201).json({ 
            message: "Success", 
            id: myUser._id, 
            userName: myUser.userName,
            email: myUser.email,
            createdAt: myUser.createdAt
        });

    }
    catch (errorMsg) {
        response.status(500).json({ error: "Failed to create user" });
    }
}

//login authenticate a user and return a JWT
exports.loginUser = async(request, response) => {
    try {
        const myUser = await User.findOne({ userName: request.body.userName });
        if (!myUser) {
            return response.status(401).json({ message: "Username or password incorrect"});
        }

        const passwordMatch = await bcrypt.compare(
            request.body.password,
            myUser.passwordHash
        );

        if(!passwordMatch) {
           return response.status(401).json({ message: "Username or password incorrect"});
        }

        const token = jwt.sign(
            { id: myUser._id, userName: myUser.userName },process.env.JWT_SECRET,{ expiresIn: "0.5h"}
        );
        response.status(200).json({ token });

    }
    catch (errorMsg) {
        response.status(500).json({error: "Login failed"});
    }
}

//delete a record from a userID
exports.deleteUserById = async (request, response) => {
    const myUserId = request.params.theUserId;

    try {const deletedRecord = await User.findByIdAndDelete(myUserId);
        if(!deletedRecord) return response.status(404).json({ message: "User not found" });
        response.status(200).json({ success: deletedRecord});
    }
    catch (errMsg) {
        response.status(500).json({ error: "Server error: " + errMsg});
    }
}

//update a record from a userID
exports.editUserById = async (request, response) => {
     const myUserId = request.params.theUserId;
     const { userName, email, password } = request.body;

     try {
        const passwordHash = await bcrypt.hash(password, 10);
        const editedUser = await User.findByIdAndUpdate(
            myUserId,
            { userName, email, passwordHash },
            { new: true }
        );

        if(!editedUser) return response.status(404).json({ message: "User not found" });

        response.status(200).json({ 
            message: "User edited", 
            user: { userName: editedUser.userName, email: editedUser.email, createdAt: editedUser.createdAt }
        });

     }
     catch (errMsg) {
        response.status(500).json({ error: "Server error: " + errMsg});
    }
}
