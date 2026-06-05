//Es necesario desplegar/Ejecutar la aplicación
const express = require("express"); //Framework
const cors = require("cors"); //Intercambio de recursos entre dominios
require("dotenv").config(); //PORT (valor requerido)
const app = express();
const PORT = process.env.PORT;

//Canales de comunicación 
app.use(cors);
app.use(express.json());

//Rutas 
app.use('/api/herramientas', require('./routes/herramientas'));

//Iniciar nuestro servidor
app.listen(PORT, () => {
  console.log('servidor iniciado en http://localhosy:${PORT}');

});