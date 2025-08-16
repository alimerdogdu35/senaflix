const Category = require("../models/category.model");
const Movie = require("../models/movie.model");
const Series = require("../models/series.model");
const User = require("../models/user.model");
const Enrollment = require("../models/enrollment.model");
const mongoose = require("mongoose");
const NewContent = require("../models/nextweek.model");


exports.loginGet = async (req,res)=>{

  res.render("login");
};
exports.registerGet = async (req, res) => { 
  res.render("register")
};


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
       const combinedTrending = [
      ...allMovies.map(m => ({
        type: "movie",
        title: m.movieName,
        cover: m.movieCover,
        slug: m.slug,
        count: m.count || 0
      })),
      ...allSeries.map(s => ({
        type: "series",
        title: s.seriesName,
        cover: s.seriesCover,
        slug: s.slug,
        count: s.count || 0
      }))
    ]
      .sort((a, b) => b.count - a.count)
      .slice(0, 10); // ilk 10

      
      res.render("index", {
        categories: categoriesWithContent,
        user:req.session.user,
        trending:combinedTrending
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
  exports.newPopular = async(req,res)=>{
try {
    const allMovies = await Movie.find({}).lean();
    const allSeries = await Series.find({}).lean();

    // Filmler ve dizileri tek listeye birleştir
    const combined = [
      ...allMovies.map(m => ({
        type: "movie",
        title: m.movieName,
        cover: m.movieCover,
        slug: m.slug,
        createdAt: m.createdAt
      })),
      ...allSeries.map(s => ({
        type: "series",
        title: s.seriesName,
        cover: s.seriesCover,
        slug: s.slug,
        createdAt: s.createdAt
      }))
    ];

    // Tarihe göre sıralama (en yeni en başta)
    combined.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
     
     const combinedTrending = [
      ...allMovies.map(m => ({
        type: "movie",
        title: m.movieName,
        cover: m.movieCover,
        slug: m.slug,
        count: m.count || 0
      })),
      ...allSeries.map(s => ({
        type: "series",
        title: s.seriesName,
        cover: s.seriesCover,
        slug: s.slug,
        count: s.count || 0
      }))
    ]
      .sort((a, b) => b.count - a.count)
      .slice(0, 10); // ilk 10

      const upcoming = await NewContent.find({})
      .sort({ releaseDate: 1 }) // En yakın tarih önce
      .lean();
    res.render("new-popular", {
      items: combined,
      trending: combinedTrending,
      upcoming: upcoming
    });
  } catch (error) {
    console.log("new-popular error: " + error);
    res.status(500).send("Sunucu hatası");
  }
};
  

  exports.mylistPage =async (req,res)=>{
    if (!req.session.user) {
      return res.redirect("/login");
    }
  
    const userId = req.session.user.id;
  
    // Enrollment tablosundan movieId'leri çek
    const enrollments = await Enrollment.find({ userId }).populate("movieId");
  
    // populate ile gelen movieId aslında Movie objesi oluyor
    const movies = enrollments.map(e => e.movieId);
  
    res.render("mylist.twig", { movies });
  
  } 


  exports.mylistAdd = async (req, res) => {
    if (!req.session.user) {
      return res.redirect("/login");
    }
    console.log("Gelen body:", req.body);
    try {
      const userId = req.session.user.id;
      const movieId = req.body._id;
  
      if (!movieId) {
        console.error("movieId eksik veya boş!", movieId);
        return res.status(400).send("Geçerli bir film ID'si gerekli");
      }
  
      // ObjectId formatı kontrolü
      if (!mongoose.isValidObjectId(movieId)) {
        console.log(movieId)
        return res.status(400).send("Geçersiz film ID formatı");
      }
  
      const already = await Enrollment.findOne({ userId, movieId });
      if (already) {
        return res.redirect("/mylist");
      }
  
      const user = await User.findById(userId);
      const movie = await Movie.findById(movieId);
  
      if (!movie) {
        return res.status(404).send("Film bulunamadı");
      }
  
      await Enrollment.create({ userId, movieId });
      return res.redirect("/mylist");
  
    } catch (error) {
      console.error("MyList ekleme hatası:", error);
      return res.redirect("/");
    }
  };
  
exports.mylistRemove = async (req,res)=>{
   
  try {
    const userId = req.session.user.id;
    const movieId = req.body._id;

    if (!movieId) {
      return res.status(400).send("Film ID gerekli");
    }

    // Film ID'nin geçerli olup olmadığını kontrol etmek iyi olur
    if (!mongoose.isValidObjectId(movieId)) {
      return res.status(400).send("Geçersiz film ID");
    }

    await Enrollment.deleteOne({ userId, movieId });

    res.redirect("/mylist");
  } catch (error) {
    console.error("MyList çıkarma hatası:", error);
    res.redirect("/mylist");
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
