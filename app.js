const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const coffeeRouter = require("./routes/coffee");
const categoryRouter = require("./routes/category");
const cartRouter = require("./routes/CartRouter");
const orderRouter = require("./routes/OrderRouter");

const app = express();

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/cart", cartRouter);
app.use("/order", orderRouter);
app.use("/coffee", coffeeRouter);
app.use("/category", categoryRouter);

// Test API
app.get("/", (req, res) => {
    res.send("Coffee API Running...");
});

// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});