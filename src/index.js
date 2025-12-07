//paquetes
const express = require('express');
const app = express();

//midlewares
//midlewares es codigo que se ejecuta antes de llegar a las rutas y 
//nos permite procesar la informacion que viene en la peticion

app.use(express.json());//para procesar json
app.use(express.urlencoded({ extended: true }));//para procesar datos de formularios

//Routes
app.use(require('../routes/rutas.js'));

//Service Execution
app.listen(3000);
console.log('Server running in: http://localhost:3000');
