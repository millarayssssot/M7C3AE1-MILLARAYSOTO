const express = require('express');
const pool = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares obligatorios
app.use(express.json()); // Para procesar JSON en las peticiones
app.use(express.urlencoded({ extended: true }));

// Middleware de registro simple (Le da un toque más profesional)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} hecho a: ${req.url}`);
    next();
});

// Endpoint para obtener los datos de la base de datos (Ejemplo: usuarios)
app.get('/usuarios', async (req, res) => {
    try {
        const queryText = 'SELECT * FROM usuarios;';
        const resultado = await pool.query(queryText);
        
        // Retornamos los datos obtenidos
        res.status(200).json({
            success: true,
            count: resultado.rowCount,
            data: resultado.rows
        });
    } catch (error) {
        console.error('Error al obtener los datos de la BD:', error.message);
        res.status(500).json({
            success: false,
            message: 'Hubo un problema al conectar con la base de datos.',
            error: error.message
        });
    }
});

// Inicialización del servidor
app.listen(PORT, () => {
    console.log(`Servidor Express corriendo perfectamente en el puerto ${PORT}`);
});