const Category = require("../models/category.model");
const Movie = require("../models/movie.model");
const Series = require("../models/series.model");


exports.index = async (req, res) => {
    try {
      const allCategories = await Category.find({}).lean();
      const allMovies = await Movie.find({}).lean();
      const allSeries = await Series.find({}).lean();
  
      // Her kategoriye ait filmleri ve dizileri bul
      const categoriesWithContent = allCategories.map((category) => {
        const categoryMovies = allMovies.filter((movie) =>
          movie.categoryId?.toString() === category._id.toString()
        );
  
        const categorySeries = allSeries.filter((series) =>
          series.categoryId?.toString() === category._id.toString()
        );
  
        return {
          ...category,
          movies: categoryMovies,
          series: categorySeries,
        };
      });
  
      res.render("index", {
        categories: categoriesWithContent,
      });
    } catch (error) {
      console.log("index error: " + error);
      res.status(500).send("Sunucu hatası");
    }
  };
  