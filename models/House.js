const { default: mongoose } = require("mongoose");

const houseSchema = new mongoose.Schema({
    id:{
        type:String
    },
    location:{
        type:String
    },
    housenumber:{
        type:Number
    },
    rationcardnumber:{
        type:String
    },
    rationcardType:{
        type:String
    }
})

module.exports = mongoose.model('house',houseSchema)