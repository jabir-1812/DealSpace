import "dotenv/config";
import express from "express";
import connectDatabase from "./config/database.js";

const app = express();

const PORT = process.env.PORT || 5000;

const startServer = async (): Promise<void> => {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();