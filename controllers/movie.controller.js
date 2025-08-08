const Movie = require("../models/movie.model")
const slugify = require("slugify");


exports.createMovie = async (req, res) => {
    try {
        await Movie.create(req.body);
        res.status(201).send("Film oluşturuldu");
    } catch (error) {
        console.log("index error: " + error);
    }
}

exports.subMovies = async (req,res)=>{
    try {
      const slug = req.params.slug;
      const movie = await Movie.findOne({ slug: slug });
        if (!movie) return res.status(404).send("Film bulunamadı");
        res.render("submovie", { movie });
      } catch (err) {
        console.error("Film detay hatası:", err);
        res.status(500).send("Sunucu hatası");
        return;
      }
    };