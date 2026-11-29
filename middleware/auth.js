const { getUser } = require('../service/authentication');

async function authorizeUser(req, res, next) {
    const token = req.get('Authorization');

    console.log('auth middleware called ')
    if (!token) {
        return res.status(401).json({
            error: 401,
            errorMessage: 'Unauthorized Access',
        });
    }

    const user = getUser(token);

    if (!user) {
        return res.status(401).json({
            error: 401,
            errorMessage: 'Unauthorized Access',
        });
    }

    req.user = user;

    next();
}

module.exports = authorizeUser;