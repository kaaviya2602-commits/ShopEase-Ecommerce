const bcrypt = require("bcryptjs");
const express = require("express");
const path = require("path");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/api/test", (req, res) => {
    res.json({
        message: "ShopEase Backend Connected Successfully!"
    });
});

// Import 100 products into database
app.post("/api/products/import", (req, res) => {
    const products = req.body;

    if (!Array.isArray(products) || products.length !== 100) {
        return res.status(400).json({
            message: "Please provide exactly 100 products."
        });
    }

    const insert = db.prepare(`
        INSERT INTO products (name, category, price, image)
        VALUES (?, ?, ?, ?)
    `);

    const importProducts = db.transaction((items) => {
        db.prepare("DELETE FROM products").run();

        for (const product of items) {
            insert.run(
                product.name,
                product.category,
                product.price,
                product.image
            );
        }
    });

    importProducts(products);

    res.json({
        message: "100 products imported successfully!",
        total: products.length
    });
});

// USER REGISTRATION API

app.post("/api/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required!"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must contain at least 6 characters!"
            });
        }

        const existingUser = db.prepare(
            "SELECT id FROM users WHERE email = ?"
        ).get(email.trim().toLowerCase());

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered!"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = db.prepare(`
            INSERT INTO users (name, email, password)
            VALUES (?, ?, ?)
        `).run(
            name.trim(),
            email.trim().toLowerCase(),
            hashedPassword
        );

        res.status(201).json({
            message: "Registration successful!",
            userId: result.lastInsertRowid
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Registration failed!"
        });

    }

});
// USER LOGIN API
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required!"
            });
        }

        const user = db.prepare(
            "SELECT * FROM users WHERE email = ?"
        ).get(email.trim().toLowerCase());

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password!"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password!"
            });
        }

        res.json({
            message: "Login successful! Welcome " + user.name,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Login failed!"
        });
    }
});
// PLACE ORDER

app.post("/api/orders", (req, res) => {
    try {
        const { userId, items } = req.body;

        if (!userId || !items || items.length === 0) {
            return res.status(400).json({
                message: "Invalid order details!"
            });
        }

        const user = db.prepare(
            "SELECT id FROM users WHERE id = ?"
        ).get(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found!"
            });
        }

        let total = 0;

        const orderItems = items.map(item => {
            const product = db.prepare(
                "SELECT id, name, price FROM products WHERE id = ?"
            ).get(item.id);

            if (!product || !Number.isInteger(item.quantity) || item.quantity < 1) {
                throw new Error("Invalid product or quantity!");
            }

            total += product.price * item.quantity;

            return {
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity: item.quantity
            };
        });

        const placeOrder = db.transaction(() => {
            const order = db.prepare(`
                INSERT INTO orders (user_id, total)
                VALUES (?, ?)
            `).run(userId, total);

            const insertItem = db.prepare(`
                INSERT INTO order_items
                (order_id, product_id, product_name, price, quantity)
                VALUES (?, ?, ?, ?, ?)
            `);

            orderItems.forEach(item => {
                insertItem.run(
                    order.lastInsertRowid,
                    item.productId,
                    item.name,
                    item.price,
                    item.quantity
                );
            });

            return order.lastInsertRowid;
        });

        const orderId = placeOrder();

        res.status(201).json({
            message: "Order placed successfully!",
            orderId,
            total
        });

    } catch (error) {
        console.error(error);
        res.status(400).json({
            message: error.message || "Order placement failed!"
        });
    }
});
// GET USER ORDER HISTORY

app.get("/api/orders/:userId", (req, res) => {
    try {
        const userId = Number(req.params.userId);

        const orders = db.prepare(`
            SELECT
                orders.id AS orderId,
                orders.total,
                orders.order_date,
                order_items.product_id,
                order_items.product_name,
                order_items.price,
                order_items.quantity
            FROM orders
            JOIN order_items
            ON orders.id = order_items.order_id
            WHERE orders.user_id = ?
            ORDER BY orders.id DESC
        `).all(userId);

        const orderHistory = {};

        orders.forEach(item => {
            if (!orderHistory[item.orderId]) {
                orderHistory[item.orderId] = {
                    orderId: item.orderId,
                    total: item.total,
                    orderDate: item.order_date,
                    items: []
                };
            }

            orderHistory[item.orderId].items.push({
                productId: item.product_id,
                productName: item.product_name,
                price: item.price,
                quantity: item.quantity
            });
        });

        res.json(Object.values(orderHistory));

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Unable to fetch order history!"
        });
    }
});
// Get products from database
app.get("/api/products", (req, res) => {
    const products = db.prepare(
        "SELECT * FROM products"
    ).all();

    res.json(products);
});

app.listen(PORT, () => {
    console.log(`ShopEase server running at http://localhost:${PORT}`);
});
