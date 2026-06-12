const express = require("express");
const router = express.Router();

const Coffee = require("../models/Coffee");

router.get("/getAll", async (req, res) => {

    try {

        const data = await Coffee.find();

        res.json({
            status: 200,
            message: "Success",
            data: data
        });

    } catch (error) {

        res.json({
            status: 500,
            message: error.message
        });

    }

});
// ADD PRODUCT
router.post("/add", async (req, res) => {

    try {

        const { name, price, image, category } = req.body;

        const coffee = new Coffee({
            name,
            price,
            image,
            category
        });

        await coffee.save();

        res.json({
            status: 200,
            message: "Add Success",
            data: coffee
        });

    } catch (error) {

        res.json({
            status: 500,
            message: error.message
        });

    }

});
// UPDATE PRODUCT
router.put("/update/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const data = await Coffee.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );

        res.json({
            status: 200,
            message: "Update Success",
            data
        });

    } catch (error) {

        res.json({
            status: 500,
            message: error.message
        });

    }

});
// DELETE PRODUCT
router.delete("/delete/:id", async (req, res) => {

    try {

        await Coffee.findByIdAndDelete(
            req.params.id
        );

        res.json({
            status: 200,
            message: "Delete Success"
        });

    } catch (error) {

        res.json({
            status: 500,
            message: error.message
        });

    }

});

module.exports = router;