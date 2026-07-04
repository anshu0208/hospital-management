import express from "express";
import healthRouter from "./routes/health.route.js";

const app = express();

// Built-in middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/v1/health", healthRouter);
export default app;