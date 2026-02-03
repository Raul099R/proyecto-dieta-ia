const mongoose = require('mongoose');

const PlanSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario'
  },
  menu: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Plan', PlanSchema);
