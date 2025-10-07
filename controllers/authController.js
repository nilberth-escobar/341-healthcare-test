// controllers/authController.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/userModel');
const Patient = require('../models/patientModel');
const Doctor = require('../models/doctorModel');

exports.register = async (req, res) => {
  const { email, password, role, name, dateOfBirth, address, contactInfo, specialty, licenseNumber, availability } = req.body;

  try {
    let profile = null;
    if (role === 'patient') {
      profile = await Patient.create({ name, dateOfBirth: new Date(dateOfBirth), contactInfo, address, medicalHistory: [] });
    } else if (role === 'doctor') {
      profile = await Doctor.create({ name, specialty, licenseNumber, contactInfo, availability: availability || [] });
    } else if (role === 'admin') {
      // no profile
    } else {
      return res.status(400).json({ message: 'Invalid role' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      email,
      password: hashedPassword,
      role,
      profileId: profile ? profile._id : null,
    });

    res.status(201).json({ message: 'User registered', userId: user._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const accessToken = jwt.sign({ id: user._id, role: user.role, profileId: user.profileId }, process.env.JWT_SECRET, { expiresIn: '15m' });
    const refreshToken = crypto.randomBytes(32).toString('hex');
    user.refreshToken = refreshToken;
    await user.save();

    const profileName = await getProfileName(user);
    res.json({ accessToken, refreshToken, user: { id: user._id, role: user.role, name: profileName } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

async function getProfileName(user) {
  if (user.role === 'patient') {
    const profile = await Patient.findById(user.profileId);
    return profile ? profile.name : null;
  } else if (user.role === 'doctor') {
    const profile = await Doctor.findById(user.profileId);
    return profile ? profile.name : null;
  }
  return 'Admin';
}

exports.refresh = async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ message: 'Refresh token required' });

  try {
    const user = await User.findOne({ refreshToken });
    if (!user) return res.status(403).json({ message: 'Invalid refresh token' });

    const accessToken = jwt.sign({ id: user._id, role: user.role, profileId: user.profileId }, process.env.JWT_SECRET, { expiresIn: '15m' });
    const newRefreshToken = crypto.randomBytes(32).toString('hex');
    user.refreshToken = newRefreshToken;
    await user.save();

    res.json({ accessToken, refreshToken: newRefreshToken });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.logout = async (req, res) => {
  try {
    req.user.refreshToken = null;
    await req.user.save();
    res.json({ message: 'Logged out' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};