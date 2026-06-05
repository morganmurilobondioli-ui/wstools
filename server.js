const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/api/herramientas", require("./routes/herramientas"));

app.listen(PORT, () => {
  console.log(`servidor iniciado en http://localhost:${PORT}`);
});
