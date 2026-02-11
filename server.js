/*
Antonio De la Merced
01/12/2025
CS234W
Homework 3
Server.js

*/

const express = require("express");
const apiBooks = require("./routes/apibooks"); 
require("dotenv").config();
require("./config/db");
const helmet = require('helmet');


const userRoutes = require("./routes/userRouter");


const app = express();
const PORT = 3000;

app.use(helmet());
app.use(express.json());
app.use("/users", userRoutes);
app.use("/books", apiBooks);


app.get("/", (req, res) => {
  res.send("Server is working!");
});


app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Updated Server running on ${PORT}`);
});