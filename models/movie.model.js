const mongoose = require("mongoose");
const slugify = require("slugify");
const movieSchema = new mongoose.Schema({
    movieName: {
        type: String
    },
    movieCover: {
        type: String
    },
    movieDesc: {
        type: String
    },
    releaseDate: {
        type: Date,
        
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
    }
},
    {
        timestamps: true,
    });

movieSchema.pre("save", function (next) {
    if (this.isModified("movieName") || this.isNew) {
        this.slug = slugify(this.movieName, {
            lower: true,
            strict: true, // özel karakterleri temizler
        });
    }
    next();
});

const movieModel = mongoose.model("Movie", movieSchema);

module.exports = movieModel;
