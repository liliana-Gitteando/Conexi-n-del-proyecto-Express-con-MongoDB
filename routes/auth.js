const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// REGISTRO
router.post('/register', async (req, res) => {
  const { usuario, password } = req.body;

  try {
    const existe = await User.findOne({ usuario });

    if (existe) {
      return res.status(400).json({ mensaje: "El usuario ya existe" });
    }

    const hash = await bcrypt.hash(password, 10);

    const nuevoUsuario = new User({
      usuario,
      password: hash
    });

    await nuevoUsuario.save();

    res.json({ mensaje: "Usuario registrado correctamente" });

  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  const { usuario, password } = req.body;

  try {
    const user = await User.findOne({ usuario });

    if (!user) {
      return res.status(400).json({ mensaje: "Usuario no existe" });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ mensaje: "Contraseña incorrecta" });
    }

    // Guardar sesión
    req.session.usuario = usuario;

    res.json({ mensaje: "Login exitoso" });

  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
});

// VALIDAR SESIÓN
router.get('/session', (req, res) => {
  if (req.session.usuario) {
    res.json({ activo: true, usuario: req.session.usuario });
  } else {
    res.json({ activo: false });
  }
});

module.exports = router;