//Se importan las librerias
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const bcrypt = require('bcryptjs');
require('dotenv').config();

//Se crea la aplicación 
const app = express();

// se define el puerto 
const port = process.env.PORT || 3000;

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('Conectado a MongoDB'))
.catch(err => console.error('Error de conexión:', err));

// Middleware para poder recibir datos en formato JSON
app.use(express.json());

app.use(session({
  secret: 'secreto123',
  resave: false,
  saveUninitialized: false
}));

// Importar rutas
const postRoutes = require('./routes/posts.js');
app.use('/posts', postRoutes);

const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('Servidor activo');
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
