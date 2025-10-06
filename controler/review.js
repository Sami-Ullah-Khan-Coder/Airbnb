const Listing = require("../models/listing");
const reviews = require("../models/review")

module.exports.createReview = async(req,res)=>{
    let listing =await Listing.findById(req.params.id);
    let newReview = reviews(req.body.review);
    newReview.author = req.user._id;
    listing.review.push(newReview);
    await newReview.save();
    await listing.save();
    req.flash("success","Review created successfully");
    res.redirect(`/listing/${listing._id}`);
    };

module.exports.dostroyReview = async (req, res)=>{
    let {id ,  reviewId} = req.params;
    await Listing.findByIdAndUpdate(id, {$pull: {review: reviewId}});
    await reviews.findByIdAndDelete(reviewId);
    req.flash("success","Review deleted successfully");
    res.redirect(`/listing/${id}`)
};