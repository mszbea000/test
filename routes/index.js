const express = require("express");

module.exports = (container) => {
  const router = express.Router();
  const userController = container.get("userController");

  router.get("/", (req, res) =>
    userController.getUsers(req, res)
  );

  router.post("/", (req, res) =>
    userController.createUser(req, res)
  );

  return router;
};