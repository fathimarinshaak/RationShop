const { default: mongoose } = require("mongoose");

const rationshopSchema = new mongoose.Schema({
    id:{
        type:String
    },
    location:{
        type:String
    },
    items:{
        type:Array
    }

})

module.exports = mongoose.model('rationShop',rationshopSchema)