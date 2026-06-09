//Este archivo contendrá toda la lógica para operar con los datos -> DB
const express = require("express")
const router = express.Router();
const db = require("../config/db");

//Utilizando express (framework JS) vamos a utilizar métodos de acceso
//localhost:3000/herramientas
//req = require = solicitud
//res = response = respuesta (JSON)
router.get("/", async(req, res) => {
  try{
    const query = 'SELECT * FROM herramientas';

    //El método query devuelve una MATRIZ
    //db.query = [[registros...],[info_query...]]
    const [rows] = await db.query(query);

    //Devolvemos los datos obtenidos como JSON
    res.json({
      success: true,
      data: rows
    })
  }
  catch(err){
    //¿Por qué 500? Error generado del lado servidor
    res.status(500).json({
      success: false,
      message: 'Error en la comunicación al servidor',
      error: err.message
    })
  }
});

//Buscador
//http://IP:3000/api/herramientas/1 
router.get("/:id", async(req, res) => {
  try{
    const query = 'SELECT * FROM herramientas WHERE idherramienta = ?';

    //El método query devuelve una MATRIZ
    //db.query = [[registros...],[info_query...]]
    const [rows] = await db.query(query, [req.params.id]);

    //Es necesario validar si existen datos
    if(rows.length === 0){
      return res.status(404).json({
        success: false,
        message: 'No encontrado'
      })
    }

    //Devolvemos los datos obtenidos como JSON
    res.json({
      success: true,
      data: rows[0]
    })
  }
  catch(err){
    //¿Por qué 500? Error generado del lado servidor
    res.status(500).json({
      success: false,
      message: 'Error en la comunicación al servidor',
      error: err.message
    })
  }
});




//Registrar
router.post("/", async(req, res) => {
  try{
    //Consulta esperada
    const query = 'INSERT INTO herramientas (nombre, marca, descripcion, condicion, tipo) VALUES (?, ?, ?, ?, ?)';

    //Obtener los datos.. deserializar objeto, Se debe respetar el orden+nombre de los atributos
    const {nombre, marca, descripcion, condicion, tipo} = req.body;

    //El WS tiene que tener la capacidad de validar 
    if (!nombre || nombre == ""){
      return res.status(400).json({ success: false, message: 'Se requiere el nombre' });
    }

    if (!marca || marca == ""){
      return res.status(400).json({ success: false, message: 'Se requiere la marca' });
    }

    if (!descripcion || descripcion == ""){
      return res.status(400).json({ success: false, message: 'Se requiere la descripcion' });
    }

    if (!condicion || condicion == ""){
      return res.status(400).json({ success: false, message: 'Se requiere la condicion' });
    }

    if (!tipo || tipo == ""){
      return res.status(400).json({ success: false, message: 'Se requiere el tipo' });
    }

    //Datos requeridos para los comodines
    const values = 
    [
      nombre, 
      marca, 
      descripcion, 
      condicion || 'Bueno', 
      tipo || 'Electrica'
    ];

    //Ejecutar la consulta
    const [result] = await db.query(query, values);

    //Informar la ejecución de la operación
    res.status(201).json({
      success: true,
      message: 'Herramienta registrada correctamente',
      id: result.insertId
    });

  }
  catch(err){
    //¿Por qué 500? Error generado del lado servidor
    res.status(500).json({
      success: false,
      message: 'Error en la comunicación al servidor',
      error: err.message
    })
  }
});

//Actualizar 
router.put("/:id", async(req, res) => {
  try{
        //Consulta esperada
    const query = 'UPDATE herramientas SET nombre = ?, marca = ?, descripcion = ?, condicion = ?, tipo = ? WHERE idherramienta = ?';

    //¿Existe el ID que solicitan actualizar?
    const [resultHerramientas] = await db.query("SELECT * FROM herramientas WHERE idherramienta = ?", [req.params.id]);

    if(resultHerramientas.length == 0){
      return res.status(404).json({
        success: false,
        message: 'No encontramos la herramienta con el ID indicado'
      })
    }

    //Obtener los datos.. deserializar objeto, Se debe respetar el orden+nombre de los atributos
    const {nombre, marca, descripcion, condicion, tipo} = req.body;

    //El WS tiene que tener la capacidad de validar 
    if (!nombre || nombre == ""){
      return res.status(400).json({ success: false, message: 'Se requiere el nombre' });
    }

    if (!marca || marca == ""){
      return res.status(400).json({ success: false, message: 'Se requiere la marca' });
    }

    if (!descripcion || descripcion == ""){
      return res.status(400).json({ success: false, message: 'Se requiere la descripcion' });
    }

    if (!condicion || condicion == ""){
      return res.status(400).json({ success: false, message: 'Se requiere la condicion' });
    }

    if (!tipo || tipo == ""){
      return res.status(400).json({ success: false, message: 'Se requiere el tipo' });
    }

    //Actualizamos el registro => EXISTE + TRAE DATOS
    const values = [
      nombre,
      marca,
      descripcion,
      condicion,
      tipo,
      req.params.id
    ];

    await db.query(query, values);
    res.json({
      success: true,
      message: 'Actualizando correctamente'
    });


  }
  catch(err){
    //¿Por qué 500? Error generado del lado servidor
    res.status(500).json({
      success: false,
      message: 'Error en la comunicación al servidor',
      error: err.message
    })
  }
});

//ELiminar
router.delete("/:id", async(req, res) => {
  try{
    const query = "DELETE FROM herramientas WHERE idherramienta = ?";
    //deserilizacion []
    const [result] = await db.query(query, [req.params.id])

    //La consulta se ejecuto sin problemas, pero NO afectó la tabla
    if (result.affectedRows === 0){
      return res.status(404).json({
        success: false,
        message: "No existe la herramienta que desea eliminar"
      });
    }

    res.json({
      success: true,
      message: "Eliminado correctamente"
    })

  }
  catch(err){
    //¿Por qué 500? Error generado del lado servidor
    res.status(500).json({
      success: false,
      message: 'Error en la comunicación al servidor',
      error: err.message
    })
  }
});

module.exports = router;
