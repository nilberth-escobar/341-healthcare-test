// models/userModel.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, required: true, enum: ['admin', 'doctor', 'patient'] },
  profileId: { type: mongoose.Schema.Types.ObjectId },
  refreshToken: { type: String },
});

module.exports = mongoose.model('User', userSchema);