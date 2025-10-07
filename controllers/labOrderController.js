// controllers/labOrderController.js
const LabOrder = require('../models/labOrderModel');

exports.createLabOrder = async (req, res) => {
  const { patientId, testsRequested, orderDate, results } = req.body;

  try {
    const labOrder = await LabOrder.create({
      patientId,
      doctorId: req.user.profileId,
      testsRequested,
      orderDate: new Date(orderDate || Date.now()),
      results,
    });
    res.status(201).json(labOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPatientLabOrders = async (req, res) => {
  try {
    const labOrders = await LabOrder.find({ patientId: req.params.patientId }).populate('doctorId', 'name');
    res.json(labOrders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getLabOrder = async (req, res) => {
  try {
    const labOrder = await LabOrder.findById(req.params.labOrderId).populate('doctorId', 'name');
    if (!labOrder) return res.status(404).json({ message: 'Lab order not found' });
    if (req.user.role === 'patient' && labOrder.patientId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    res.json(labOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateLabOrder = async (req, res) => {
  try {
    const labOrder = await LabOrder.findById(req.params.labOrderId);
    if (!labOrder) return res.status(404).json({ message: 'Lab order not found' });
    if (req.user.role === 'patient' && labOrder.patientId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    if (req.user.role === 'doctor' && labOrder.doctorId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    const updated = await LabOrder.findByIdAndUpdate(req.params.labOrderId, req.body, { new: true, runValidators: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteLabOrder = async (req, res) => {
  try {
    const labOrder = await LabOrder.findById(req.params.labOrderId);
    if (!labOrder) return res.status(404).json({ message: 'Lab order not found' });
    if (req.user.role === 'patient' && labOrder.patientId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    if (req.user.role === 'doctor' && labOrder.doctorId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    await LabOrder.findByIdAndDelete(req.params.labOrderId);
    res.json({ message: 'Lab order deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};