// controllers/doctorController.js
const Doctor = require('../models/doctorModel');
const User = require('../models/userModel');
const bcrypt = require('bcrypt');

exports.createDoctor = async (req, res) => {
  const { name, specialty, licenseNumber, contactInfo, availability, email, password } = req.body;

  try {
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashedPassword, role: 'doctor' });
    const doctor = await Doctor.create({ name, specialty, licenseNumber, contactInfo, availability: availability || [] });
    user.profileId = doctor._id;
    await user.save();
    res.status(201).json(doctor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({});
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.doctorId);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.doctorId, req.body, { new: true, runValidators: true });
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doctor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.doctorId);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json({ message: 'Doctor deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDoctorAvailability = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.doctorId, 'availability');
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doctor.availability);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};