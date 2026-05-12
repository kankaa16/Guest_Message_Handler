import express from "express";
import cors from "cors";

import webhook_routes from "./routes/webhook_routes.js";

const app=express();

app.use(cors());
app.use(express.json());

app.use("/webhook", webhook_routes);

export default app;