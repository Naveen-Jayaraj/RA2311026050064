import "dotenv/config";
import express from "express";
import cors from "cors";
import notificationRoutes from "./routes/notificationRoutes";
import { Log } from "./logging_middleware/logger";

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  Log("backend", "info", "middleware", `Incoming ${req.method} request to ${req.url}`);
  next();
});

app.use("/", notificationRoutes);

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
  Log("backend", "info", "config", "Server started successfully on port 3001");
});