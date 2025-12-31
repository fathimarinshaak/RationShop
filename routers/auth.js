const express = require('express');
const { adminLoginPage, adminLogin, adminLogout } = require('../controllers/auth');
const router = express.Router();

router
    .route('/login')
    .get(adminLoginPage)
    .post(adminLogin)

router
    .route('/logout')
    .get(adminLogout)

module.exports = router;