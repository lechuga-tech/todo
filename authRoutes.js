const express = require("express");
const router = express.Router();
const Usuario = require("../models/Usuario");
const bcrypt = require("bcrypt");

// REGISTRO
router.post("/registro", async (req, res) => {
  try {
    const { nombre, email, contraseña } = req.body;

    // Validar que todos los datos existan
    if (!nombre || !email || !contraseña) {
      return res.status(400).json({
        exito: false,
        mensaje: "❌ Nombre, email y contraseña son obligatorios",
      });
    }

    // Validar formato email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
      return res.status(400).json({
        exito: false,
        mensaje: "❌ Email inválido",
      });
    }

    // Validar contraseña (mínimo 6 caracteres)
    if (contraseña.length < 6) {
      return res.status(400).json({
        exito: false,
        mensaje: "❌ Contraseña debe tener mínimo 6 caracteres",
      });
    }

    // Verificar si usuario existe
    const usuarioExistente = await Usuario.findOne({ email });
    if (usuarioExistente) {
      return res.status(400).json({
        exito: false,
        mensaje: "❌ Email ya registrado",
      });
    }

    // Encriptar contraseña
    const contraseñaEncriptada = await bcrypt.hash(contraseña, 10);

    // Crear nuevo usuario
    const nuevoUsuario = new Usuario({
      nombre,
      email,
      contraseña: contraseñaEncriptada,
    });

    await nuevoUsuario.save();

    res.json({
      exito: true,
      mensaje: "✅ Usuario registrado exitosamente",
      usuario: {
        id: nuevoUsuario._id,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email,
      },
    });
  } catch (error) {
    res.status(400).json({
      exito: false,
      error: error.message,
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, contraseña } = req.body;

    // Validar datos
    if (!email || !contraseña) {
      return res.status(400).json({
        exito: false,
        mensaje: "❌ Email y contraseña son obligatorios",
      });
    }

    // Buscar usuario
    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(400).json({
        exito: false,
        mensaje: "❌ Email o contraseña incorrectos",
      });
    }

    // Verificar contraseña
    const contraseñaValida = await bcrypt.compare(
      contraseña,
      usuario.contraseña,
    );
    if (!contraseñaValida) {
      return res.status(400).json({
        exito: false,
        mensaje: "❌ Email o contraseña incorrectos",
      });
    }

    res.json({
      exito: true,
      mensaje: "✅ Login exitoso",
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
      },
    });
  } catch (error) {
    res.status(400).json({
      exito: false,
      error: error.message,
    });
  }
});

module.exports = router;
