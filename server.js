const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db");



connectDB();
const app = express();
app.use(express.json()); 

const userRoutes = require('./routes/userRoutes.js');
const bookRoutes = require("./routes/bookRoutes");

app.get("/", (req, res) => {
  res.send("API Running");
});

const PORT = 5000;

app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);

app.listen(PORT, () =>{
  console.log(`Server is listenin on port http://localhost:${PORT}`);
});