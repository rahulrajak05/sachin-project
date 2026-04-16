const express = require('express');
const validateRequest = require('../middlewares/validateRequest');
const auth = require('../middlewares/auth');
const authController = require('../controllers/authController');
const { loginValidator, registerValidator } = require('../validators/authValidators');

const router = express.Router();

router.post('/register', registerValidator, validateRequest, authController.register);
router.post('/login', loginValidator, validateRequest, authController.login);
router.post('/refresh', authController.refresh);
router.get('/me', auth, authController.me);

module.exports = router;
