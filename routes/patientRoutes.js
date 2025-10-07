// routes/patientRoutes.js
const express = require('express');
const { body } = require('express-validator');
const patientController = require('../controllers/patientController');
const { protect, roleMiddleware, authorizeOwnAccess } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validationMiddleware');

const router = express.Router();

/**
 * @swagger
 * /patients:
 *   post:
 *     summary: Create patient profile (admin/doctor only)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               dateOfBirth:
 *                 type: string
 *               contactInfo:
 *                 type: string
 *               address:
 *                 type: string
 *     responses:
 *       201:
 *         description: Patient created
 */
router.post('/', protect, roleMiddleware(['admin', 'doctor']), [
  body('name').notEmpty(),
  body('dateOfBirth').isDate(),
  body('contactInfo').notEmpty(),
  body('address').notEmpty(),
], validate, patientController.createPatient);

/**
 * @swagger
 * /patients:
 *   get:
 *     summary: Get all patients (admin only)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of patients
 */
router.get('/', protect, roleMiddleware(['admin']), patientController.getAllPatients);

/**
 * @swagger
 * /patients/{patientId}:
 *   get:
 *     summary: Get single patient
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: patientId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Patient details
 */
router.get('/:patientId', protect, authorizeOwnAccess('patientId'), patientController.getPatient);

router.put('/:patientId', protect, authorizeOwnAccess('patientId'), patientController.updatePatient);

router.delete('/:patientId', protect, roleMiddleware(['admin']), patientController.deletePatient);

module.exports = router;