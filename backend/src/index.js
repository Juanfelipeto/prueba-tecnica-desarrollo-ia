const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 1. Middlewares (Los porteros)
app.use(cors()); // Permite que React se conecte
app.use(express.json()); // Permite recibir datos en formato JSON

// 2. Conexión a Base de Datos
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
}).promise(); // Usamos .promise() para usar async/await (más moderno)

// 3. Validación de Datos (Requisito Obligatorio)
const validarCliente = (req, res, next) => {
    const { nombre, documento, correo } = req.body;
    
    // Validar nombre (min 3 caracteres)
    if (!nombre || nombre.length < 3) {
        return res.status(400).json({ error: "El nombre debe tener mínimo 3 letras" });
    }
    // Validar documento (solo números y min 6 dígitos)
    const documentoRegex = /^[0-9]+$/;
    if (!documentoRegex.test(documento) || documento.length < 6) {
        return res.status(400).json({ error: "Documento inválido (mínimo 6 números)" });
    }
    // Validar correo (formato email)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
        return res.status(400).json({ error: "Correo electrónico inválido" });
    }
    
    next(); // Si todo está bien, pasa a la siguiente función
};

// 4. RUTAS (Los Endpoints)

// GET: Listar todos
app.get('/api/clientes', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM clientes');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST: Crear cliente (Usa la validación)
app.post('/api/clientes', validarCliente, async (req, res) => {
    const { nombre, documento, correo, estado } = req.body;
    try {
        await db.query(
            'INSERT INTO clientes (nombre, documento, correo, estado) VALUES (?, ?, ?, ?)',
            [nombre, documento, correo, estado || 'ACTIVO']
        );
        res.status(201).json({ message: "Cliente creado exitosamente" });
    } catch (error) {
        // Manejo de error específico: Documento duplicado
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: "El documento ya está registrado" });
        }
        res.status(500).json({ error: error.message });
    }
});

// DELETE: Eliminar cliente
app.delete('/api/clientes/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM clientes WHERE id = ?', [id]);
        res.json({ message: "Cliente eliminado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT: Editar cliente
app.put('/api/clientes/:id', validarCliente, async (req, res) => {
    const { id } = req.params;
    const { nombre, documento, correo, estado } = req.body;
    try {
        await db.query(
            'UPDATE clientes SET nombre=?, documento=?, correo=?, estado=? WHERE id=?',
            [nombre, documento, correo, estado, id]
        );
        res.json({ message: "Cliente actualizado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Encender el servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));