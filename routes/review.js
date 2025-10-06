const express = require("express");
const router = express.Router({mergeParams:true});
const Listing = require("../models/listing.js");
const reviews = require("../models/review.js");
const wrapasync = require("../utils/wrapAsync.js");
const { isLogin } = require("../middleware.js");
const listingReview = require("../controler/review.js");



router.post("/",isLogin,(listingReview.createReview));
    
    router.delete("/:reviewId",(listingReview.dostroyReview));
    module.exports = router;