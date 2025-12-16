const express = require("express");
const router = express.Router();
const { generarRespuestaIA } = require("../services/aiService");

router.post("/mensaje", async (req, res) => {
  try {
    const { mensaje } = req.body;

    if (!mensaje) {
      return res.status(400).json({
        exito: false,
        error: "El mensaje no puede estar vacío",
      });
    }

    const respuesta = await generarRespuestaIA(mensaje);

    res.json({
      exito: true,
      respuesta: respuesta,
    });
  } catch (error) {
    res.status(500).json({
      exito: false,
      error: error.message,
    });
  }
});

module.exports = router;
