const express = require("express");
const { handleSignUp, handleLogin } = require('../controllers/users');

const router = express.Router();

router.get('/signup', (req, res) => {
    res.render('signup');
});

router.post('/', handleSignUp);

router.post('/login', handleLogin);

module.exports = router;