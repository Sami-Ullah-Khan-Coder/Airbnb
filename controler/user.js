const User = require("../models/user");
module.exports.signup =  async (req, res) => {
    try{
        let { username, email, password } = req.body;
        const newUser = new User({ username, email });
        const user = await User.register(newUser, password);
        req.login(user,(err)=>{
            if(err){
                return next(err);
            }
            req.flash("success", "Welcome to Airbnb!!!");
            res.redirect("/listing");
        });
       
    }catch(err){
        req.flash("error", err.message);
        res.redirect("/signup")
    }

};
module.exports.successlogin = async(req,res)=>{
    req.flash("success","Welcome back to Airbnb!");
    let redirectUrl = res.locals.redirectUrl || "/listing"
    res.redirect(redirectUrl);
};
module.exports.signout = (req, res, next)=>{
    req.logout((err)=>{
    if(err){
        next(err);
    }
    req.flash("success", " You are logedOut!!");
    res.redirect("/listing");
});

};