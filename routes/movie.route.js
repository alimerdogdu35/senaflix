const express = require("express");
const router = express.Router();
const movieController =require("../controllers/movie.controller");

router.post("/create", movieController.createMovie);


router.get("/:id",movieController.subMovies);

module.exports = router;