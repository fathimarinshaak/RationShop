const mongoose = require("mongoose");

const rationCardSchema = new mongoose.Schema({
    cardNumber: {
        type: String,
        unique: true,
        required: true
    },
    familyhead: String,
    house: {
        houseId: {
            type: String,
            unique: true,
            required: true
        },
        address: {
            area: String,
            district: String,
            state: String,
            pincode: String
        },
        income: {
            type: Number,
            required: true
        },
        members:[ {
            name: String,
            age: Number,
            gender: String,
            aadhaar: {
                type: String,
                unique: true
            },
            relation: String,
            status: {
                type: String,
                enum: ["Student", "Working", "Unemployed", "Retired", "Other"],
                required: true
            },

            isHead: {
                type: Boolean,
                default: false
            }
        }]
    },
    cardType: {
        type: String,
        enum: ["APL", "BPL", "AAY"],
        required: true
    },

});

module.exports = mongoose.model("RationCard", rationCardSchema);
