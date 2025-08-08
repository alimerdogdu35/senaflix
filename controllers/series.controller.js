const Series = require("../models/series.model")

exports.createSeries = async (req, res) => {
    try {
        await Series.create(req.body);
        res.status(201).send("Dizi oluşturuldu");
    } catch (error) {
        console.log("index error: " + error);
    }
}

exports.subSeries = async (req,res)=>{

    try {
        const slug = req.params.slug;
        const series = await Series.findOne({ slug: slug });
        if (!series) return res.status(404).send("Dizi bulunamadı");
        res.render("subseries", { series });
      } catch (err) {
        console.error("Dizi detay hatası:", err);
        res.status(500).send("Sunucu hatası");
        return;
      }
    
    
}

