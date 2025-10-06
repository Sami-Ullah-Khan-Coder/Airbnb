const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const reviewSchema = new Schema({
    rating:{
        type:Number,
        min:1, 
        max:5,
    },
    commit:{
        type:String,
      
    },
    CreatedAt:{
        type: Date,
        default: Date.now()
    },
    author:{
        type:Schema.Types.ObjectId,
        ref: "User"
    }
});
const reviews = mongoose.model("review", reviewSchema);
module.exports = reviews;