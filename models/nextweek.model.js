const mongoose = require("mongoose");
const slugify = require("slugify");
const nextContentSchema = new mongoose.Schema({
    contentName: {
        type: String
    },
    contentCover: {
        type: String
    },
    contentDesc: {
        type: String
    },
    releaseDate: {
        type: Date,
        
    },
    trailerYoutubeId: { type: String } ,
    length: {
        type: Number
    },
    tags: [{
        type: String
    }],
    ageLimit: {
        type: Number
    },
  
},
    {
        timestamps: true,
    });

    const contentModel = mongoose.model("NextContent", nextContentSchema);

    module.exports = contentModel;
