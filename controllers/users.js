const User = require('../models/users');
const {setUser, getUser} = require('../service/authentication');

async function handleSignUp(req, res) {
    if (!req.body) return res.json({ error: 404, errorMessage: 'Body not Found'})
    const { name, email, password } = req.body;

    await User.create({
        name,
        email,
        password,
    });
    return res.render("home");
}

async function handleLogin(req, res) {
    if (!req.body) return res.json({ error: 404, errorMessage: 'Body not Found'});
    const { email, password } = req.body;

    const user = await User.findOne({email, password});

    if (!user) return res.json({ error: 404, errorMessage: 'Wrong Username or Password'});

    // return res.render("home");
    const token = setUser(user);
    return res.json({
        success: true,
        user: user,
        token: token,
    })
}

module.exports = { handleSignUp, handleLogin };