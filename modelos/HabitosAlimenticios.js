const mongoose = require('mongoose');

const HabitosSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  alimentosDisponibles: [String],
  gustos: [String],
  restricciones: [String],
  presupuestoDiario: Number
}, { timestamps: true });

module.exports = mongoose.model('HabitosAlimenticios', HabitosSchema);
