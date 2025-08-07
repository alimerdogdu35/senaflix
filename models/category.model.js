const mongoose = require("mongoose");
const slugify = require("slugify");
const categorySchema = new mongoose.Schema(
    {
        categoryName: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        categorySlug: {
            type: String,
            unique: true,
            lowercase: true,
        },
        categoryDesc: {
            type: String,
        },
        isVisible: {
            type: Boolean,
            default: true
        },
        isDeleted: {
            type: Boolean,
            default: true
        },
        
        
        // movies: [
        //   {
        //     type: mongoose.Schema.Types.ObjectId,
        //     ref: "Movie",
        //   },
        // ],
    },
    { timestamps: true }
);

categorySchema.pre("save", function (next) {
    if (this.isModified("categoryName") || this.isNew) {
        this.categorySlug = slugify(this.categoryName, {
            lower: true,
            strict: true, // özel karakterleri temizler
        });
    }
    next();
});

module.exports = mongoose.model("Category", categorySchema);
