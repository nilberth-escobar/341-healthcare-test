// controllers/medicalRecordController.js
const MedicalRecord = require('../models/medicalRecordModel');
const Patient = require('../models/patientModel');

exports.createMedicalRecord = async (req, res) => {
  const { patientId, visitDate, diagnosis, treatmentNotes, attachments } = req.body;

  try {
    const record = await MedicalRecord.create({
      patientId,
      doctorId: req.user.profileId,
      visitDate: new Date(visitDate),
      diagnosis,
      treatmentNotes,
      attachments: attachments || [],
    });
    await Patient.findByIdAndUpdate(patientId, { $push: { medicalHistory: record._id } });
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPatientMedicalRecords = async (req, res) => {
  try {
    const records = await MedicalRecord.find({ patientId: req.params.patientId }).populate('doctorId', 'name');
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMedicalRecord = async (req, res) => {
  try {
    const record = await MedicalRecord.findById(req.params.recordId).populate('doctorId', 'name');
    if (!record) return res.status(404).json({ message: 'Record not found' });
    if (req.user.role === 'patient' && record.patientId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    res.json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateMedicalRecord = async (req, res) => {
  try {
    const record = await MedicalRecord.findById(req.params.recordId);
    if (!record) return res.status(404).json({ message: 'Record not found' });
    if (req.user.role === 'patient' && record.patientId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    if (req.user.role === 'doctor' && record.doctorId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    const updated = await MedicalRecord.findByIdAndUpdate(req.params.recordId, req.body, { new: true, runValidators: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteMedicalRecord = async (req, res) => {
  try {
    const record = await MedicalRecord.findById(req.params.recordId);
    if (!record) return res.status(404).json({ message: 'Record not found' });
    if (req.user.role === 'patient' && record.patientId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    await Patient.findByIdAndUpdate(record.patientId, { $pull: { medicalHistory: record._id } });
    await MedicalRecord.findByIdAndDelete(req.params.recordId);
    res.json({ message: 'Record deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};