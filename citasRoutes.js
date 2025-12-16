const express = require("express");
const router = express.Router();
const Cita = require("../models/Cita");

// Middleware para validar datos de cita
function validarCita(req, res, next) {
  const { nombreCliente, telefonoCliente, servicio, fechaCita } = req.body;

  if (!nombreCliente || !telefonoCliente || !servicio || !fechaCita) {
    return res.status(400).json({
      exito: false,
      mensaje: "❌ Faltan campos requeridos",
    });
  }

  const soloNumeros = telefonoCliente.replace(/\D/g, "");
  if (soloNumeros.length < 9) {
    return res.status(400).json({
      exito: false,
      mensaje: "❌ Teléfono no válido",
    });
  }

  const fecha = new Date(fechaCita);
  if (isNaN(fecha.getTime())) {
    return res.status(400).json({
      exito: false,
      mensaje: "❌ Fecha no válida",
    });
  }

  next();
}

// CREAR CITA
router.post("/", validarCita, async (req, res) => {
  try {
    const nuevaCita = new Cita(req.body);
    const citaGuardada = await nuevaCita.save();
    res.status(201).json({
      exito: true,
      mensaje: "✅ Cita creada exitosamente",
      cita: citaGuardada,
    });
  } catch (error) {
    res.status(500).json({
      exito: false,
      error: error.message,
    });
  }
});

// OBTENER TODAS LAS CITAS
router.get("/", async (req, res) => {
  try {
    const citas = await Cita.find().sort({ fechaCita: -1 });
    res.json({ exito: true, total: citas.length, citas });
  } catch (error) {
    res.status(500).json({ exito: false, error: error.message });
  }
});

// OBTENER CITA POR ID
router.get("/:id", async (req, res) => {
  try {
    const cita = await Cita.findById(req.params.id);
    if (!cita)
      return res.status(404).json({ exito: false, mensaje: "No encontrada" });
    res.json({ exito: true, cita });
  } catch (error) {
    res.status(500).json({ exito: false, error: error.message });
  }
});

// ACTUALIZAR CITA
router.put("/:id", async (req, res) => {
  try {
    const cita = await Cita.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!cita) return res.status(404).json({ exito: false });
    res.json({ exito: true, cita });
  } catch (error) {
    res.status(500).json({ exito: false, error: error.message });
  }
});

// ELIMINAR CITA
router.delete("/:id", async (req, res) => {
  try {
    await Cita.findByIdAndDelete(req.params.id);
    res.json({ exito: true, mensaje: "✅ Eliminada" });
  } catch (error) {
    res.status(500).json({ exito: false, error: error.message });
  }
});

module.exports = router;
