const express = require('express');
const router = express.router;
const {registerUser, loginUser, verifyOtp} = require('../controllers/authContollers');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/verify-otp', verifyOtp);

module.exports = router;