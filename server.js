const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// POST API
app.post("/register", (req, res) => {

    const {
        name,
        email,
        phone,
        password,
        confirm,
        address,
        city,
        pincode,
        country,
        payment,
        card,
        cvv,
        terms
    } = req.body;

    // 🔒 Server-side validation

    if (!name || !email || !phone || !password || !address || !city || !pincode || !country || !payment) {
        return res.json({ message: "All fields are required!" });
    }

    if (password !== confirm) {
        return res.json({ message: "Passwords do not match!" });
    }

    if (password.length < 6) {
        return res.json({ message: "Password must be at least 6 characters!" });
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        return res.json({ message: "Invalid phone number!" });
    }

    if (!/^[0-9]{6}$/.test(pincode)) {
        return res.json({ message: "Invalid pincode!" });
    }

    // 💳 Card validation only if payment = Card
    if (payment === "Card") {

        if (!card || !/^[0-9]{16}$/.test(card)) {
            return res.json({ message: "Invalid card number!" });
        }

        if (!cvv || !/^[0-9]{3}$/.test(cvv)) {
            return res.json({ message: "Invalid CVV!" });
        }
    }

    if (!terms) {
        return res.json({ message: "Accept terms and conditions!" });
    }

    // ✅ Simulate saving
    console.log("E-Commerce Order Data:", req.body);

    res.json({
        message: "Order placed successfully!"
    });

});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});