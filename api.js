const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const { AuthRouter } = require("./router/AuthRouter");
const cookie = require('cookie-parser')
const cors = require('cors');
const { CategoryRouter } = require("./router/CategoryRouter");
const { ProductRouter } = require("./router/ProductRouter");
const BannerRouter = require("./router/BannerRouter");

const corsConfig = {
    origin: "http://localhost:3000",
    credentials: true,
}



dotenv.config();

const app = express()
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookie());
app.use(cors(corsConfig));

const url = `mongodb+srv://${process.env.DB_NAME}:${process.env.DB_PASSWORD}@cluster0.woyjlpa.mongodb.net/`
mongoose.connect(url)
    .then(() => console.log('------Connected!------'));

app.use("/api/auth",AuthRouter);
app.use("/api/categories", CategoryRouter)
app.use("/api/product", ProductRouter)
app.use("/api/banner", BannerRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`localhost: ${PORT}`)
})