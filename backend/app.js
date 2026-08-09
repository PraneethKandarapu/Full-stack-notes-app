require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const authRoutes = require("./routers/authRoutes");
const noteRoutes = require("./routers/noteRoutes");
app.use(express.json());

app.use("/", authRoutes);
app.use("/", noteRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Mongo db connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(process.env.PORT, (req, res) => {
  console.log(`server started on port: ${process.env.PORT}`);
});
