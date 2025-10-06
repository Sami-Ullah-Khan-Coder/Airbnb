const Listing = require("./models/listing");

module.exports.isLogin = (req, res, next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","You must be logedIn!!!");
        return res.redirect("/login/user");
    }
    next();
};

module.exports.saveredirectUrl = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

module.exports.isowner =async (req, res, next)=>{
    let { id } = req.params;
    let listing =await Listing.findById(id);
    if(!listing.owner.equals(res.locals.curruser._id)){
        req.flash("error","You are not owner of this listing!!!");
       return res.redirect(`/listing/${id}`);

    }
    next();
}