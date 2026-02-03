const mongoose = require('mongoose');

const AlimentoSchema = new mongoose.Schema({
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' },
  nombre: String,
  tipo: String,
  cantidad: Number
});

module.exports = mongoose.model('Alimento', AlimentoSchema);
