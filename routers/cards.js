const { getcard, addcard, postaddcard, editcard, posteditcard, deletecard, viewcarddetails } = require('../controllers/cards')

const router = require('express').Router()

router
    .route('/')
    .get(getcard)


router
    .route('/add')
    .get(addcard)
    .post(postaddcard)


router
    .route('/edit/:cardno')
    .get(editcard)
    .post(posteditcard)

router
    .route('/delete/:cardNumber')
    .get(deletecard)

router
    .route('/view/:cardNumber')
    .get(viewcarddetails)

module.exports = router