const NextContent = require("../models/nextweek.model");

exports.createNextContent = async (req, res) => {
    try {
        const newContent = new NextContent(req.body);
        await newContent.save();
        res.status(201).json(newContent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};