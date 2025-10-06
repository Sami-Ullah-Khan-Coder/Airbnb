const mongoose = require("mongoose");
const initdata = require("./initdata");
const Listing = require("../models/listing");


const data_connect = "mongodb://127.0.0.1:27017/airbnb";

main()
    .then(() => {
        console.log("connect to database successfully");
    })
    .catch((err) => {
        console.log(err);
    });
async function main() {
    await mongoose.connect(data_connect);
}
const initdb = async ()=>{
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj)=>({...obj, owner: "68c0f4645ba45335b811be01" }));
    await Listing.insertMany(initdata.data);
};
initdb();
