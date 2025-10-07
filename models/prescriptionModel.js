// models/prescriptionModel.js
const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  medicationDetails: [{ drugName: String, dosage: String, duration: String }],
  issueDate: { type: Date, required: true },
});

module.exports = mongoose.model('Prescription', prescriptionSchema);