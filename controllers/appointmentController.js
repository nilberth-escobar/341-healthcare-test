// controllers/appointmentController.js
const Appointment = require('../models/appointmentModel');

exports.createAppointment = async (req, res) => {
  const { doctorId, patientId, dateTime, notes } = req.body;

  try {
    if (req.user.role === 'patient' && patientId !== req.user.profileId.toString()) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const appointment = await Appointment.create({ doctorId, patientId, dateTime: new Date(dateTime), notes, status: 'scheduled' });
    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAppointments = async (req, res) => {
  try {
    let filter = {};
    if (req.user.role === 'patient') filter.patientId = req.user.profileId;
    if (req.user.role === 'doctor') filter.doctorId = req.user.profileId;
    const appointments = await Appointment.find(filter).populate('doctorId', 'name').populate('patientId', 'name');
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.appointmentId).populate('doctorId', 'name').populate('patientId', 'name');
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    if (req.user.role === 'patient' && appointment.patientId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    if (req.user.role === 'doctor' && appointment.doctorId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.appointmentId);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    if (req.user.role === 'patient' && appointment.patientId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    if (req.user.role === 'doctor' && appointment.doctorId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    const updated = await Appointment.findByIdAndUpdate(req.params.appointmentId, req.body, { new: true, runValidators: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.appointmentId);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    if (req.user.role === 'patient' && appointment.patientId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    if (req.user.role === 'doctor' && appointment.doctorId.toString() !== req.user.profileId.toString()) return res.status(403).json({ message: 'Forbidden' });
    await Appointment.findByIdAndDelete(req.params.appointmentId);
    res.json({ message: 'Appointment deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchAppointments = async (req, res) => {
  const { date, status } = req.query;
  try {
    let filter = {};
    if (date) filter.dateTime = { $gte: new Date(date) };
    if (status) filter.status = status;
    if (req.user.role === 'patient') filter.patientId = req.user.profileId;
    if (req.user.role === 'doctor') filter.doctorId = req.user.profileId;
    const appointments = await Appointment.find(filter);
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};