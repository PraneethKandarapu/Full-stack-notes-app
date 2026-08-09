require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();
const authRoutes = require("./routers/authRoutes");
const noteRoutes = require("./routers/noteRoutes");
const errorHandler = require("./middlewares/errorHandler");
app.use(cors());
app.use(express.json());

app.use("/", authRoutes);
app.use("/", noteRoutes);
app.use(errorHandler);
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
