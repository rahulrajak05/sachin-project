const express = require('express');
const auth = require('../middlewares/auth');
const authorize = require('../middlewares/authorize');
const validateRequest = require('../middlewares/validateRequest');
const userController = require('../controllers/userController');
const {
  mongoIdValidator,
  listUsersValidator,
  createUserValidator,
  updateUserValidator,
  updateOwnProfileValidator,
} = require('../validators/userValidators');

const router = express.Router();

router.use(auth);

router.get('/me', userController.getMyProfile);
router.patch('/me', updateOwnProfileValidator, validateRequest, userController.updateMyProfile);

router.get('/', authorize('admin', 'manager'), listUsersValidator, validateRequest, userController.getUsers);
router.get('/:id', authorize('admin', 'manager'), mongoIdValidator, validateRequest, userController.getUserById);
router.post('/', authorize('admin'), createUserValidator, validateRequest, userController.createUser);
router.patch('/:id', authorize('admin', 'manager'), updateUserValidator, validateRequest, userController.updateUser);
router.delete('/:id', authorize('admin'), mongoIdValidator, validateRequest, userController.deleteUser);

module.exports = router;
