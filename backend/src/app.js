import express from "express";
import cors from "cors";
import todosRouter from "./routes/todoRoutes.js";
import authRouter from "./routes/authRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/todos", todosRouter);
app.use("/auth", authRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
