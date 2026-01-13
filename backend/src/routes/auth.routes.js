const express = require("express");
const router = express.Router();
const controller = require("../controllers/auth.controller");
const {
  registerValidator,
  loginValidator
} = require("../validators/auth.validator");

router.post("/register", registerValidator, controller.register);
router.post("/login", loginValidator, controller.login);
router.post("/logout", (req, res) => {
  res.json({ message: "Logged out successfully" });
});

module.exports = router;
