const jwt = require('jsonwebtoken');

const accessSecret = process.env.ACCESS_TOKEN_SECRET || process.env.JWT_SECRET;
const refreshSecret = process.env.REFRESH_TOKEN_SECRET || process.env.JWT_SECRET;

if (!accessSecret || !refreshSecret) {
  throw new Error('JWT secrets are not configured. Set ACCESS_TOKEN_SECRET/REFRESH_TOKEN_SECRET or JWT_SECRET.');
}

function generateAccessToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), role: user.role },
    accessSecret,
    { expiresIn: process.env.ACCESS_TOKEN_TTL || '15m' }
  );
}

function generateRefreshToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), role: user.role, type: 'refresh' },
    refreshSecret,
    { expiresIn: process.env.REFRESH_TOKEN_TTL || '7d' }
  );
}

function verifyAccessToken(token) {
  return jwt.verify(token, accessSecret);
}

function verifyRefreshToken(token) {
  return jwt.verify(token, refreshSecret);
}

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};
