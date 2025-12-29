const { default: mongoose } = require("mongoose");

const adminSchema = new mongoose.Schema({
    id:{
        type:String
    },
    name:{
        type:String,
        default:'Admin',
        unique:true
    },
    password:{
        type:String
    }
})

module.exports = mongoose.model('rationShop',rationshopSchema)