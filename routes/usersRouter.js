const { Router } = require("express");
const router = Router();
const usersControllers = require("../controllers/usersControllers");

router.get("/", usersControllers.userLogList);

router.get("/new", usersControllers.userDisplayList);

router.post("/new", usersControllers.userPostList);

router.get("/delete", usersControllers.databaseDelete);

module.exports = router;
