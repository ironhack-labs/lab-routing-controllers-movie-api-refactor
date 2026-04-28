
// src/routes/peliculas.js
const { Router } = require('express')
const {
  obtenerEstadisticas,
} = require('../controllers/peliculasController')

const router = Router()

// Rutas de películas
router.get('/estadisticas', obtenerEstadisticas)

module.exports = router