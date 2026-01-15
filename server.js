/*
Antonio De la Merced
01/12/2025
CS234W
Homework 1
Server.js

*/

const express = require("express");
const mongoose = require("mongoose");
const apiBooks = require("./routes/apibooks"); 
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/books", apiBooks);


app.get("/", (req, res) => {
  res.send("Server is working!");
});


app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// connect to Mongo
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch(err => console.error(err));
