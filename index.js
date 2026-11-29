
const express = require('express');
const path = require('path');

const { connectMongo } = require('./connect');
const authorizeUser = require('./middleware/auth');
const urlRoute = require('./routes/url');
const userRoute = require('./routes/users');

const app = express();
const port = 8080;

// app.use(authorizeUser);

// MongoDB Connection
connectMongo('mongodb://localhost:27017/short-url')
    .then(() => console.log('MongoDb Connected SuccessFully!!!'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// EJS Configuration
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Routes
app.use('/url', authorizeUser, urlRoute);
app.use('/user', userRoute);

// Server
app.listen(port, () => {
    console.log(`Listening to PORT: ${port}`);
});
