const express = require("express");
const app = express();
const mongoose = require("mongoose");
const session = require('express-session');
const slugify = require("slugify");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "twig");
app.use(express.static('public'));

const pageRoute = require("./routes/page.route")
const categoryRoute = require("./routes/category.route")
const movieRoute = require("./routes/movie.route")
const seriesRoute = require("./routes/series.route")

mongoose.connect("mongodb://127.0.0.1/senaflixdb")
.then(() => {
    console.log("db connection is set");
})

app.use("/", pageRoute);

app.use("/category", categoryRoute);
app.use("/movies", movieRoute);
app.use("/series", seriesRoute);



app.listen(3000, () => {
    console.log("app is running.");
});