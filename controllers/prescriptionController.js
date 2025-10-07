// controllers/prescriptionController.js
const Prescription = require('../models/prescriptionModel');

exports.createPrescription = async (req, res) => {
  const { patientId, medicationDetails, issueDate } = req.body;

  try {
    const prescription = await Prescription.create({
      patientId,
      doctorId: req.user.profileId,
      medicationDetails,
      issueDate: new Date(issueDate || Date.now()),
    });
    res.status(201).json(prescription);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPatientPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patientId: req.params.patientId }).populate('doctorId', 'name');
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPrescription = async (req, res)  => {
  try {
    const prescription = await Prescription.findById(req.params.prescriptionId).populate('doctorId', 'name');
    if (!prescription) return res.status(404).json({ message: 'Prescription not found' });
    if (req.user.role === 'patient' && prescription.patientId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    res.json(prescription);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updatePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.prescriptionId);
    if (!prescription) return res.status(404).json({ message: 'Prescription not found' });
    if (req.user.role === 'patient' && prescription.patientId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    if (req.user.role === 'doctor' && prescription.doctorId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    const updated = await Prescription.findByIdAndUpdate(req.params.prescriptionId, req.body, { new: true, runValidators: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deletePrescription = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.prescriptionId);
    if (!prescription) return res.status(404).json({ message: 'Prescription not found' });
    if (req.user.role === 'patient' && prescription.patientId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    if (req.user.role === 'doctor' && prescription.doctorId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    await Prescription.findByIdAndDelete(req.params.prescriptionId);
    res.json({ message: 'Prescription deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};