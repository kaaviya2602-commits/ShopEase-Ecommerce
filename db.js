
const Database = require("better-sqlite3");
const path = require("path");

// Connect to SQLite database
const db = new Database(
    path.join(__dirname, "../database/shopease.db")
);

// Create products table
db.exec(`
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        price REAL NOT NULL,
        image TEXT
    )
`);

// CREATE USERS TABLE

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL
    )
`);

console.log("Users Table Created Successfully!");
// ORDERS TABLE

db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        total REAL NOT NULL,
        order_date TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )
`);

console.log("Orders Table Created Successfully!");
// ORDER ITEMS TABLE

db.exec(`
    CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL,
        product_id INTEGER NOT NULL,
        product_name TEXT NOT NULL,
        price REAL NOT NULL,
        quantity INTEGER NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id)
    )
`);

console.log("Order Items Table Created Successfully!");

// Insert sample products only if table is empty
const count = db.prepare(
    "SELECT COUNT(*) AS total FROM products"
).get();

if (count.total === 0) {
    const insert = db.prepare(`
        INSERT INTO products (name, category, price, image)
        VALUES (?, ?, ?, ?)
    `);

    insert.run("Stylish Women's Dress", "Fashion", 799,
        "https://placehold.co/300x300?text=Dress");

    insert.run("Wireless Headphones", "Electronics", 1299,
        "https://placehold.co/300x300?text=Headphones");

    insert.run("Decorative Lamp", "Home", 599,
        "https://placehold.co/300x300?text=Lamp");

    insert.run("Beauty Face Cream", "Beauty", 399,
        "https://placehold.co/300x300?text=Cream");

    insert.run("Stylish Watch", "Accessories", 999,
        "https://placehold.co/300x300?text=Watch");
}

console.log("ShopEase Database Connected Successfully!");

module.exports = db;
