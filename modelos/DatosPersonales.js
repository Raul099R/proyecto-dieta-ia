const mongoose = require('mongoose');

const DatosPersonalesSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  edad: Number,
  peso: Number,
  estatura: Number,
  genero: String,
  nivelActividad: {
    type: String,
    enum: ['bajo', 'medio', 'alto']
  }
}, { timestamps: true });

module.exports = mongoose.model('DatosPersonales', DatosPersonalesSchema);
