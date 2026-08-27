import express from "express";
import * as dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import UserRoutes from "./routes/User.js";
import AICoachRoutes from "./routes/AICoach.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true })); // for form data

app.use("/api/user/", UserRoutes);
app.use("/api/ai/", AICoachRoutes);
// error handler
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Something went wrong";
  return res.status(status).json({
    success: false,
    status,
    message,
  });
});

app.get("/", async (req, res) => {
  res.status(200).json({
    message: "Hello developers from GFG",
  });
});

const connectDB = async () => {
  mongoose.set("strictQuery", true);
  try {
    if (!process.env.MONGODB_URL) {
      throw new Error("MONGODB_URL is missing in environment variables (.env)");
    }
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Connected to MongoDB successfully!");
  } catch (err) {
    console.error("Failed to connect to MongoDB:");
    console.error(err.message);
    if (process.env.MONGODB_URL?.includes("localhost")) {
      console.error(
        "\n⚠️ You are using a local MongoDB URI (mongodb://localhost:27017).\n" +
        "- If running locally: Make sure local MongoDB service is started.\n" +
        "- If deployed to cloud (Render/Vercel/Railway): Deployed servers cannot reach your computer's localhost. You must use a cloud database (like free MongoDB Atlas) and set MONGODB_URL in your host's environment variables.\n"
      );
    }
  }
};


const PORT = process.env.PORT || 8080;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
  } catch (error) {
    console.log("Error starting server:", error);
  }
};

startServer();


