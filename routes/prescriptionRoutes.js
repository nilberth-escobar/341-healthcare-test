// routes/prescriptionRoutes.js
const express = require('express');
const { body } = require('express-validator');
const prescriptionController = require('../controllers/prescriptionController');
const { protect, roleMiddleware, authorizeOwnAccess } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validationMiddleware');

const router = express.Router();

router.post('/', protect, roleMiddleware(['doctor']), [
  body('patientId').notEmpty(),
  body('medicationDetails').isArray(),
], validate, prescriptionController.createPrescription);

router.get('/patient/:patientId', protect, authorizeOwnAccess('patientId'), prescriptionController.getPatientPrescriptions);

router.get('/:prescriptionId', protect, prescriptionController.getPrescription);

router.put('/:prescriptionId', protect, prescriptionController.updatePrescription);

router.delete('/:prescriptionId', protect, prescriptionController.deletePrescription);

module.exports = router;