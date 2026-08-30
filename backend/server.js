import express from "express";
import dotenv from "dotenv";
import mongoose, { connect } from "mongoose";
import todosRouter from "./routes/todoRoutes.js";
import cors from "cors";

const app = express();
dotenv.config();

const PORT = process.env.PORT;

// middelwear
app.use(express.json());
app.use(cors());

//Route
app.use("/todos", todosRouter);

//connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("connected to MongoDB");
  })
  .catch((err) => console.log("Fehler bei der MongoDB-verbindung:", err));

//Satrt Server
app.listen(PORT, () => console.log(`Server läuft auf port ${PORT}`));
