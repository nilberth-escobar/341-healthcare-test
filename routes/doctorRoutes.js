// routes/doctorRoutes.js
const express = require('express');
const { body } = require('express-validator');
const doctorController = require('../controllers/doctorController');
const { protect, roleMiddleware } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validationMiddleware');

const router = express.Router();

router.post('/', protect, roleMiddleware(['admin']), [
  body('name').notEmpty(),
  body('specialty').notEmpty(),
  body('licenseNumber').notEmpty(),
  body('contactInfo').notEmpty(),
  body('availability').isArray(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
], validate, doctorController.createDoctor);

router.get('/', protect, doctorController.getAllDoctors);

router.get('/:doctorId', protect, doctorController.getDoctor);

router.put('/:doctorId', protect, roleMiddleware(['admin', 'doctor']), doctorController.updateDoctor);

router.delete('/:doctorId', protect, roleMiddleware(['admin']), doctorController.deleteDoctor);

router.get('/availability/:doctorId', protect, doctorController.getDoctorAvailability);

module.exports = router;