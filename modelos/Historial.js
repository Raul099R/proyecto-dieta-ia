const mongoose = require('mongoose');

const HistorialSchema = new mongoose.Schema({
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' },
  plan:String,
  edad: Number,
  peso: Number,
  estatura: Number,
  actividad: String,
  alimentos: String,
  habitos: String,
  presupuesto: Number,
  ejercicioPref: String,
  tiempo: Number,
  dieta: Array,
  ejercicio: Array,
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Historial', HistorialSchema);
