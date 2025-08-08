
const { type } = require("os");
const mongoose = require("mongoose");
const slugify = require("slugify");


  const episodeSchema =new mongoose.Schema({  
       cover:String,
       episode:Number,
       episodeName:String,
       episodeDesc:String,
       slug:String,
       length:Number,
       watchCount:Number,

   });
const seasonSchema = new mongoose.Schema({
    season:{
        type:Number
    },
    episodes:[episodeSchema]
   
  })
const seriesSchema = new mongoose.Schema({
    seriesName: {
        type: String
    },
    seriesCover: {
        type: String
    },
    seriesDesc: {
        type: String
    },
    releaseDate: {
        type: Date
    },
    trailerYoutubeId: { type: String } ,

    length: {
        type: Number
    },
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    },
    slug: {
        type: String,
        unique:true
    },
    casts: [{
        type: String
    }],
    director: {
        type: String
    },
    writers: [{
        type: String
    }],
    tags: [{
        type: String
    }],
    ageLimit: {
        type: Number
    },
    watchCount: {
        type: Number
    },
    isVisible: {
        type: Boolean,
        default: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    season: [seasonSchema],       
    episode: [episodeSchema] 
},
    {
        timestamps: true,
    

});
  
seriesSchema.pre("save", function (next) {
    if (this.isModified("episodeName") || this.isNew) {
        this.slug = slugify(this.seriesName, {
            lower: true,
            strict: true, // özel karakterleri temizler
        });
    }
    next();
});

const seriesModel = mongoose.model("Series", seriesSchema);

module.exports = seriesModel;
