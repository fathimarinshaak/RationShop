const { default: mongoose } = require("mongoose");

const itemSchema = new mongoose.Schema({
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

module.exports = mongoose.model('item',itemSchema)