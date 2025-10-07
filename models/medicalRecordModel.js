// models/medicalRecordModel.js
const mongoose = require('mongoose');

const medicalRecordSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  visitDate: { type: Date, required: true },
  diagnosis: { type: String },
  treatmentNotes: { type: String },
  attachments: [{ type: String }],
});

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);