const express = require("express");
const router = express.Router();

const Order = require("../models/Order");

// ====================== GET ALL ORDERS ======================
router.get("/getAll", async (req, res) => {

    try {

        const data = await Order.find();

        res.json({
            status: 200,
            message: "Success",
            data: data
        });

    } catch (error) {

        res.status(500).json({
            status: 500,
            message: error.message
        });

    }

});

// ====================== ADD ORDER ======================
router.post("/add", async (req, res) => {

    try {

        const {
            customerName,
            phone,
            address,
            total,
            status,
            items
        } = req.body;

        const order = new Order({
            customerName,
            phone,
            address,
            total,
            status,
            items
        });

        await order.save();

        res.json({
            status: 200,
            message: "Order Success",
            data: [order]
        });

    } catch (error) {

        res.status(500).json({
            status: 500,
            message: error.message
        });

    }

});

// ====================== CONFIRM ORDER ======================
router.put("/confirm/:id", async (req, res) => {

    try {

        const data = await Order.findByIdAndUpdate(
            req.params.id,
            {
                status: "Confirmed"
            },
            {
                new: true
            }
        );

        res.json({
            status: 200,
            message: "Order Confirmed",
            data: [data]
        });

    } catch (error) {

        res.status(500).json({
            status: 500,
            message: error.message
        });

    }

});

// ====================== DELETE ORDER ======================
router.delete("/delete/:id", async (req, res) => {

    try {

        await Order.findByIdAndDelete(
            req.params.id
        );

        res.json({
            status: 200,
            message: "Delete Success"
        });

    } catch (error) {

        res.status(500).json({
            status: 500,
            message: error.message
        });

    }

});

module.exports = router;