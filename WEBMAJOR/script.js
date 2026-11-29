// ========================================
// FOODIEGO - MAIN JAVASCRIPT
// ========================================

const $ = id => document.getElementById(id);

let cart = JSON.parse(localStorage.getItem("foodiegoCart")) || [];
let activeCoupon = localStorage.getItem("foodiegoCoupon") || "";

const restaurants = [
    { name: "Meghana Foods", emoji: "🍚", cuisine: "Biryani", rating: "4.5", bg: "#ffe0b2" },
    { name: "Empire Restaurant", emoji: "🍗", cuisine: "Biryani", rating: "4.3", bg: "#ffcdd2" },
    { name: "Truffles", emoji: "🍔", cuisine: "Burger", rating: "4.6", bg: "#dcedc8" },
    { name: "Chianti", emoji: "🍝", cuisine: "Pizza", rating: "4.5", bg: "#ffe0b2" },
    { name: "The Pizza Bakery", emoji: "🍕", cuisine: "Pizza", rating: "4.4", bg: "#ffccbc" },
    { name: "Mamagoto", emoji: "🥡", cuisine: "Chinese", rating: "4.2", bg: "#f8bbd0" },
    { name: "Wow! Momo", emoji: "🥟", cuisine: "Chinese", rating: "4.1", bg: "#fff9c4" },
    { name: "Udupi Upahar", emoji: "🥞", cuisine: "South Indian", rating: "4.3", bg: "#dcedc8" },
    { name: "Vidyarthi Bhavan", emoji: "🫓", cuisine: "South Indian", rating: "4.6", bg: "#ffe0b2" },
    { name: "Nagarjuna", emoji: "🍛", cuisine: "Biryani", rating: "4.4", bg: "#ffccbc" },
    { name: "California Burrito", emoji: "🌯", cuisine: "Mexican", rating: "4.3", bg: "#dcedc8" },
    { name: "Taco Bell", emoji: "🌮", cuisine: "Mexican", rating: "4.0", bg: "#fff9c4" },
    { name: "EatFit", emoji: "🥗", cuisine: "Healthy", rating: "4.2", bg: "#c8e6c9" },
    { name: "FreshMenu", emoji: "🥙", cuisine: "Healthy", rating: "4.1", bg: "#dcedc8" },
    { name: "Corner House", emoji: "🍨", cuisine: "Desserts", rating: "4.7", bg: "#f8bbd0" },
    { name: "Smoor", emoji: "🍫", cuisine: "Desserts", rating: "4.5", bg: "#d7ccc8" },
    { name: "Burger Seigneur", emoji: "🍔", cuisine: "Burger", rating: "4.2", bg: "#ffccbc" },
    { name: "Biryani Zone", emoji: "🍛", cuisine: "Biryani", rating: "4.1", bg: "#ffe0b2" }
];

// ========================================
// FOOD MENUS
// ========================================

const menuTemplates = {

    "Biryani": [
        ["Sides", [
            ["Chicken 65", 220],
            ["Paneer Tikka", 180],
            ["Crispy Corn", 150],
            ["Chicken Kebab", 210],
            ["Veg Manchurian", 160]
        ]],
        ["Sauces & Dips", [
            ["Mint Chutney", 40],
            ["Spicy Mayo", 50],
            ["Raita", 35],
            ["Onion Salad", 30],
            ["Special Gravy", 60]
        ]],
        ["Main Course", [
            ["Chicken Biryani", 280],
            ["Mutton Biryani", 350],
            ["Veg Biryani", 220],
            ["Paneer Biryani", 250],
            ["Egg Biryani", 240]
        ]],
        ["Desserts", [
            ["Gulab Jamun", 80],
            ["Double Ka Meetha", 110],
            ["Shahi Tukda", 120],
            ["Kulfi", 90],
            ["Rasmalai", 100]
        ]]
    ],

    "Pizza": [
        ["Sides", [
            ["Garlic Bread", 149],
            ["Cheese Garlic Bread", 179],
            ["Potato Wedges", 129],
            ["Cheese Balls", 159],
            ["Jalapeno Poppers", 169]
        ]],
        ["Sauces & Dips", [
            ["Cheese Dip", 40],
            ["Peri Peri Dip", 35],
            ["Garlic Mayo", 40],
            ["Marinara Sauce", 35],
            ["Chilli Dip", 30]
        ]],
        ["Main Course", [
            ["Margherita Pizza", 249],
            ["Farmhouse Pizza", 349],
            ["Paneer Tikka Pizza", 329],
            ["Pepperoni Pizza", 399],
            ["Four Cheese Pizza", 379]
        ]],
        ["Desserts", [
            ["Chocolate Brownie", 119],
            ["Choco Lava Cake", 129],
            ["Tiramisu", 169],
            ["Cheesecake", 179],
            ["Ice Cream", 99]
        ]]
    ],

    "Burger": [
        ["Sides", [
            ["French Fries", 99],
            ["Peri Peri Fries", 129],
            ["Cheese Fries", 149],
            ["Onion Rings", 119],
            ["Potato Wedges", 129]
        ]],
        ["Sauces & Dips", [
            ["Cheese Sauce", 40],
            ["BBQ Sauce", 35],
            ["Chipotle Mayo", 40],
            ["Mustard Dip", 30],
            ["Spicy Mayo", 35]
        ]],
        ["Main Course", [
            ["Classic Veg Burger", 149],
            ["Crispy Chicken Burger", 199],
            ["Paneer Burger", 179],
            ["Double Cheese Burger", 229],
            ["Chicken Zinger Burger", 219]
        ]],
        ["Desserts", [
            ["Chocolate Brownie", 99],
            ["Chocolate Shake", 129],
            ["Vanilla Ice Cream", 89],
            ["Oreo Shake", 149],
            ["Chocolate Mousse", 119]
        ]]
    ],

    "South Indian": [
        ["Sides", [
            ["Medu Vada", 70],
            ["Masala Vada", 60],
            ["Gobi 65", 130],
            ["Mini Idli", 90],
            ["Banana Bajji", 65]
        ]],
        ["Sauces & Dips", [
            ["Coconut Chutney", 25],
            ["Tomato Chutney", 25],
            ["Pudina Chutney", 30],
            ["Sambar", 35],
            ["Ghee", 30]
        ]],
        ["Main Course", [
            ["Masala Dosa", 100],
            ["Mysore Masala Dosa", 120],
            ["Set Dosa", 90],
            ["Idli Sambar", 80],
            ["Rava Dosa", 110]
        ]],
        ["Desserts", [
            ["Kesari Bath", 70],
            ["Payasam", 80],
            ["Holige", 90],
            ["Badam Halwa", 110],
            ["Filter Coffee", 40]
        ]]
    ],

    "Chinese": [
        ["Sides", [
            ["Spring Rolls", 140],
            ["Crispy Corn", 130],
            ["Chilli Potato", 150],
            ["Chicken Lollipop", 220],
            ["Veg Momos", 120]
        ]],
        ["Sauces & Dips", [
            ["Schezwan Sauce", 35],
            ["Sweet Chilli Dip", 35],
            ["Garlic Sauce", 30],
            ["Soy Sauce", 25],
            ["Hot Garlic Dip", 40]
        ]],
        ["Main Course", [
            ["Veg Hakka Noodles", 180],
            ["Chicken Fried Rice", 220],
            ["Paneer Chilli", 200],
            ["Veg Manchurian", 190],
            ["Schezwan Rice", 210]
        ]],
        ["Desserts", [
            ["Chocolate Spring Roll", 120],
            ["Honey Noodles", 130],
            ["Brownie", 110],
            ["Ice Cream", 90],
            ["Chocolate Mousse", 120]
        ]]
    ],

    "Mexican": [
        ["Sides", [
            ["Nachos", 149],
            ["Cheese Quesadilla", 179],
            ["Loaded Fries", 159],
            ["Corn Salsa", 99],
            ["Jalapeno Poppers", 149]
        ]],
        ["Sauces & Dips", [
            ["Salsa", 35],
            ["Guacamole", 60],
            ["Sour Cream", 40],
            ["Chipotle Sauce", 35],
            ["Cheese Dip", 45]
        ]],
        ["Main Course", [
            ["Veg Burrito", 249],
            ["Chicken Burrito", 299],
            ["Paneer Tacos", 229],
            ["Mexican Rice Bowl", 259],
            ["Bean Quesadilla", 219]
        ]],
        ["Desserts", [
            ["Churros", 149],
            ["Chocolate Taco", 139],
            ["Brownie", 119],
            ["Caramel Pudding", 99],
            ["Chocolate Shake", 129]
        ]]
    ],

    "Healthy": [
        ["Sides", [
            ["Grilled Corn", 99],
            ["Fruit Bowl", 129],
            ["Roasted Chickpeas", 110],
            ["Sweet Potato Fries", 139],
            ["Hummus & Pita", 159]
        ]],
        ["Sauces & Dips", [
            ["Hummus", 50],
            ["Mint Dressing", 35],
            ["Yoghurt Dip", 40],
            ["Peanut Dressing", 45],
            ["Avocado Dip", 60]
        ]],
        ["Main Course", [
            ["Paneer Salad Bowl", 229],
            ["Grilled Chicken Bowl", 279],
            ["Quinoa Bowl", 249],
            ["Veg Buddha Bowl", 239],
            ["Mexican Bean Bowl", 219]
        ]],
        ["Desserts", [
            ["Fruit Yogurt", 99],
            ["Chia Pudding", 129],
            ["Dark Chocolate Bites", 119],
            ["Fruit Smoothie", 139],
            ["Banana Oats Muffin", 109]
        ]]
    ],

    "Desserts": [
        ["Sides", [
            ["Chocolate Cookies", 90],
            ["Waffles", 150],
            ["Mini Pancakes", 130],
            ["Choco Donuts", 110],
            ["Brownie Bites", 120]
        ]],
        ["Sauces & Dips", [
            ["Chocolate Sauce", 35],
            ["Caramel Sauce", 35],
            ["Strawberry Sauce", 30],
            ["Nutella Dip", 50],
            ["White Chocolate Dip", 45]
        ]],
        ["Main Course", [
            ["Chocolate Brownie", 120],
            ["Belgian Waffle", 180],
            ["Red Velvet Cake", 160],
            ["Chocolate Cheesecake", 190],
            ["Sizzling Brownie", 220]
        ]],
        ["Desserts", [
            ["Gulab Jamun", 80],
            ["Tiramisu", 170],
            ["Chocolate Mousse", 130],
            ["Ice Cream Sundae", 150],
            ["Rasmalai", 110]
        ]]
    ]
};

// ========================================
// COUPONS
// ========================================

const coupons = {
    FIRSTFREE: {
        minimum: 0,
        type: "delivery",
        value: 0
    },

    WELCOME50: {
        minimum: 799,
        type: "percentage",
        value: 50,
        maximum: 200
    },

    FEAST20: {
        minimum: 499,
        type: "percentage",
        value: 20,
        maximum: 150
    },

    YUM10: {
        minimum: 299,
        type: "percentage",
        value: 10,
        maximum: 75
    }
};

// ========================================
// CART FUNCTIONS
// ========================================

function saveCart() {
    localStorage.setItem("foodiegoCart", JSON.stringify(cart));
    updateCartCount();
}

function saveCoupon() {
    localStorage.setItem("foodiegoCoupon", activeCoupon);
}

function getSubtotal() {
    return cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);
}

function getTotalQuantity() {
    return cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);
}

function updateCartCount() {
    const count = getTotalQuantity();

    if ($("cartCount")) {
        $("cartCount").textContent = count;
    }

    if ($("floatingCount")) {
        $("floatingCount").textContent = count;
    }

    if ($("floatingTotal")) {
        $("floatingTotal").textContent = getSubtotal();
    }
}

function getQuantity(id) {
    const item = cart.find(food => food.id === id);
    return item ? item.quantity : 0;
}

function addToCart(food) {
    const existing = cart.find(item => item.id === food.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    saveCart();
    renderMenu();
    renderCheckout();
}

function changeQuantity(id, change) {
    const item = cart.find(food => food.id === id);

    if (!item && change > 0) {
        const restaurant = getCurrentRestaurant();

        const menu = getRestaurantMenu(restaurant);

        const food = menu.find(f => f.id === id);

        if (food) {
            addToCart(food);
        }

        return;
    }

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    saveCart();
    renderMenu();
    renderCheckout();
}

// ========================================
// RESTAURANT FUNCTIONS
// ========================================

function renderRestaurants(search = "", category = "") {
    const list = $("restaurantList");
    if (!list) return;

    const vegOnly = $("homeVegFilter")?.checked || false;

    const filtered = restaurants.filter(r => {
        const matchesSearch =
            r.name.toLowerCase().includes(search.toLowerCase()) ||
            r.cuisine.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
            !category || r.cuisine === category;

        const matchesVeg =
            !vegOnly || !["Biryani", "Chinese", "Burger"].includes(r.cuisine);

        return matchesSearch && matchesCategory && matchesVeg;
    });

    list.innerHTML = "";

    filtered.forEach(r => {
        const card = document.createElement("div");
        card.className = "restaurant-card";

        card.innerHTML = `
            <div class="restaurant-image" style="background:${r.bg}">
                ${r.emoji}
            </div>

            <div class="restaurant-info">
                <h3>${r.name}</h3>
                <p>${r.cuisine} • ⭐ ${r.rating}</p>

                <a class="button"
                   href="menu.html?restaurant=${encodeURIComponent(r.name)}">
                   View Menu →
                </a>
            </div>
        `;

        list.appendChild(card);
    });

    if (!filtered.length) {
        list.innerHTML = "<p>No restaurants found.</p>";
    }
}

function searchCategory(category) {
    location.href = "index.html?category=" + encodeURIComponent(category);
}

// ========================================
// MENU FUNCTIONS
// ========================================

function getCurrentRestaurant() {
    const params = new URLSearchParams(location.search);

    const name = params.get("restaurant");

    return restaurants.find(r => r.name === name) || restaurants[0];
}

function getRestaurantMenu(restaurant) {
    const template = menuTemplates[restaurant.cuisine] || menuTemplates["Pizza"];

    let foods = [];

    template.forEach((category, categoryIndex) => {
        category[1].forEach((item, itemIndex) => {
            const foodName = item[0];

            foods.push({
                id: restaurant.name + "-" + categoryIndex + "-" + itemIndex,
                name: foodName,
                price: item[1],
                category: category[0],
                restaurant: restaurant.name,
                emoji: getFoodEmoji(foodName),
                description: "Freshly prepared and delicious!"
            });
        });
    });

    return foods;
}

function getFoodEmoji(name) {
    const n = name.toLowerCase();

    if (n.includes("pizza")) return "🍕";
    if (n.includes("burger")) return "🍔";
    if (n.includes("biryani")) return "🍚";
    if (n.includes("dosa")) return "🥞";
    if (n.includes("idli")) return "🍘";
    if (n.includes("momo")) return "🥟";
    if (n.includes("noodle")) return "🍜";
    if (n.includes("rice")) return "🍛";
    if (n.includes("fries")) return "🍟";
    if (n.includes("cake")) return "🍰";
    if (n.includes("ice cream")) return "🍨";
    if (n.includes("chocolate")) return "🍫";
    if (n.includes("coffee")) return "☕";
    if (n.includes("salad")) return "🥗";
    if (n.includes("taco")) return "🌮";
    if (n.includes("burrito")) return "🌯";
    if (n.includes("chicken")) return "🍗";
    if (n.includes("paneer")) return "🧀";
    if (n.includes("bread")) return "🍞";

    return "🍽️";
}

function isVegetarian(food) {
    const nonVegWords = [
        "chicken", "mutton", "fish", "prawn",
        "seafood", "egg", "bacon", "ham",
        "meat", "wings", "pepperoni"
    ];

    return !nonVegWords.some(word =>
        food.name.toLowerCase().includes(word)
    );
}

function renderMenu() {
    const container = $("menuItems");
    if (!container) return;

    const restaurant = getCurrentRestaurant();
    const foods = getRestaurantMenu(restaurant);

    const vegOnly = $("menuVegFilter")?.checked || false;

    if ($("restaurantName")) {
        $("restaurantName").textContent =
            restaurant.emoji + " " + restaurant.name;
    }

    container.innerHTML = "";

    const categories = ["Sides", "Sauces & Dips", "Main Course", "Desserts"];

    categories.forEach(category => {
        const filtered = foods.filter(food => {
            return food.category === category &&
                (!vegOnly || isVegetarian(food));
        });

        if (!filtered.length) return;

        const section = document.createElement("div");
        section.className = "menu-category";

        section.innerHTML = `<h2>${category}</h2>`;

        const grid = document.createElement("div");
        grid.className = "food-grid";

        filtered.forEach(food => {
            const quantity = getQuantity(food.id);

            const card = document.createElement("div");
            card.className = "food-card";

            card.innerHTML = `
                <div>
                    <h3>${food.emoji} ${food.name}</h3>
                    <p>${food.description}</p>
                    <span class="price">₹${food.price}</span>
                </div>

                <div class="food-bottom">
                    <span>${isVegetarian(food) ? "🟢 Veg" : "🔴 Non-Veg"}</span>

                    <div class="quantity-control">
                        <button data-cart-id="${food.id}" data-change="-1">−</button>

                        <span>${quantity}</span>

                        <button data-add-id="${food.id}">+</button>
                    </div>
                </div>
            `;

            grid.appendChild(card);
        });

        section.appendChild(grid);
        container.appendChild(section);
    });

    updateCartCount();
}

function findFoodById(id) {
    const restaurant = getCurrentRestaurant();
    return getRestaurantMenu(restaurant).find(food => food.id === id);
}

// ========================================
// COUPON FUNCTIONS
// ========================================

function applyOffer(code) {
    if (!coupons[code]) return;

    activeCoupon = code;
    saveCoupon();

    if ($("couponCode")) {
        $("couponCode").value = code;
    }

    const subtotal = getSubtotal();
    const offer = coupons[code];

    let message = "";

    if (subtotal < offer.minimum) {
        message = `✅ ${code} saved! Add ₹${offer.minimum - subtotal} more to unlock this offer.`;
    } else {
        message = `✅ ${code} selected successfully!`;
    }

    if ($("menuOfferMessage")) {
        $("menuOfferMessage").textContent = message;
    }

    if ($("couponMessage")) {
        $("couponMessage").textContent = message;
    }

    updateBill();
}

function applyCoupon() {
    const code = $("couponCode")?.value.trim().toUpperCase();

    if (!code || !coupons[code]) {
        if ($("couponMessage")) {
            $("couponMessage").textContent = "❌ Invalid coupon code.";
        }
        return;
    }

    activeCoupon = code;
    saveCoupon();

    const offer = coupons[code];
    const subtotal = getSubtotal();

    if (subtotal < offer.minimum) {
        $("couponMessage").textContent =
            `Add ₹${offer.minimum - subtotal} more to unlock this offer.`;
    } else {
        $("couponMessage").textContent =
            "🎉 Coupon applied successfully!";
    }

    updateBill();
}

// ========================================
// CHECKOUT FUNCTIONS
// ========================================

function renderCheckout() {
    const container = $("checkoutItems");
    if (!container) return;

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = `
            <p>Your cart is empty! 😭</p>
            <br>
            <a href="index.html" class="button">Explore Restaurants</a>
        `;
    }

    cart.forEach(item => {
        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div class="cart-item-info">
                <h3>${item.emoji} ${item.name}</h3>
                <p>${item.restaurant}</p>
                <strong>₹${item.price * item.quantity}</strong>
            </div>

            <div class="quantity-control">
                <button data-cart-id="${item.id}" data-change="-1">−</button>
                <span>${item.quantity}</span>
                <button data-cart-id="${item.id}" data-change="1">+</button>
            </div>
        `;

        container.appendChild(div);
    });

    updateBill();
}

function calculateDiscount() {
    const offer = coupons[activeCoupon];

    if (!offer) return 0;

    const subtotal = getSubtotal();

    if (subtotal < offer.minimum) return 0;

    if (offer.type === "delivery") return 0;

    return Math.min(
        subtotal * offer.value / 100,
        offer.maximum
    );
}

function updateBill() {
    const subtotal = getSubtotal();

    let delivery = 40;
    let discount = calculateDiscount();

    if (activeCoupon === "FIRSTFREE" && subtotal >= 0) {
        delivery = 0;
    }

    const total = Math.max(0, subtotal + delivery - discount);

    if ($("itemTotal")) $("itemTotal").textContent = subtotal;
    if ($("deliveryFee")) $("deliveryFee").textContent = delivery;
    if ($("discount")) $("discount").textContent = discount;
    if ($("grandTotal")) $("grandTotal").textContent = total;

    updateCartCount();
}

// ========================================
// PLACE ORDER
// ========================================

function placeOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = $("customerName").value.trim();
    const phone = $("customerPhone").value.trim();
    const address = $("customerAddress").value.trim();
    const payment = $("paymentMethod").value;

    if (!name || !phone || !address || !payment) {
        alert("Please fill in all delivery details.");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    const subtotal = getSubtotal();
    const delivery = activeCoupon === "FIRSTFREE" ? 0 : 40;
    const discount = calculateDiscount();

    const order = {
        orderNumber: "FG" + Date.now().toString().slice(-7),
        name,
        phone,
        address,
        payment,
        items: cart,
        subtotal,
        delivery,
        discount,
        total: subtotal + delivery - discount,
        coupon: activeCoupon,
        date: new Date().toLocaleString()
    };

    localStorage.setItem("foodiegoLastOrder", JSON.stringify(order));

    cart = [];
    activeCoupon = "";

    saveCart();
    saveCoupon();

    location.href = "order.html";
}

function displayOrder() {
    const container = $("orderDetails");
    if (!container) return;

    const order = JSON.parse(
        localStorage.getItem("foodiegoLastOrder")
    );

    if (!order) {
        container.innerHTML = "<p>No recent order found.</p>";
        return;
    }

    let itemsHTML = "";

    order.items.forEach(item => {
        itemsHTML += `
            <p>
                ${item.emoji} ${item.name}
                × ${item.quantity}
                — ₹${item.price * item.quantity}
            </p>
        `;
    });

    container.innerHTML = `
        <h2>Order Details</h2>

        <p><strong>Order ID:</strong> ${order.orderNumber}</p>
        <p><strong>Name:</strong> ${order.name}</p>
        <p><strong>Phone:</strong> ${order.phone}</p>
        <p><strong>Address:</strong> ${order.address}</p>
        <p><strong>Payment:</strong> ${order.payment}</p>
        <p><strong>Date:</strong> ${order.date}</p>

        <hr><br>

        <h3>Ordered Items</h3>
        ${itemsHTML}

        <hr><br>

        <p>Item Total: ₹${order.subtotal}</p>
        <p>Delivery: ₹${order.delivery}</p>
        <p>Discount: -₹${order.discount}</p>

        <h2>Grand Total: ₹${order.total}</h2>
    `;
}

// ========================================
// CLICK HANDLING
// ========================================

document.addEventListener("click", function(event) {

    const addButton = event.target.closest("[data-add-id]");

    if (addButton) {
        const id = addButton.dataset.addId;
        const food = findFoodById(id);

        if (food) {
            addToCart(food);
        }

        return;
    }

    const quantityButton = event.target.closest("[data-cart-id]");

    if (quantityButton) {
        const id = quantityButton.dataset.cartId;
        const change = Number(quantityButton.dataset.change);

        changeQuantity(id, change);
    }
});

// ========================================
// PAGE INITIALIZATION
// ========================================

document.addEventListener("DOMContentLoaded", function() {

    // Home page
    if ($("restaurantList")) {
        const params = new URLSearchParams(location.search);
        const category = params.get("category") || "";

        renderRestaurants("", category);

        $("restaurantSearch").addEventListener("input", function() {
            renderRestaurants(this.value);
        });

        $("homeVegFilter").addEventListener("change", function() {
            renderRestaurants($("restaurantSearch").value);
        });
    }

    // Menu page
    if ($("menuItems")) {
        renderMenu();

        $("menuVegFilter").addEventListener("change", renderMenu);
    }

    // Checkout page
    if ($("checkoutItems")) {
        renderCheckout();

        if ($("couponCode") && activeCoupon) {
            $("couponCode").value = activeCoupon;
        }

        if (activeCoupon && $("couponMessage")) {
            applyCoupon();
        }

        $("checkoutForm").addEventListener("submit", placeOrder);
    }

    // Order page
    if ($("orderDetails")) {
        displayOrder();
    }

    updateCartCount();
});