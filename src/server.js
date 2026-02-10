import dotenv from "dotenv";
import express, { json } from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import privateRoutes from "./routes/privateRoutes.js";
import { connectDB } from "./config/db.js";

dotenv.config();
// await connectDB();
// const app = express();

// app.use(cors(corsOptions));
// app.use(json());

// app.use("/api/pub", authRoutes);
// app.use("/api/pvt", privateRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const startServer = async () => {
  try {
    await connectDB();

    const app = express();

    const corsOptions = {
      origin: ["http://localhost:3000", "http://localhost:5173"],
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
      credentials: true, // only if you use cookies or auth headers
    };

    app.use(cors(corsOptions));
    app.use(json());

    app.use("/api/pub", authRoutes);
    app.use("/api/pvt", privateRoutes);

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Server failed to start:", err);
    process.exit(1);
  }
};

startServer();
