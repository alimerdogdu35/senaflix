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
      return;
    }
  };


  exports.series = async (req,res)=>{

    try {
      const allCategories = await Category.find({}).lean();
      const allSeries = await Series.find({}).lean();

       
  
      // Her kategoriye ait filmleri ve dizileri bul
      const categoriesWithContent = allCategories.map((category) => {
       
  
        const categorySeries = allSeries.filter((series) =>
          series.categoryId?.toString() === category._id.toString()
        );
  
        return {
          ...category,
       
          series: categorySeries,
        };
      });
  
      res.render("series", {
        categories: categoriesWithContent,
      });
    } catch (error) {
      console.log("series error: " + error);
      res.status(500).send("Sunucu hatası");
      return;
    }
  
  };

  exports.movies = async (req,res)=>{
    try {
      const allCategories = await Category.find({}).lean();
      const allMovies = await Movie.find({}).lean();
   
  
      // Her kategoriye ait filmleri ve dizileri bul
      const categoriesWithContent = allCategories.map((category) => {
        const categoryMovies = allMovies.filter((movie) =>
          movie.categoryId?.toString() === category._id.toString()
        );
  
      
  
        return {
          ...category,
          movies: categoryMovies,
          
        };
      });
  
      res.render("movies", {
        categories: categoriesWithContent,
      });
    } catch (error) {
      console.log("movies: " + error);
      res.status(500).send("Sunucu hatası");
      return;
    }

  };
  exports.heroSlide = async (req, res) => {
    try {
      const seriesSlides = await Series.find(
        { isVisible: true, isDeleted: false },
        'seriesName seriesDesc seriesCover'
      ).limit(5); // İsteğe göre sayıyı azalt
  
      const movieSlides = await Movie.find(
        { isVisible: true, isDeleted: false },
        'movieName movieDesc movieCover'
      ).limit(5);
  
      // Formatları eşitle
      const formattedSeries = seriesSlides.map(s => ({
        title: s.seriesName,
        description: s.seriesDesc,
        image: s.seriesCover
      }));
  
      const formattedMovies = movieSlides.map(m => ({
        title: m.movieName,
        description: m.movieDesc,
        image: m.movieCover
      }));
  
      // İki listeyi birleştir
      const combined = [...formattedSeries, ...formattedMovies];
  
      const shuffleArray = (arr) => arr.sort(() => Math.random() - 0.5);
      res.json(shuffleArray(combined));

    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Sunucu hatası' });
      return;
    }
  };

  exports.search = async (req,res)=>{
    const { slug } = req.query;
    if (!slug) {
      return res.status(400).json({ error: "Slug parametresi eksik." });
    }
  
    const movie = await Movie.findOne({ slug });
    const series = await Series.findOne({ slug });
    
    if (movie) return res.json({ type: "movie", slug: movie.slug });
    if (series) return res.json({ type: "series", slug: series.slug });
  return res.status(404).send('Aranan içerik bulunamadı');
  };
  exports.suggestions = async (req, res) => {
    const { query } = req.query;
    if (!query || query.length < 2) return res.json([]);
  
    const movieResults = await Movie.find({ movieName: { $regex: query, $options: "i" } }).limit(5);
    const seriesResults = await Series.find({ seriesName: { $regex: query, $options: "i" } }).limit(5);
  
    const suggestions = [
      ...movieResults.map(m => ({ title: m.movieName, slug: m.slug, type: "movie" })),
      ...seriesResults.map(s => ({ title: s.seriesName, slug: s.slug, type: "series" })),
    ];
  
    res.json(suggestions);
  };

  exports.trailer = async (req,res)=>{

    const { slug } = req.params;
    const movie = await Movie.findOne({ slug });
    const series = await Series.findOne({ slug });

    const content = movie || series;

    if (!content || !content.trailerYoutubeId) {
      console.log("Trailer Youtube ID yok");
      return res.status(404).send("Trailer bulunamadı.");
    }
     
    res.render('trailer.twig',{
      title: content.movieName || content.seriesName,
      youtubeId: content.trailerYoutubeId,
      poster: content.movieCover || content.seriesCover || content.cover,
      content,
      slug:content.slug
    });

   /* res.render("subseries.twig", {
      title: content.movieName || content.seriesName,
      youtubeId: content.trailerYoutubeId,
      series: content, // diğer datalar da varsa
    });
*/
  }
