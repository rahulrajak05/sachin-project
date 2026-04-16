const { User } = require('../models/User');
const userService = require('../services/userService');

function randomPassword(length = 12) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*';
  let output = '';

  for (let i = 0; i < length; i += 1) {
    output += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return output;
}

async function getUsers(req, res, next) {
  try {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);
    const search = req.query.search || '';
    const role = req.query.role;
    const status = req.query.status;

    const result = await userService.listUsers(
      { page, limit, search, role, status },
      req.user
    );

    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
}

async function getUserById(req, res, next) {
  try {
    const user = await userService.getUserById(req.params.id, req.user);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ user });
  } catch (error) {
    return next(error);
  }
}

async function createUser(req, res, next) {
  try {
    const { name, email, username, role, status, password, autoGeneratePassword } = req.body;

    const generatedPassword = autoGeneratePassword ? randomPassword(12) : null;
    const finalPassword = password || generatedPassword;

    if (!finalPassword) {
      return res
        .status(400)
        .json({ message: 'Either password or autoGeneratePassword=true is required' });
    }

    const normalizedEmail = email.toLowerCase();
    const normalizedUsername = username ? username.toLowerCase() : normalizedEmail.split('@')[0];

    const existing = await User.findOne({
      $or: [{ email: normalizedEmail }, { username: normalizedUsername }],
    });

    if (existing) {
      return res.status(409).json({ message: 'Email or username already exists' });
    }

    const user = await userService.createUser(
      {
        name,
        email: normalizedEmail,
        username: normalizedUsername,
        role: role || 'user',
        status: status || 'active',
        password: finalPassword,
      },
      req.user.id
    );

    return res.status(201).json({
      message: 'User created successfully',
      user,
      ...(generatedPassword ? { temporaryPassword: generatedPassword } : {}),
    });
  } catch (error) {
    return next(error);
  }
}

async function updateUser(req, res, next) {
  try {
    const outcome = await userService.updateUser(req.params.id, req.body, req.user);

    if (outcome.code === 'NOT_FOUND') {
      return res.status(404).json({ message: 'User not found' });
    }

    if (outcome.code === 'FORBIDDEN') {
      return res.status(403).json({ message: 'You are not allowed to update this user' });
    }

    return res.status(200).json({
      message: 'User updated successfully',
      user: outcome.user,
    });
  } catch (error) {
    return next(error);
  }
}

async function deleteUser(req, res, next) {
  try {
    if (req.user.id === req.params.id) {
      return res.status(400).json({ message: 'You cannot deactivate your own account' });
    }

    const deleted = await userService.deactivateUser(req.params.id, req.user.id);

    if (!deleted) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ message: 'User deactivated successfully' });
  } catch (error) {
    return next(error);
  }
}

async function getMyProfile(req, res, next) {
  try {
    const user = await userService.getOwnProfile(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    return res.status(200).json({ user });
  } catch (error) {
    return next(error);
  }
}

async function updateMyProfile(req, res, next) {
  try {
    if (req.body.role || req.body.status || req.body.email) {
      return res.status(403).json({ message: 'You cannot update role, status, or email from this endpoint' });
    }

    const user = await userService.updateOwnProfile(req.user.id, req.body);

    if (!user) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    return res.status(200).json({
      message: 'Profile updated successfully',
      user,
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getMyProfile,
  updateMyProfile,
};
