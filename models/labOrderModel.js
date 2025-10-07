// models/labOrderModel.js
const mongoose = require('mongoose');

const labOrderSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  testsRequested: [{ type: String }],
  orderDate: { type: Date, required: true },
  results: { type: Object },
});

module.exports = mongoose.model('LabOrder', labOrderSchema);