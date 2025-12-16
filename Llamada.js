const mongoose = require("mongoose");

const llamadaSchema = new mongoose.Schema({
  numeroCliente: String,
  numeroEmpresa: String,
  duracion: Number, // en segundos
  estadoLlamada: {
    type: String,
    enum: ["iniciada", "conectada", "completada", "perdida"],
    default: "iniciada",
  },
  grabacionUrl: String,
  transcripcion: String,
  sentimiento: {
    type: String,
    enum: ["positivo", "negativo", "neutro"],
  },
  citaCreada: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Cita",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Llamada", llamadaSchema);
