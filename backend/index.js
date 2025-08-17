const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
app.use(express.json());

// CORS permisivo por defecto; ajusta si quieres cerrar a tu dominio/app
const allowed = (process.env.CORS_ORIGINS || "*").split(",");
app.use(
  cors({
    origin: (origin, cb) =>
      allowed.includes("*") || !origin || allowed.includes(origin)
        ? cb(null, true)
        : cb(new Error("CORS no permitido")),
  })
);

// Pool de conexiones (mejor que createConnection)
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

// Utilidad: fuerza valor numérico
const limpiarFilas = (rows) =>
  rows.map((r) => ({ ...r, valor: r.valor != null ? Number(r.valor) : null }));

app.get("/", (_req, res) => {
  res.send("✅ Backend online");
});

// Último estado
app.get("/estado", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT estado, valor, fecha, hora FROM DATOS ORDER BY id DESC LIMIT 1"
    );
    const limpio = limpiarFilas(rows);
    res.json(limpio[0] || null);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error /estado" });
  }
});

// Datos por periodo
app.get("/datos/:periodo", async (req, res) => {
  const { periodo } = req.params;
  let sql;

  if (periodo === "diario") {
    sql =
      "SELECT hora, valor FROM DATOS WHERE fecha = CURDATE() ORDER BY hora ASC";
  } else if (periodo === "semanal") {
    sql = `
      SELECT fecha, AVG(valor) AS valor
      FROM DATOS
      WHERE fecha >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
      GROUP BY fecha
      ORDER BY fecha ASC
    `;
  } else if (periodo === "mensual") {
    sql = `
      SELECT fecha, AVG(valor) AS valor
      FROM DATOS
      WHERE MONTH(fecha) = MONTH(CURDATE()) AND YEAR(fecha) = YEAR(CURDATE())
      GROUP BY fecha
      ORDER BY fecha ASC
    `;
  } else {
    return res.status(400).json({ error: "Periodo no válido" });
  }

  try {
    const [rows] = await pool.query(sql);
    res.json(limpiarFilas(rows));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error /datos/" + periodo });
  }
});

// Alerta por correo
app.post("/alerta", async (_req, res) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Bote de Basura" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: "⚠️ Alerta de Basura",
      text: "El bote de basura está casi lleno. Favor de vaciarlo.",
    });

    res.json({ success: true, message: "Correo enviado 🚀" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// Mantén vivo el pool (evita timeouts)
setInterval(async () => {
  try {
    await pool.query("SELECT 1");
  } catch (_) {}
}, 60_000);

const PORT = process.env.PORT || 5000; // Render asigna PORT
app.listen(PORT, () => console.log(`🟢 Server listening on :${PORT}`));
