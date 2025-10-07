// routes/appointmentRoutes.js
const express = require('express');
const { body } = require('express-validator');
const appointmentController = require('../controllers/appointmentController');
const { protect } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validationMiddleware');

const router = express.Router();

router.post('/', protect, [
  body('doctorId').notEmpty(),
  body('patientId').notEmpty(),
  body('dateTime').isISO8601(),
], validate, appointmentController.createAppointment);

router.get('/', protect, appointmentController.getAppointments);

router.get('/:appointmentId', protect, appointmentController.getAppointment);

router.put('/:appointmentId', protect, appointmentController.updateAppointment);

router.delete('/:appointmentId', protect, appointmentController.deleteAppointment);

router.get('/search', protect, appointmentController.searchAppointments);

module.exports = router;