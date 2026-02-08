const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  isIndoor: { type: Boolean, default: false }
});

const Plant = mongoose.model('Plant', plantSchema);

module.exports = Plant;