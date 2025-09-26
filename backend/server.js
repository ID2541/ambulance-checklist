// server.js
import express from "express";
import mysql from "mysql2/promise";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors()); // permette richieste dal frontend

// Global error handlers
process.on("uncaughtException", (err) => {
    console.error("❌ Uncaught Exception:", err);
});
process.on("unhandledRejection", (reason) => {
    console.error("❌ Unhandled Rejection:", reason);
});

// Pool di connessione al DB
const pool = mysql.createPool({
    host: process.env.DB_HOST || "db",
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

// Endpoint di test
app.get("/test-db", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT 1 + 1 AS result");
        res.json({ success: true, result: rows[0].result });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Endpoint per tutti i veicoli
app.get("/vehicles", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM vehicles");
        res.json({ success: true, vehicles: rows });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Endpoint per la checklist di un mezzo
app.get("/checklist/:vehicleId", async (req, res) => {
    const { vehicleId } = req.params;
    try {
        const [rows] = await pool.query(
            "SELECT * FROM checklist_items WHERE vehicle_id = ?",
            [vehicleId]
        );
        res.json({ success: true, checklist: rows });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// Avvio server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`✅ Backend running on http://localhost:${PORT}`);
});

// Ping periodico al DB per verificare connessione
setInterval(async () => {
    try {
        await pool.query("SELECT 1");
        console.log("DB connection OK ✅");
    } catch (err) {
        console.error("DB connection error ❌:", err.message);
    }
}, 10000);
