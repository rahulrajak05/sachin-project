const { User } = require('../models/User');

async function listUsers({ page, limit, search, role, status }, actor) {
  const baseFilter = { isDeleted: false };

  if (actor.role === 'manager') {
    baseFilter.role = { $ne: 'admin' };
  }

  if (role) {
    baseFilter.role = role;
  }

  if (status) {
    baseFilter.status = status;
  }

  if (search) {
    const regex = new RegExp(search, 'i');
    baseFilter.$or = [
      { name: regex },
      { email: regex },
      { username: regex },
    ];
  }

  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    User.find(baseFilter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('createdBy', 'name email role')
      .populate('updatedBy', 'name email role')
      .select('-password'),
    User.countDocuments(baseFilter),
  ]);

  return {
    items,
    total,
    page,
    limit,
    pages: Math.ceil(total / limit) || 1,
  };
}

async function getUserById(userId, actor) {
  const user = await User.findOne({ _id: userId, isDeleted: false })
    .populate('createdBy', 'name email role')
    .populate('updatedBy', 'name email role')
    .select('-password');

  if (!user) {
    return null;
  }

  if (actor.role === 'manager' && user.role === 'admin') {
    return null;
  }

  return user;
}

async function createUser(payload, actorId) {
  const user = await User.create({
    ...payload,
    createdBy: actorId,
    updatedBy: actorId,
  });

  return User.findById(user._id)
    .populate('createdBy', 'name email role')
    .populate('updatedBy', 'name email role')
    .select('-password');
}

async function updateUser(userId, payload, actor) {
  const target = await User.findOne({ _id: userId, isDeleted: false });

  if (!target) {
    return { code: 'NOT_FOUND' };
  }

  if (actor.role === 'manager' && target.role === 'admin') {
    return { code: 'FORBIDDEN' };
  }

  if (actor.role === 'manager' && payload.role) {
    return { code: 'FORBIDDEN' };
  }

  const allowedFields = ['name', 'email', 'username', 'status'];
  if (actor.role === 'admin') {
    allowedFields.push('role');
  }

  for (const field of allowedFields) {
    if (payload[field] !== undefined) {
      target[field] = payload[field];
    }
  }

  target.updatedBy = actor.id;
  await target.save();

  const updated = await User.findById(target._id)
    .populate('createdBy', 'name email role')
    .populate('updatedBy', 'name email role')
    .select('-password');

  return { code: 'OK', user: updated };
}

async function deactivateUser(userId, actorId) {
  const user = await User.findOne({ _id: userId, isDeleted: false });

  if (!user) {
    return null;
  }

  user.status = 'inactive';
  user.isDeleted = true;
  user.updatedBy = actorId;
  await user.save();

  return user;
}

async function getOwnProfile(actorId) {
  return User.findOne({ _id: actorId, isDeleted: false })
    .populate('createdBy', 'name email role')
    .populate('updatedBy', 'name email role')
    .select('-password');
}

async function updateOwnProfile(actorId, payload) {
  const user = await User.findOne({ _id: actorId, isDeleted: false }).select('+password');

  if (!user) {
    return null;
  }

  if (payload.name) {
    user.name = payload.name;
  }

  if (payload.password) {
    user.password = payload.password;
  }

  user.updatedBy = actorId;
  await user.save();

  return User.findById(actorId)
    .populate('createdBy', 'name email role')
    .populate('updatedBy', 'name email role')
    .select('-password');
}

module.exports = {
  listUsers,
  getUserById,
  createUser,
  updateUser,
  deactivateUser,
  getOwnProfile,
  updateOwnProfile,
};
