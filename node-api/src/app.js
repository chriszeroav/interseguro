import cors from "cors";
import express from "express";
import statsRoutes from "./routes/stats.routes.js";

export const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use("/stats", statsRoutes);

  return app;
};
