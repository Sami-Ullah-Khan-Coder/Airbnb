const Listing = require("../models/listing");
module.exports.index = async (req, res) => {
    const allList = await Listing.find({});
    res.render("listings/index.ejs", { allList });

};
module.exports.newListing = async (req, res,next ) => {
    // let {title,description,image,price,location,country} = req.body ;
    const url = req.file.path;
    const filename = req.file.filename;
    let newlisting = new Listing(req.body.listing);
    newlisting.owner = req.user._id;
    newlisting.image = {url, filename};
    await newlisting.save();
    req.flash("success", "New listing created successfully");
    res.redirect("/listing");
};

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({path:"review",populate:{path:"author",}}).populate("owner");
    if (!listing) {
        req.flash("error", "Your listing does not exit!");
        res.redirect("/listing");
    }
        res.render("listings/show.ejs", { listing });
};
module.exports.editListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    req.flash("success", "Listing edit successfully");
    if (!listing) {
        req.flash("error", "Your listing does not exit!");
        res.redirect("/listing");
    }
    let orignalimage = listing.image.url;
    orignalimage.replace("/upload","/upload/w_250");
    res.render("listings/edit.ejs", { listing , orignalimage });
};
module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
   const listing =  await Listing.findByIdAndUpdate(id, { ...req.body.listing });
   if(typeof req.file !=="undefined"){
    const url = req.file.path;
    const pathname = req.file.pathname;

    listing.image = {url,pathname};
    await listing.save();
   }
    req.flash("success", "Listing update successfully");

    res.redirect(`/listing/${id}`);
};

module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted successfully");

    res.redirect("/listing")
};