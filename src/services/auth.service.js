const { auth } = require("../config/auth");

class AuthService {
  async signup(userData, password) {
    return await auth.signup(userData, password);
  }

  async login(email, password) {
    return await auth.loginWithPassword(email, password);
  }

  async refresh(refreshToken) {
    return await auth.refresh(refreshToken);
  }

  async verifyToken(token, type = "access") {
    return await auth.verifyToken(token, type);
  }
}

module.exports = { authService: new AuthService() };
