const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Dynamic product list with real image placeholders
let products = [
    { name: "Premium Mobile", price: 15000, img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300" },
    { name: "Gaming Laptop", price: 65000, img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300" },
    { name: "Bass Headphones", price: 3000, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300" }
];

app.get("/", (req, res) => {
    res.send("E-Commerce Advanced Backend Running ✅");
});

// GET: Fetch products
app.get("/products", (req, res) => {
    res.json(products);
});

// POST: Admin adds a new product with an optional image
app.post("/products", (req, res) => {
    const { name, price, img } = req.body;
    if (!name || !price) {
        return res.status(400).json({ error: "Name and Price are required" });
    }
    const defaultImg = "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=300";
    const newProduct = { name, price: Number(price), img: img || defaultImg };
    products.push(newProduct);
    res.json(products);
});

app.listen(5000, () => {
    console.log("Server Started on Port 5000");
});