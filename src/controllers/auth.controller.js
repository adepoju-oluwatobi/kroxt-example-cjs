const { authService } = require("../services/auth.service");
const { mongoAdapter } = require("../config/authAdapter");

class AuthController {
  async register(req, res) {
    try {
      const { name, email, password, ...extraFields } = req.body;
      const result = await authService.signup({ name, email, ...extraFields }, password);

      // Set secure cookies
      res.cookie("refresh_token", result.refreshToken, { httpOnly: true, secure: true, sameSite: "strict" });

      res.status(201).json({
        message: "User registered successfully",
        user: result.user,
        accessToken: result.accessToken
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const result = await authService.login(email, password);

      res.cookie("refresh_token", result.refreshToken, { httpOnly: true, secure: true, sameSite: "strict" });

      res.json({
        message: "Login successful",
        user: result.user,
        accessToken: result.accessToken
      });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }

  async refresh(req, res) {
    try {
      const refreshToken = req.cookies?.refresh_token || req.body.refreshToken;
      if (!refreshToken) throw new Error("Refresh token missing");

      const { accessToken } = await authService.refresh(refreshToken);
      res.json({ accessToken });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }

  async getMe(req, res) {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token) throw new Error("Unauthorized");

      const payload = await authService.verifyToken(token, "access");
      if (!payload) throw new Error("Invalid or expired access token");

      console.log("Decoded JWT Payload:", payload);

      const user = await mongoAdapter.findUserById(payload.sub);
      if (!user) throw new Error("User not found");

      res.json({ user });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }
}

module.exports = { authController: new AuthController() };
