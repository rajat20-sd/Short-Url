const express = require('express');
const { generateNewShortUrl, getUrlById, getAnalytics } = require('../controllers/url');
const router = express.Router();

router.post('/', generateNewShortUrl);

router.get('/:shortId', getUrlById);

router.get('/analytics/:shortId', getAnalytics);

module.exports = router;