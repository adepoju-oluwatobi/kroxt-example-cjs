const { createAuth } = require('kroxt');
const { createMongoAdapter } = require('kroxt/adapters/mongoose');
const User = require('../models/user.model');
require('dotenv').config();

const authAdapter = createMongoAdapter(User);

const auth = createAuth({
  adapter: authAdapter,
  secret: process.env.JWT_SECRET || 'your-very-secure-secret-key-12345',
  pepper: process.env.JWT_PEPPER || 'your-very-secure-pepper-12345',
  jwt: {
    payload: (user, type) => {
      // Only add extra fields to access token
      if (type === "access") {
        return {
          schoolId: user.schoolId,
          role: user.role,
          age: user.age,
          gender: user.gender
        };
      }
      return {};
    }
  }
});

module.exports = { auth, authAdapter };
