const express = require("express");
const router = express.Router();

const Cart = require("../models/Cart");

// ================= GET ALL CART =================
router.get("/", async (req, res) => {

    try {

        const data = await Cart.find();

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

// ================= ADD TO CART =================
router.post("/", async (req, res) => {

    try {

        const {
            coffeeId,
            name,
            price,
            image,
            category
        } = req.body;

        const existed =
            await Cart.findOne({
                coffeeId: coffeeId
            });

        // Nếu sản phẩm đã tồn tại
        if (existed) {

            existed.quantity += 1;

            await existed.save();

            return res.json({
                status: 200,
                message: "Quantity Updated",
                data: existed
            });
        }

        // Nếu chưa tồn tại
        const cart = new Cart({
            coffeeId,
            name,
            price,
            image,
            category,
            quantity: 1
        });

        await cart.save();

        res.json({
            status: 200,
            message: "Add Success",
            data: cart
        });

    } catch (error) {

        res.json({
            status: 500,
            message: error.message
        });

    }

});

// ================= INCREASE QUANTITY =================
router.put("/increase/:id", async (req, res) => {

    try {

        const cart =
            await Cart.findById(req.params.id);

        if (!cart) {

            return res.json({
                status: 404,
                message: "Cart Not Found"
            });
        }

        cart.quantity += 1;

        await cart.save();

        res.json({
            status: 200,
            message: "Increase Success",
            data: cart
        });

    } catch (error) {

        res.json({
            status: 500,
            message: error.message
        });

    }

});

// ================= DECREASE QUANTITY =================
router.put("/decrease/:id", async (req, res) => {

    try {

        const cart =
            await Cart.findById(req.params.id);

        if (!cart) {

            return res.json({
                status: 404,
                message: "Cart Not Found"
            });
        }

        if (cart.quantity > 1) {

            cart.quantity -= 1;

            await cart.save();
        }

        res.json({
            status: 200,
            message: "Decrease Success",
            data: cart
        });

    } catch (error) {

        res.json({
            status: 500,
            message: error.message
        });

    }

});

// ================= DELETE CART =================
router.delete("/:id", async (req, res) => {

    try {

        await Cart.findByIdAndDelete(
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
// ================= CLEAR CART =================
router.delete("/clear/all", async (req, res) => {

    try {

        await Cart.deleteMany({});

        res.json({
            status: 200,
            message: "Cart Cleared"
        });

    } catch (error) {

        res.json({
            status: 500,
            message: error.message
        });

    }

});

module.exports = router;