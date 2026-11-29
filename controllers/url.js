const shortId = require('shortid');
const URL = require('../models/url');

async function generateNewShortUrl(req, res) {
    try {
        const body = req.body || {};

        if (!body.url) {
            return res.status(400).json({
                success: false,
                error: 'Url is Required'
            });
        }

        const shortID = shortId();

        await URL.create({
            shortId: shortID,
            redirectUrl: body.url,
            visitHistory: []
        });

        return res.status(201).json({
            success: true,
            id: shortID
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            error: 'Internal Server Error'
        });
    }
}

async function getUrlById(req, res) {
    const shortId = req.params.shortId;
    console.log('shortId', shortId);
    const entry = await URL.findOneAndUpdate({
        shortId
    }, {
        $push: {
            visitHistory: {
                'timeStamp': Date.now()
            },
        },
    });
    console.log('entry', entry);
    res.redirect(entry.redirectUrl);
}

async function getAnalytics(req, res) {
    const shortId = req.params.shortId;
    const data = await URL.findOne({ shortId });
    return res.json({ totalCLicks: data.visitHistory.length, analytics: data.visitHistory });
}

module.exports = { generateNewShortUrl, getUrlById, getAnalytics };
