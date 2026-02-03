const mongoose = require('mongoose');

const PlanSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario',
    required: true
  },
  menu: [String],
  rutina: [String]
}, { timestamps: true });

module.exports = mongoose.model('PlanPersonalizado', PlanSchema);
