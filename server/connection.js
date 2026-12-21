const mongoose = require("mongoose")


async function connectToDB(url){
    try {
        mongoose.connect(url).then(console.log("Connected to DB"));
    } catch (error) {
        console.error(`Database connection error: ${error}`);
        
    }
}

module.exports = {connectToDB}