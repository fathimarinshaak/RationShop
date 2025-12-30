const { deleteitem, additem, changeStatus, getproduct } = require('../controllers/products')

const router = require('express').Router()

router
    .route('/')
    .get(getproduct)

router
    .route('/add')
    .post(additem)

router
    .route('/changeStatus/:id')
    .post(changeStatus)

router
    .route('/delete/:id')
    .post(deleteitem)

module.exports = router