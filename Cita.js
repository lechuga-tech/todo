const mongoose = require("mongoose");

const citaSchema = new mongoose.Schema({
  nombreCliente: {
    type: String,
    required: true,
  },
  telefonoCliente: {
    type: String,
    required: true,
  },
  emailCliente: String,
  servicio: {
    type: String,
    required: true,
  },
  fechaCita: {
    type: Date,
    required: true,
  },
  duracion: Number, // en minutos
  precio: Number,
  estado: {
    type: String,
    enum: ["confirmada", "cancelada", "completada"],
    default: "confirmada",
  },
  profesional: String,
  notas: String,
  canalOrigen: {
    type: String,
    enum: ["whatsapp", "llamada", "web"],
    default: "whatsapp",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Cita", citaSchema);
