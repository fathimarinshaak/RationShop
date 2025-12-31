const Admin = require("../models/Admin")
const bcryptjs = require('bcryptjs')

exports.adminLoginPage = (req,res)=>{
    return res.render('login',{msg:null})
} 

exports.adminLogin = async (req,res)=>{
    const {email,password} = req.body

    if (!(email && password)){
        return res.render('login',{msg:'email and password required'})
    }

// await Admin.create({
// 		id:Date.now(),
// 		email,
// 		password
// 	})

    const admin = await Admin.findOne({email:email}).select('+password')
    if(!admin){
        return res.render('login',{msg:'Incorrect email or password'})
    }

    const verified = await admin.validatePassword(password)

    if(!verified){
        return res.render('login',{msg:'Incorrect email or password'})
    }

    const admintoken = admin.getjwt()
   
    return res.cookie('admin',admintoken,{httpOnly:true}).redirect('/admin')
} 

exports.adminLogout = (req, res) => {
  res.clearCookie('admin', {
    httpOnly: true
  });
  return res.redirect('/auth/login');
};
