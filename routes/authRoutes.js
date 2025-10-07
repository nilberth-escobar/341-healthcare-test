// routes/authRoutes.js
const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const { validate } = require('../middlewares/validationMiddleware');

const router = express.Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Create user account with role
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               role:
 *                 type: string
 *               name:
 *                 type: string
 *               dateOfBirth:
 *                 type: string
 *               address:
 *                 type: string
 *               contactInfo:
 *                 type: string
 *               specialty:
 *                 type: string
 *               licenseNumber:
 *                 type: string
 *               availability:
 *                 type: array
 *                 items:
 *                   type: object
 *     responses:
 *       201:
 *         description: User registered
 */
router.post('/register', [
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('role').isIn(['admin', 'doctor', 'patient']),
], validate, authController.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login and get JWT
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post('/login', [
  body('email').isEmail(),
  body('password').exists(),
], validate, authController.login);

router.post('/refresh', authController.refresh);

router.post('/logout', passport.authenticate('jwt', { session: false }), authController.logout);

router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));

router.get('/github/callback', passport.authenticate('github', { failureRedirect: '/auth/login' }), (req, res) => {
  const accessToken = jwt.sign({ id: req.user._id, role: req.user.role, profileId: req.user.profileId }, process.env.JWT_SECRET, { expiresIn: '15m' });
  res.json({ accessToken });
});

module.exports = router;