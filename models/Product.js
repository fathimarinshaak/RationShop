const { default: mongoose } = require("mongoose");

const productSchema = new mongoose.Schema({
    id:{
        type:String
    },
    name:{
        type:String
    },
    price:{
        type:String
    },
    available:{
        type:Boolean,
        default:true
    }

})

module.exports = mongoose.model('Product',productSchema)