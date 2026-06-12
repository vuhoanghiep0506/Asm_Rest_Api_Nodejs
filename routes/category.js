const express = require("express");
const router = express.Router();

const Category = require("../models/Category");
const Order = require("../models/Order");

// GET ALL

router.get("/", async (req, res) => {

    try {

        const categories = await Category.find();

        res.json({
            status: true,
            data: categories
        });

    } catch (error) {

        res.status(500).json({
            status: false,
            message: error.message
        });

    }

});

// ADD

router.post("/", async (req, res) => {

    try {

        const category = new Category({
            name: req.body.name
        });

        await category.save();

        res.json({
            status: true,
            message: "Add category success",
            data: category
        });

    } catch (error) {

        res.status(500).json({
            status: false,
            message: error.message
        });

    }

});

// UPDATE

router.put("/:id", async (req, res) => {

    try {

        const category =
            await Category.findByIdAndUpdate(
                req.params.id,
                {
                    name: req.body.name
                },
                {
                    new: true
                }
            );

        res.json({
            status: true,
            data: category
        });

    } catch (error) {

        res.status(500).json({
            status: false,
            message: error.message
        });

    }

});

// DELETE

router.delete("/:id", async (req, res) => {

    try {

        await Category.findByIdAndDelete(
            req.params.id
        );

        res.json({
            status: true,
            message: "Delete success"
        });

    } catch (error) {

        res.status(500).json({
            status: false,
            message: error.message
        });

    }

});
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find();

        res.json({
            success: true,
            data: orders
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ===================== ADD ORDER =====================
router.post("/", async (req, res) => {
    try {

        const order = new Order({
            customerName: req.body.customerName,
            phone: req.body.phone,
            address: req.body.address,
            total: req.body.total,
            status: req.body.status || "Pending",
            items: req.body.items
        });

        await order.save();

        res.json({
            success: true,
            message: "Create order success",
            data: order
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ===================== UPDATE STATUS (CONFIRM) =====================
router.put("/:id", async (req, res) => {
    try {

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            {
                status: req.body.status
            },
            { new: true }
        );

        res.json({
            success: true,
            data: order
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ===================== DELETE =====================
router.delete("/:id", async (req, res) => {
    try {

        await Order.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Delete order success"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


module.exports = router;

module.exports = router;