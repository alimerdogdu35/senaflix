const express = require("express");
const router = express.Router();
const usersController=require("../controllers/users.controller");


router.post("/login",usersController.loginPost);

router.post("/register",usersController.registerPost);

module.exports=router;