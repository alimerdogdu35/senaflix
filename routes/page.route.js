const express = require("express");
const router = express.Router();
const pageController =require("../controllers/page.controller");

router.get("/", pageController.index);
router.get("/api/hero-slides",pageController.heroSlide);
router.get("/series",pageController.series);
router.get("/movies",pageController.movies);
router.get("/trailer/:slug",pageController.trailer);
router.get("/search",pageController.search);
router.get("/search/suggestions", pageController.suggestions);
module.exports = router;