const mongoose = require("mongoose");

const rationShopSchema = new mongoose.Schema({
    shopId: {
        type: String,
        unique: true,
        required: true
    },
    shopName: String,
    location: String,
    shopkeeperName: String,
    contact: String
});

module.exports = mongoose.model("RationShop", rationShopSchema);
