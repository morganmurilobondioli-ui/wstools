const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: "-05:00"
});

(async () => {
  try {
    const conexion = await pool.getConnection();
    console.log("Conexion al servidor MySQL correcta");
    conexion.release();
  } catch (error) {
    console.error("Error en la conexion con MySQL:", error.message);
  }
})();

module.exports = pool;
