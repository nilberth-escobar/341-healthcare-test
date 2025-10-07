// routes/labOrderRoutes.js
const express = require('express');
const { body } = require('express-validator');
const labOrderController = require('../controllers/labOrderController');
const { protect, roleMiddleware, authorizeOwnAccess } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validationMiddleware');

const router = express.Router();

router.post('/', protect, roleMiddleware(['doctor']), [
  body('patientId').notEmpty(),
  body('testsRequested').isArray(),
], validate, labOrderController.createLabOrder);

router.get('/patient/:patientId', protect, authorizeOwnAccess('patientId'), labOrderController.getPatientLabOrders);

router.get('/:labOrderId', protect, labOrderController.getLabOrder);

router.put('/:labOrderId', protect, labOrderController.updateLabOrder);

router.delete('/:labOrderId', protect, labOrderController.deleteLabOrder);

module.exports = router;