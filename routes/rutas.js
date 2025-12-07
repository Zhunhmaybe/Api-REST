// rutas.js - CÓDIGO CORREGIDO
const express = require('express'); // Importar el paquete 'express'
const router = express.Router(); // Crear el enrutador correctamente

// Importar todas las funciones del controlador. 
// NOTA: 'getPizzas' en tu archivo es incorrecto, debe ser 'getpizzas'
const { getPizzas, getPizzasById, createPizza,updatePizza,deletePizza } = require('../controllers/pizza-controller'); 


// Rutas
router.get('/', (req, res) => {
    res.send('API REST de Pizzas');
});

router.get('/pizzas', getPizzas); // Usar getpizzas (con minúscula)
router.get('/pizzas/:id', getPizzasById); // Usar la función controladora
router.post('/pizzas', createPizza); // Usar la función controladora
router.put('/pizzas/', updatePizza); 
router.delete('/pizzas/:id', deletePizza); // Usar la función controladora



module.exports = router;