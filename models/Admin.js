const { default: mongoose } = require("mongoose");
const bcryptjs = require('bcryptjs')
const jwt = require('jsonwebtoken')

const adminSchema = new mongoose.Schema({
    id:{
        type:String
    },
    email:{
        type:String,
        unique:true
    },
    password:{
        type:String
    }
})

adminSchema.pre('save', async function () {
	if (!this.isModified('password')) return; 
	const salt = await bcryptjs.genSalt(10);
	this.password = await bcryptjs.hash(this.password, salt);
});

adminSchema.methods.validatePassword = async function (adminpassword){
    return await bcryptjs.compare(adminpassword,this.password)
}

adminSchema.methods.getjwt = function(){
    const token = jwt.sign({
        email:this.email,
        password:this.password
    },process.env.JWT_SECRET)
    return token
}

module.exports = mongoose.model('Admin',adminSchema)