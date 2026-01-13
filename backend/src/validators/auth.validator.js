const { body } = require("express-validator");

exports.registerValidator = [
  body("name").notEmpty(),
  body("email").isEmail(),
  body("mobile").isLength({ min: 10, max: 10 }),
  body("password").isLength({ min: 6 })
];

exports.loginValidator = [
  body("email").isEmail(),
  body("password").notEmpty()
];
