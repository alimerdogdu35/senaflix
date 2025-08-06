const Category = require("../models/category.model");
const { all } = require("../routes/page.route");


exports.index = async(req, res) => {
    try {
        const allCategories = await Category.find({}).lean()
        res.render("index",{
            allCategories
        });
    } catch (error) {
        console.log("index error: " + error);
    }
}