const { gethome, getShop, additem, changeStatus, deleteitem } = require('../controllers/admin')

const router = require('express').Router()

router
    .route('/')
    .get(gethome)

router
    .route('/shop')
    .get(getShop)

router
    .route('/additem')
    .post(additem)

router
    .route('/changeStatus/:id')
    .post(changeStatus)

router
    .route('/deleteitem/:id')
    .post(deleteitem)

module.exports = router