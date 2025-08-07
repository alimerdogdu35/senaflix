const express = require("express");
const router = express.Router();
const seriesController =require("../controllers/series.controller");




router.get("/:id",seriesController.subSeries);


router.post("/create", seriesController.createSeries);

module.exports = router;