const mongoose = require("mongoose");

const familyMemberSchema = new mongoose.Schema({
    houseId: {
        type: String,
        required: true
    },
    name: String,
    age: Number,
    gender: String,
    aadhaar: {
        type: String,
        unique: true
    },
    relation: String
});

module.exports = mongoose.model("FamilyMember", familyMemberSchema);
