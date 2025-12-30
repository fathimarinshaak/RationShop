const Item = require('../models/Product')
const RationShop = require('../models/rationshop')

exports.gethome = async (req, res) => {
    try {
        const shop = await RationShop.findOne()
        return res.render('home', { shop })
    } catch (error) {
        console.log(error)
    }
}


exports.editShop = async (req, res) => {
    try {
        const {id}=req.params
        const shop = await RationShop.findOne({shopId:id})
        return res.render('editshop',{shop})
    } catch (error) {
        console.log(error)
    }
}

exports.posteditShop = async (req, res) => {
    try {
        const {id}=req.params
        const {shopName,location,shopkeeperName,contact} = req.body
        await RationShop.updateOne(
            {shopId:id},
            {$set:{
            shopName,
            location,
            shopkeeperName,
            contact
            }
        })
        return res.redirect('/admin')
    } catch (error) {
        console.log(error)
    }

}

