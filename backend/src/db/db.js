const mongoose = require('mongoose');

function connectDB(){
    mongoose.connect("mongodb://localhost:27017/quick-bite")
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch(() => {
        console.log("Mongodb connectin error" , err);
    })
}

module.exports = connectDB;