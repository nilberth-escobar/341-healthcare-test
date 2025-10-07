// models/patientModel.js
const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  contactInfo: { type: String, required: true },
  address: { type: String, required: true },
  medicalHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'MedicalRecord' }],
});

module.exports = mongoose.model('Patient', patientSchema);