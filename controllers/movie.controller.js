const Movie = require("../models/movie.model")


exports.createMovie = async (req, res) => {
    try {
        await Movie.create(req.body);
        res.status(201).send("Film oluşturuldu");
    } catch (error) {
        console.log("index error: " + error);
    }
}