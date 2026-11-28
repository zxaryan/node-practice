import express from "express";
import "dotenv/config";
import healthRouter from "./routes/health.routes.js";
import todoRouter from "./routes/todo.routes.js";
import pool from "./config/database.js"

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3001;

app.use('/api/v1//health', healthRouter);
app.use('/todo', todoRouter);

const startServer = async () => {
    try {
        await pool.query("SELECT 1");

        console.log("PostgreSQL connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

startServer();