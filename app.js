const express = require("express");
const app = express();
const mongoose = require("mongoose");
const session = require('express-session');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "twig");
app.use(express.static('public'));

const pageRoute = require("./routes/page.route")
const categoryRoute = require("./routes/category.route")
const movieRoute = require("./routes/movie.route")

mongoose.connect("mongodb://127.0.0.1/senaflixdb")
.then(() => {
    console.log("db connection is set");
})

app.use("/", pageRoute);
app.use("/category", categoryRoute);
app.use("/movie", movieRoute);


app.listen(3000, () => {
    console.log("app is running.");
});