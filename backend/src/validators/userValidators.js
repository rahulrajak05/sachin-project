const { body, param, query } = require('express-validator');
const { USER_ROLES, USER_STATUSES } = require('../models/User');

const mongoIdValidator = [
  param('id').isMongoId().withMessage('Invalid user ID'),
];

const listUsersValidator = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('page must be a positive integer')
    .toInt(),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('limit must be between 1 and 100')
    .toInt(),
  query('search').optional().trim(),
  query('role')
    .optional()
    .isIn(USER_ROLES)
    .withMessage(`role must be one of: ${USER_ROLES.join(', ')}`),
  query('status')
    .optional()
    .isIn(USER_STATUSES)
    .withMessage(`status must be one of: ${USER_STATUSES.join(', ')}`),
];

const createUserValidator = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 60 })
    .withMessage('Name must be between 2 and 60 characters'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Valid email is required')
    .normalizeEmail(),
  body('username')
    .optional()
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_.-]+$/)
    .withMessage('Username can contain letters, numbers, _, ., - only'),
  body('role')
    .optional()
    .isIn(USER_ROLES)
    .withMessage(`role must be one of: ${USER_ROLES.join(', ')}`),
  body('status')
    .optional()
    .isIn(USER_STATUSES)
    .withMessage(`status must be one of: ${USER_STATUSES.join(', ')}`),
  body('password')
    .optional()
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters'),
  body('autoGeneratePassword')
    .optional()
    .isBoolean()
    .withMessage('autoGeneratePassword must be a boolean'),
];

const updateUserValidator = [
  ...mongoIdValidator,
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 60 })
    .withMessage('Name must be between 2 and 60 characters'),
  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Valid email is required')
    .normalizeEmail(),
  body('username')
    .optional()
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_.-]+$/)
    .withMessage('Username can contain letters, numbers, _, ., - only'),
  body('role')
    .optional()
    .isIn(USER_ROLES)
    .withMessage(`role must be one of: ${USER_ROLES.join(', ')}`),
  body('status')
    .optional()
    .isIn(USER_STATUSES)
    .withMessage(`status must be one of: ${USER_STATUSES.join(', ')}`),
];

const updateOwnProfileValidator = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 60 })
    .withMessage('Name must be between 2 and 60 characters'),
  body('password')
    .optional()
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters'),
];

module.exports = {
  mongoIdValidator,
  listUsersValidator,
  createUserValidator,
  updateUserValidator,
  updateOwnProfileValidator,
};
