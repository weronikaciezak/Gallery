require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
app.set('view engine', 'pug');
app.set('views', './views');
const mongoose = require('mongoose');
const path = require('path');

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
var imagesRouter= require('./routes/images');
const galleriesRouter = require('./routes/galleries');
const statsRouter = require('./routes/stats');
const commentsRouter = require('./routes/comments');
const setLoggedUser = require('./middleware/setLoggedUser');

const mongoDB = "mongodb://localhost:27017/GalleryDB";
async function main() {
  await mongoose.connect(mongoDB).then(() => {console.log("MongoDB Connected")});
}
main().catch((err) => {console.log(err)});

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());
app.use(setLoggedUser);

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/images', imagesRouter);
app.use('/galleries', galleriesRouter);
app.use('/stats', statsRouter);
app.use('/', commentsRouter);

module.exports = app;