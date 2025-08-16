const express = require("express");
const router = express.Router();
const pageController =require("../controllers/page.controller");
const nextContentController = require("../controllers/nextcontent.controller");

router.get("/", pageController.index);
router.get("/login",pageController.loginGet)
router.get("/register",pageController.registerGet)
router.get("/api/hero-slides",pageController.heroSlide);
router.get("/series",pageController.series);
router.get("/movies",pageController.movies);
router.get("/new-popular",pageController.newPopular);
router.get("/mylist",pageController.mylistPage);
router.get("/trailer/:slug",pageController.trailer);
router.get("/search",pageController.search);
router.get("/search/suggestions", pageController.suggestions);

router.post("/new-content", nextContentController.createNextContent);
router.post("/mylist",pageController.mylistAdd);
router.post("/mylist/remove",pageController.mylistRemove);


module.exports = router;