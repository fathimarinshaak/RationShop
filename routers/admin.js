const { gethome, getShop, editShop, posteditShop, getproduct } = require('../controllers/admin')

const router = require('express').Router()

router
    .route('/')
    .get(gethome)


router
    .route('/editshop/:id')
    .get(editShop)
    .post(posteditShop)



module.exports = router