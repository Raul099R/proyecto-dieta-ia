const mongoose = require('mongoose');

const RecomendacionSchema = new mongoose.Schema({
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' },
  dieta: String,
  ejercicio: String,
  fecha: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Recomendacion', RecomendacionSchema);
