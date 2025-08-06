const Category = require("../models/category.model")


exports.createCategory = async (req, res) => {
    try {
        await Category.create(req.body);
        res.status(201).send("Kategori oluşturuldu");
    } catch (error) {
        console.log("index error: " + error);
    }
}