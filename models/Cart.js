const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
     coffeeId: String,


    name: String,

    price: Number,

    image: String,

    category: String,

    quantity: {
        type: Number,
        default: 1
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Cart", CartSchema);