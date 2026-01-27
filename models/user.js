const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    userName: {type: String,required: true,unique: true,trim: true,},
    email: {type: String,required: true,unique: true,lowercase: true,trim: true, },
    passwordHash: {type: String,required: true,},
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

module.exports = mongoose.model("user", userSchema);
