const User = require('../models/user.model');

const mongoAdapter = {
  async createUser(data) {
    const user = await User.create(data);
    const obj = user.toObject();
    return { ...obj, id: obj._id.toString() };
  },

  async findUserByEmail(email) {
    const user = await User.findOne({ email });
    if (!user) return null;
    const obj = user.toObject();
    return { ...obj, id: obj._id.toString() };
  },

  async findUserById(id) {
    const user = await User.findById(id);
    if (!user) return null;
    const obj = user.toObject();
    return { ...obj, id: obj._id.toString() };
  },

  async linkOAuthAccount(userId, provider, providerId) {
    await User.findByIdAndUpdate(userId, {
      oauthProvider: provider,
      oauthId: providerId
    });
  }
};

module.exports = { mongoAdapter };
