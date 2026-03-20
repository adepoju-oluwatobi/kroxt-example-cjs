const { createAuth } = require('kroxt');
const { mongoAdapter } = require('./authAdapter');
require('dotenv').config();

const auth = createAuth({
  adapter: mongoAdapter,
  secret: process.env.JWT_SECRET || 'your-very-secure-secret-key-12345',
  jwt: {
    payload: (user, type) => {
        // Only add extra fields to access token
        if (type === "access") {
          return {
            schoolId: user.schoolId,
            role: user.role
          };
        }
        return {};
    }
  }
});

module.exports = { auth };
