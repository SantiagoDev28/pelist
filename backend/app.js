import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Importar rutas
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import movieRoutes from "./routes/movieRoutes.js";

const app = express();

app.use(express.json());

// Configuración de CORS
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// Configuración de dotenv
dotenv.config();

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/movies", movieRoutes);

export default app;
