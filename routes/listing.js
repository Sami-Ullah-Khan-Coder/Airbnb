const express = require("express");
const router = express.Router();
const wrapasync = require("../utils/wrapAsync.js");
const {isLogin, isowner} = require("../middleware.js");
const listingController = require ("../controler/listing.js");
const multer = require('multer');
const { storage } = require("../cloudConfig.js");
const upload = multer({storage});

router.route("/")
.get(wrapasync(listingController.index))
.post(isLogin, upload.single('listing[image]'), wrapasync(listingController.newListing));

// new route
router.get("/new",isLogin,(req, res) => {
    res.render("listings/new.ejs");
});

//  edit route
router.get("/:id/edit",isLogin, wrapasync(listingController.editListing));

// Delete route
router.delete("/:id/delete",isLogin,isowner, wrapasync(listingController.deleteListing));

router.route("/:id")
.get( wrapasync(listingController.showListing))
.put(isowner,upload.single("listing[image]"), wrapasync(listingController.updateListing));

module.exports = router;