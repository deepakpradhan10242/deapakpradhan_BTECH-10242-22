const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const controller = require("../controllers/task.controller");
const {
  createTaskValidator,
  updateTaskValidator
} = require("../validators/task.validator");

router.post("/", auth, createTaskValidator, controller.createTask);
router.get("/", auth, controller.getTasks);
router.get("/:id", auth, controller.getTaskById);
router.put("/:id", auth, updateTaskValidator, controller.updateTask);
router.delete("/:id", auth, controller.deleteTask);

module.exports = router;
