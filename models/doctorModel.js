// models/doctorModel.js
const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialty: { type: String, required: true },
  licenseNumber: { type: String, required: true },
  contactInfo: { type: String, required: true },
  availability: [{ day: String, start: String, end: String }],
});

module.exports = mongoose.model('Doctor', doctorSchema);