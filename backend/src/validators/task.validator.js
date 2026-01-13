const { body } = require("express-validator");

exports.createTaskValidator = [
  body("title").notEmpty(),
  body("status").optional().isIn(["pending", "in-progress", "completed"])
];

exports.updateTaskValidator = [
  body("title").optional().notEmpty(),
  body("status").optional().isIn(["pending", "in-progress", "completed"])
];
