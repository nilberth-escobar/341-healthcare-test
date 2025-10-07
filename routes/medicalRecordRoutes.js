// routes/medicalRecordRoutes.js
const express = require('express');
const { body } = require('express-validator');
const medicalRecordController = require('../controllers/medicalRecordController');
const { protect, roleMiddleware, authorizeOwnAccess } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validationMiddleware');

const router = express.Router();

router.post('/', protect, roleMiddleware(['doctor']), [
  body('patientId').notEmpty(),
  body('visitDate').isDate(),
], validate, medicalRecordController.createMedicalRecord);

router.get('/patient/:patientId', protect, authorizeOwnAccess('patientId'), medicalRecordController.getPatientMedicalRecords);

router.get('/:recordId', protect, medicalRecordController.getMedicalRecord);

router.put('/:recordId', protect, medicalRecordController.updateMedicalRecord);

router.delete('/:recordId', protect, roleMiddleware(['admin']), medicalRecordController.deleteMedicalRecord);

module.exports = router;