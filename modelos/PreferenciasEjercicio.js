const mongoose = require('mongoose');

const EjercicioSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  tipo: {
    type: String,
    enum: ['cardio', 'fuerza', 'mixto']
  },
  nivel: {
    type: String,
    enum: ['bajo', 'medio', 'alto']
  },
  objetivo: {
    type: String,
    enum: ['bajar_peso', 'mantener', 'aumentar_musculo']
  },
  tiempoDiario: Number
}, { timestamps: true });

module.exports = mongoose.model('PreferenciasEjercicio', EjercicioSchema);
