const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({

    customerName: String,
    phone: String,
    address: String,
    total: Number,
    status: String,

    items: [
        {
            name: String,
            price: Number,
            quantity: Number
        }
    ]

}, { timestamps: true });

module.exports = mongoose.model("Order", OrderSchema);