
// ================================
// SHOPEASE - 100 PRODUCTS
// ================================

// Product data: 20 products in each category

const productData = {
    Fashion: [
        ["Women's Handbag", 1299],
        ["Running Shoes", 1799],
        ["Women's Dress", 1499],
        ["Casual T-Shirt", 599],
        ["Denim Jeans", 1199],
        ["Traditional Kurti", 899],
        ["Cotton Saree", 1599],
        ["Formal Shirt", 999],
        ["Party Wear Gown", 2199],
        ["Floral Top", 699],
        ["Men's Hoodie", 1299],
        ["Jacket", 1899],
        ["Sports Shoes", 1499],
        ["Women's Sandals", 799],
        ["Long Skirt", 899],
        ["Leggings", 499],
        ["Men's Trousers", 1099],
        ["Casual Shorts", 699],
        ["Winter Sweater", 1399],
        ["Ethnic Wear Set", 1799]
    ],

    Electronics: [
        ["Wireless Headphones", 1499],
        ["Smart Watch", 1999],
        ["Digital Camera", 24999],
        ["Bluetooth Speaker", 999],
        ["Laptop", 39999],
        ["Smartphone", 14999],
        ["Wireless Mouse", 599],
        ["Mechanical Keyboard", 1799],
        ["Power Bank", 899],
        ["USB Flash Drive", 499],
        ["Tablet", 12999],
        ["Gaming Controller", 1599],
        ["LED Monitor", 8999],
        ["Webcam", 1299],
        ["Portable Charger", 799],
        ["Earbuds", 1199],
        ["Tripod Stand", 699],
        ["Smart TV", 24999],
        ["Printer", 5999],
        ["External Hard Drive", 4499]
    ],

    Home: [
        ["Home Decor", 599],
        ["Modern Chair", 2499],
        ["Table Lamp", 799],
        ["Indoor Plant", 399],
        ["Sofa", 18999],
        ["Wall Clock", 699],
        ["Bedsheet Set", 999],
        ["Cushion Set", 499],
        ["Kitchen Storage Box", 399],
        ["Dinner Set", 1499],
        ["Water Bottle", 299],
        ["Coffee Mug", 199],
        ["Curtains", 899],
        ["Floor Mat", 499],
        ["Bookshelf", 2999],
        ["Storage Basket", 599],
        ["Mirror", 1299],
        ["Table Organizer", 349],
        ["Decorative Vase", 799],
        ["Laundry Basket", 499]
    ],

    Beauty: [
        ["Perfume", 999],
        ["Lipstick", 499],
        ["Skincare Cream", 699],
        ["Makeup Brush Set", 599],
        ["Face Serum", 799],
        ["Face Wash", 299],
        ["Moisturizer", 399],
        ["Sunscreen", 499],
        ["Compact Powder", 349],
        ["Foundation", 699],
        ["Mascara", 399],
        ["Nail Polish Set", 299],
        ["Body Lotion", 349],
        ["Hair Shampoo", 299],
        ["Hair Conditioner", 349],
        ["Face Mask", 199],
        ["Makeup Palette", 899],
        ["Lip Balm", 149],
        ["Toner", 499],
        ["Makeup Remover", 299]
    ],

    Accessories: [
        ["Sunglasses", 799],
        ["Wrist Watch", 1299],
        ["Women's Wallet", 599],
        ["Fashion Necklace", 899],
        ["Backpack", 1199],
        ["Stud Earrings", 299],
        ["Bracelet", 399],
        ["Ring Set", 499],
        ["Hair Clips", 199],
        ["Leather Belt", 599],
        ["Shoulder Bag", 1499],
        ["Travel Pouch", 399],
        ["Fashion Scarf", 499],
        ["Cap", 299],
        ["Pendant", 699],
        ["Anklet", 349],
        ["Keychain", 149],
        ["Tote Bag", 799],
        ["Jewellery Box", 599],
        ["Hair Band Set", 199]
    ]
};

// Category image collections.
// Images repeat for some products; we can add
// more unique product photos in the next stage.

const categoryImages = {
    Fashion: [
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
        "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500",
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500"
    ],

    Electronics: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    ],

    Home: [
        "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=500",
        "https://images.unsplash.com/photo-1503602642458-232111445657?w=500",
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500"
    ],

    Beauty: [
        "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
        "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500",
        "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500",
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
        "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500"
    ],

    Accessories: [
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
        "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500",
        "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    ]
};

// CREATE ALL 100 PRODUCTS

let products = [];
let productId = 1;

Object.keys(productData).forEach(category => {

    productData[category].forEach((item, index) => {

        products.push({
            id: productId++,
            name: item[0],
            price: item[1],
            category: category,
            image: categoryImages[category][index % 5]
        });

    });

});

// SHOPPING CART

let cart = JSON.parse(localStorage.getItem("shopEaseCart")) || [];

// SELECTED CATEGORY

let selectedCategory = "All";

// DISPLAY PRODUCTS

function displayProducts(productArray) {

    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    if (productArray.length === 0) {
        productList.innerHTML =
            "<p>No products found. Try another search.</p>";
        return;
    }

    productArray.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price.toLocaleString("en-IN")}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productList.appendChild(card);

    });

}

// FILTER PRODUCTS

function filterProducts() {

    const searchText = document
        .getElementById("searchInput")
        .value.toLowerCase().trim();

    let filteredProducts = products;

    if (selectedCategory !== "All") {

        filteredProducts = filteredProducts.filter(product =>
            product.category === selectedCategory
        );

    }

    if (searchText !== "") {

        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText)
        );

    }

    const heading = document.querySelector(".products h2");

    if (heading) {

        heading.textContent =
            selectedCategory === "All" && searchText === ""
                ? "Featured Products"
                : selectedCategory === "All"
                    ? "Search Results"
                    : selectedCategory + " Products";

    }

    displayProducts(filteredProducts);

}

// CATEGORY SELECTION


// CATEGORY SELECTION

document.querySelectorAll(".category").forEach(category => {

    category.addEventListener("click", function() {

        selectedCategory = this.querySelector("h3").textContent.trim();

        document.getElementById("searchInput").value = "";

        document.querySelectorAll(".category").forEach(item => {
            item.style.outline = "none";
        });

        this.style.outline = "3px solid #6741d9";

        filterProducts();

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });

    });

});

// SEARCH

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", filterProducts);

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        event.preventDefault();

        filterProducts();

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });

    }

});

// HOME BUTTON

document.querySelector("nav a").addEventListener("click", function() {

    selectedCategory = "All";

    searchInput.value = "";

    document.querySelectorAll(".category").forEach(item => {
        item.style.outline = "none";
    });

    filterProducts();

});


// ADD TO CART

function addToCart(productId) {

    const selectedProduct = products.find(
        product => product.id === productId
    );

    if (!selectedProduct) return;

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...selectedProduct,
            quantity: 1
        });
    }

    updateCartCount();

    alert(selectedProduct.name + " added to cart!");
}


// UPDATE CART COUNT

function updateCartCount() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    document.getElementById("cartCount").textContent = totalItems;

    localStorage.setItem("shopEaseCart", JSON.stringify(cart));

}

// DISPLAY CART

function displayCart() {

    const cartSection = document.getElementById("cartSection");
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    cartSection.style.display = "block";
    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach(item => {

        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}" width="80">
            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price.toLocaleString("en-IN")}</p>
                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <button onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;

        cartItems.appendChild(div);

    });

    cartTotal.textContent = total.toLocaleString("en-IN");

}


// CHANGE QUANTITY

function changeQuantity(productId, amount) {

    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== productId);
    }

    updateCartCount();
    displayCart();

}


// REMOVE PRODUCT

function removeFromCart(productId) {

    cart = cart.filter(product => product.id !== productId);

    updateCartCount();
    displayCart();

}


// CART BUTTON

document.getElementById("cartButton").addEventListener("click", function() {

    displayCart();

    document.getElementById("cartSection").scrollIntoView({
        behavior: "smooth"
    });

});


// CONTINUE SHOPPING

document.getElementById("continueShopping").addEventListener("click", function() {

    document.getElementById("cartSection").style.display = "none";

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

});


// LOAD PRODUCTS FROM DATABASE

async function loadProducts() {

    try {

        // Get existing database products
        let response = await fetch("/api/products");
        let databaseProducts = await response.json();

        // Import 100 products if database does not contain them
        if (databaseProducts.length !== 100) {

            await fetch("/api/products/import", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(products)
            });

            // Fetch updated products
            response = await fetch("/api/products");
            databaseProducts = await response.json();

        }

        // Replace local products with database products
        products = databaseProducts;
updateCartCount();
        // Display products
        displayProducts(products);

        console.log("100 products loaded from database!");

    } catch (error) {

        console.error("Product loading error:", error);

        document.getElementById("productList").innerHTML =
            "<p>Unable to load products. Please check the server.</p>";

    }

}

// INITIAL DISPLAY
loadProducts();


// USER REGISTRATION
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;
    const message = document.getElementById("registerMessage");

    try {
        const response = await fetch("/api/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, password })
        });

        const result = await response.json();

        message.textContent = result.message;
        message.style.color = response.ok ? "green" : "red";

        if (response.ok) {
            registerForm.reset();
        }

    } catch (error) {
        console.error(error);
        message.textContent = "Something went wrong!";
        message.style.color = "red";
    }
});


// LOGIN AND REGISTER NAVIGATION

const loginSection = document.getElementById("loginSection");
const registerSection = document.getElementById("registerSection");

const loginButton = document.getElementById("loginButton");
const registerButton = document.getElementById("registerButton");

loginButton.addEventListener("click", function () {
    registerSection.style.display = "none";
    loginSection.style.display = "block";
    loginSection.scrollIntoView({ behavior: "smooth" });
});

registerButton.addEventListener("click", function () {
    loginSection.style.display = "none";
    registerSection.style.display = "block";
    registerSection.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("showRegister").addEventListener("click", function (event) {
    event.preventDefault();
    loginSection.style.display = "none";
    registerSection.style.display = "block";
});

document.getElementById("showLogin").addEventListener("click", function (event) {
    event.preventDefault();
    registerSection.style.display = "none";
    loginSection.style.display = "block";
});


// USER LOGIN

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("loginMessage");

    try {
        const response = await fetch("/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        message.textContent = result.message;
        message.style.color = response.ok ? "green" : "red";

        if (response.ok) {
            localStorage.setItem("shopEaseUser", JSON.stringify(result.user));
            loginForm.reset();
            showLoggedInUser();
        }

    } catch (error) {
        console.error(error);
        message.textContent = "Something went wrong!";
        message.style.color = "red";
    }
});


// SHOW LOGGED IN USER

function showLoggedInUser() {
    const user = JSON.parse(localStorage.getItem("shopEaseUser"));

    const loginButton = document.getElementById("loginButton");
    const registerButton = document.getElementById("registerButton");
    const welcomeUser = document.getElementById("welcomeUser");
    const logoutButton = document.getElementById("logoutButton");

    if (user) {
        loginButton.style.display = "none";
        registerButton.style.display = "none";

        welcomeUser.textContent = "Welcome, " + user.name;
        welcomeUser.style.display = "inline";

        logoutButton.style.display = "inline";
    }
}


// CHECK LOGIN WHEN PAGE LOADS

showLoggedInUser();


// USER LOGOUT

const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", function () {
    localStorage.removeItem("shopEaseUser");

    document.getElementById("welcomeUser").style.display = "none";
    logoutButton.style.display = "none";

    document.getElementById("loginButton").style.display = "inline";
    document.getElementById("registerButton").style.display = "inline";

    alert("Logged out successfully!");
});
// CHECKOUT FUNCTION

const checkoutButton = document.getElementById("checkoutButton");

checkoutButton.addEventListener("click", async function () {

    const user = JSON.parse(localStorage.getItem("shopEaseUser"));

    if (!user) {
        alert("Please login before checkout!");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    try {
        const response = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userId: user.id,
                items: cart.map(item => ({
                    id: item.id,
                    quantity: item.quantity
                }))
            })
        });

        const result = await response.json();

        if (response.ok) {
            alert(
                "Order placed successfully!\nOrder ID: " +
                result.orderId +
                "\nTotal: ₹" + result.total
            );

            cart = [];
            localStorage.setItem("shopEaseCart", JSON.stringify(cart));

            updateCartCount();
            displayCart();

        } else {
            alert(result.message);
        }

    } catch (error) {
        console.error(error);
        alert("Something went wrong!");
    }
});
// MY ORDERS FUNCTIONALITY

const myOrdersButton = document.getElementById("myOrdersButton");
const myOrdersSection = document.getElementById("myOrdersSection");
const orderHistory = document.getElementById("orderHistory");

myOrdersButton.addEventListener("click", async function () {

    const user = JSON.parse(localStorage.getItem("shopEaseUser"));

    if (!user) {
        alert("Please login to view your orders!");
        return;
    }

    myOrdersSection.style.display = "block";
    myOrdersSection.scrollIntoView({ behavior: "smooth" });

    orderHistory.innerHTML = "Loading orders...";

    try {
        const response = await fetch("/api/orders/" + user.id);
        const orders = await response.json();

        if (!response.ok) {
            throw new Error(orders.message);
        }

        if (orders.length === 0) {
            orderHistory.innerHTML = "<p>No orders found!</p>";
            return;
        }

        orderHistory.innerHTML = orders.map(order => `
            <div class="order-card">
                <h3>Order #${order.orderId}</h3>
                <p><strong>Date:</strong> ${order.orderDate}</p>
                <p><strong>Total:</strong> ₹${order.total}</p>

                ${order.items.map(item => `
                    <div class="order-product">
                        <p><strong>${item.productName}</strong></p>
                        <p>Price: ₹${item.price}</p>
                        <p>Quantity: ${item.quantity}</p>
                    </div>
                `).join("")}
            </div>
        `).join("");

    } catch (error) {
        console.error(error);
        orderHistory.innerHTML = "<p>Unable to load orders!</p>";
    }
});


// CONTINUE SHOPPING

document.getElementById("backToShopping").addEventListener("click", function () {
    myOrdersSection.style.display = "none";
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
});