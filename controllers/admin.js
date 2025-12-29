const Item = require('../models/items')

exports.gethome = (req, res) => {
    return res.render('home')
}

exports.getShop = async (req, res) => {
    try {
        const items = await Item.find()
        return res.render('shop', { items,msg:"" })
    } catch (error) {
        console.log(error)
    }

}

exports.additem = async (req, res) => {
    try {
        const { item, price } = req.body
        const items = await Item.find()
        if(!item || !price){
            return res.render('shop', { items,msg:"enter an item" })
        }
        await Item.create({
            id: Date.now(),
            name: item,
            price,
        })
        
        return res.render('shop', { items,msg:"" })
    } catch (error) {
        console.log(error)
    }
}

exports.changeStatus = async (req, res) => {
    try {
        const id = req.params.id
        const {status}= req.body
        console.log(status)
        const selecteditem = await Item.find({id:id})
       
        // await selecteditem.updateOne({
        //     available:(status?false:true)
        // })
        const items = await Item.find()
        return res.render('shop', { items,msg:"" })
    } catch (error) {
        console.log(error)
    }
}

exports.deleteitem = async (req, res) => {
    try {
        const id = req.params.id
        console.log(status)
        const selecteditem = await Item.find({id:id})
       
        // await selecteditem.updateOne({
        //     available:(status?false:true)
        // })
        const items = await Item.find()
        return res.render('shop', { items,msg:"" })
    } catch (error) {
        console.log(error)
    }
}

