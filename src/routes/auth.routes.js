const express = require("express");
const { authController } = require("../controllers/auth.controller");

const router = express.Router();

router.post("/register", (req, res) => authController.register(req, res));
router.post("/login", (req, res) => authController.login(req, res));
router.post("/refresh", (req, res) => authController.refresh(req, res));
router.get("/me", (req, res) => authController.getMe(req, res));

module.exports = router;
