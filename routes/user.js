const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const passport = require("passport");
const { saveredirectUrl } = require("../middleware.js");
const userController = require("../controler/user.js")

router.get("/", (req, res) => {
    res.render("user/singup.ejs");
});
router.post("/",(userController.signup));
router.get("/user",(req, res)=>{
    res.render("user/login.ejs");
});
router.post("/user",saveredirectUrl, passport.authenticate("local",{
    failureRedirect: "/login/user",
    failureFlash: true,
}),
userController.successlogin,
);
router.get("/logout",userController.signout);
module.exports = router;