import express from "express";
import {connectDB} from "./config/db.js";
import indexRouter from "./routes/index.routes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api", indexRouter);
connectDB();

export default app;