const express = require("express");
const router = express.Router();
const userController = require("../controllers/studentControllers");

router.get("/", userController.getusers);
router.get("/:id", userController.getuser);
router.post("/", userController.createUser);
router.put("/:id", userController.updateuser);
router.delete("/:id", userController.deleteuser);

module.exports = router;
