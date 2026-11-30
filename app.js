require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
app.set('view engine', 'pug');
app.set('views', './views');
const mongoose = require('mongoose');
const path = require('path');
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Mosaic API",
      version: "1.0.0",
      description: "Dokumentacja API",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./routes/*.js"],
};
const swaggerSpec = swaggerJsdoc(options);

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const imagesRouter = require('./routes/images');
const galleriesRouter = require('./routes/galleries');
const statsRouter = require('./routes/stats');
const commentsRouter = require('./routes/comments');
const setLoggedUser = require('./middleware/setLoggedUser');
const { uploadDirectory } = require('./services/imageStorage');

// const mongoDB = "mongodb://mongo:27017/GalleryDB"; // for app running in Docker container
const mongoDB = "mongodb://localhost:27017/GalleryDB" || "mongodb://mongo:27017/GalleryDB"; // for app locally
async function main() {
  await mongoose.connect(mongoDB).then(() => {console.log("MongoDB Connected")});
}
main().catch((err) => {console.log(err)});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(express.static(path.join(__dirname, 'public')));
app.use("/uploads", express.static(path.join(__dirname, uploadDirectory)));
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