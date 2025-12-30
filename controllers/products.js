const Item = require('../models/Product')


exports.getproduct = async (req, res) => {
    try {
        const items = await Item.find()
        return res.render('product', { items, msg: "" })
    } catch (error) {
        console.log(error)
    }
}

exports.additem = async (req, res) => {
    try {
        const { item, price } = req.body
        const items = await Item.find()
        if(!item || !price){
            return res.render('product', { items,msg:"enter an item" })
        }
        await Item.create({
            id: Date.now(),
            name: item,
            price,
        })
        
        return res.redirect('/product')
    } catch (error) {
        console.log(error)
    }
}

exports.changeStatus = async (req, res) => {
    try {
        const id = req.params.id
        const item = await Item.findOne({ id: id });
       
        await Item.updateOne(
            { id:id},
            { $set: {available:!item.available }}      
        )
        
        return res.redirect('/product')
    } catch (error) {
        console.log(error)
    }
}

exports.deleteitem = async (req, res) => {
    try {
        const id = req.params.id
       
        await Item.deleteOne({
            id:id
        })
        return res.redirect('/product')
    } catch (error) { 
        console.log(error)
    }
}

