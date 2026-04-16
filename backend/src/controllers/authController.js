const { User } = require('../models/User');
const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} = require('../utils/jwt');

function sanitizeUser(user) {
  return user.toSafeObject ? user.toSafeObject() : user;
}

async function register(req, res, next) {
  try {
    const { name, email, username, password } = req.body;

    const existing = await User.findOne({
      $or: [
        { email: email.toLowerCase() },
        ...(username ? [{ username: username.toLowerCase() }] : []),
      ],
    });

    if (existing) {
      return res.status(409).json({ message: 'Email or username already exists' });
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      username: username?.toLowerCase(),
      password,
      role: 'user',
      status: 'active',
    });

    const created = await User.findById(user._id).select('-password');

    return res.status(201).json({
      message: 'User registered successfully',
      user: sanitizeUser(created),
    });
  } catch (error) {
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const { identifier, password } = req.body;
    const normalized = identifier.trim().toLowerCase();

    const user = await User.findOne({
      isDeleted: false,
      $or: [{ email: normalized }, { username: normalized }],
    }).select('+password');

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (user.status !== 'active') {
      return res.status(403).json({ message: 'Account is inactive' });
    }

    const matches = await user.comparePassword(password);
    if (!matches) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    const safeUser = await User.findById(user._id)
      .populate('createdBy', 'name email role')
      .populate('updatedBy', 'name email role')
      .select('-password');

    return res.status(200).json({
      message: 'Login successful',
      accessToken,
      refreshToken,
      user: sanitizeUser(safeUser),
    });
  } catch (error) {
    return next(error);
  }
}

async function refresh(req, res, next) {
  try {
    const token = req.body.refreshToken || req.cookies?.refreshToken;

    if (!token) {
      return res.status(401).json({ message: 'Refresh token is required' });
    }

    const decoded = verifyRefreshToken(token);

    if (decoded.type !== 'refresh') {
      return res.status(401).json({ message: 'Invalid refresh token type' });
    }

    const user = await User.findOne({ _id: decoded.sub, isDeleted: false }).select('-password');
    if (!user || user.status !== 'active') {
      return res.status(401).json({ message: 'Invalid refresh token user' });
    }

    const accessToken = generateAccessToken(user);

    return res.status(200).json({ accessToken });
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired refresh token' });
  }
}

async function me(req, res, next) {
  try {
    const user = await User.findOne({ _id: req.user.id, isDeleted: false })
      .populate('createdBy', 'name email role')
      .populate('updatedBy', 'name email role')
      .select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ user: sanitizeUser(user) });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  register,
  login,
  refresh,
  me,
};
