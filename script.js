// Pakistani Product Database with Working Images
const products = [
    {
        id: 1,
        title: "Samsung Galaxy Buds Pro",
        category: "electronics",
        price: 24999,
        owner: "TechZone Karachi",
        description: "Premium wireless earbuds with active noise cancellation, 18-hour battery life. Best for calls and music.",
        image: "./assets/airbuds.png",
        rating: 4.5,
        reviews: 128
    },
    {
        id: 2,
        title: "Pakistani Lawn Suit - Summer Collection",
        category: "fashion",
        price: 3999,
        owner: "FashionHub Lahore",
        description: "Beautiful summer lawn suit with intricate embroidery. Premium quality fabric, perfect for daily wear and parties.",
        image: "./assets/suit.png",
        rating: 4.8,
        reviews: 95
    },
    {
        id: 3,
        title: "Xiaomi Smart TV 43-inch",
        category: "electronics",
        price: 74999,
        owner: "ElectroMart Karachi",
        description: "Full HD Android TV with built-in Netflix, YouTube, and voice remote. 2 years warranty.",
        image: "./assets/led.png",
        rating: 4.7,
        reviews: 203
    },
    {
        id: 4,
        title: "Sheesham Wood Coffee Table",
        category: "home",
        price: 15999,
        owner: "HomeDecor Islamabad",
        description: "Solid sheesham wood coffee table with storage drawer. Handcrafted by Pakistani artisans.",
        image: "./assets/table.png",
        rating: 4.3,
        reviews: 67
    },
    {
        id: 5,
        title: "Football Sports Shoes",
        category: "sports",
        price: 4999,
        owner: "SportsGear Lahore",
        description: "Professional football boots with studs, durable and comfortable for all weather.",
        image: "./assets/shoes.png",
        rating: 4.6,
        reviews: 152
    },
    {
        id: 6,
        title: "Apple Watch Series 9",
        category: "electronics",
        price: 119999,
        owner: "iStore Pakistan",
        description: "Smart watch with heart rate monitor, GPS, and fitness tracking. Water resistant.",
        image: "./assets/smartwatch.png",
        rating: 4.9,
        reviews: 310
    },
    {
        id: 7,
        title: "Handmade Pakistani Khussa",
        category: "fashion",
        price: 2499,
        owner: "Footwear PK",
        description: "Handmade traditional leather khussa with beautiful embroidery. Perfect for weddings.",
        image: "./assets/khussa.png",
        rating: 4.7,
        reviews: 88
    },
    {
        id: 8,
        title: "Premium Cotton Bedsheet Set",
        category: "home",
        price: 3999,
        owner: "HomeComfort Karachi",
        description: "100 per cent pure cotton bedsheet set with 2 pillow covers. Soft and breathable.",
        image: "./assets/bedsheet.png",
        rating: 4.5,
        reviews: 112
    },
    {
        id: 9,
        title: "English Willow Cricket Bat",
        category: "sports",
        price: 8999,
        owner: "CricketZone Lahore",
        description: "English willow cricket bat, professional grade. Used by local club players.",
        image: "./assets/bat.png",
        rating: 4.8,
        reviews: 245
    },
    {
        id: 10,
        title: "Professional Hair Dryer",
        category: "electronics",
        price: 5999,
        owner: "BeautyCare Islamabad",
        description: "Professional hair dryer with 3 heat settings and 2 speed settings.",
        image: "./assets/hairdryer.png",
        rating: 4.4,
        reviews: 56
    },
    {
        id: 11,
        title: "Embroidered Shawl - Winter Collection",
        category: "fashion",
        price: 2999,
        owner: "FashionHub Lahore",
        description: "Beautiful embroidered shawl, perfect for winter season. Available in multiple colors.",
        image: "./assets/shawl.png",
        rating: 4.6,
        reviews: 78
    },
    {
        id: 12,
        title: "Modern Sofa Set",
        category: "home",
        price: 89999,
        owner: "HomeDecor Karachi",
        description: "3-seater modern sofa set with premium fabric. Free delivery in Karachi.",
        image: "./assets/sofa.png",
        rating: 4.7,
        reviews: 34
    }
];

// Cart Array
let cart = [];

// DOM Elements
let currentFilter = "all";
let currentIndex = 0;
let filteredProducts = [...products];

// Get Elements
const productsGrid = document.getElementById("productsGrid");
const productImage = document.getElementById("featuredImg");
const productCategory = document.getElementById("productCategory");
const productTitle = document.getElementById("productTitle");
const productDescription = document.getElementById("productDescription");
const productPrice = document.getElementById("productPrice");
const productOwner = document.getElementById("productOwner");
const productRating = document.getElementById("productRating");
const currentIndexSpan = document.getElementById("currentIndex");
const totalProductsSpan = document.getElementById("totalProducts");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const cartIcon = document.getElementById("cartIcon");
const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");
const cartItemsDiv = document.getElementById("cartItems");
const cartCountSpan = document.getElementById("cartCount");
const cartTotalSpan = document.getElementById("cartTotal");
const addToCartFeatured = document.getElementById("addToCartFeatured");

// Fallback images
const fallbackImages = {
    electronics: "https://placehold.co/400x300/1e3a5f/white?text=Electronic+Product",
    fashion: "https://placehold.co/400x300/8b1e3a/white?text=Fashion+Product",
    home: "https://placehold.co/400x300/2d5a27/white?text=Home+Product",
    sports: "https://placehold.co/400x300/1e4a6f/white?text=Sports+Product"
};

// Render All Products in Grid
function renderProductsGrid() {
    let productsToShow = currentFilter === "all" ? products : products.filter(p => p.category === currentFilter);
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:50px;">No products found in this category</div>';
        return;
    }
    
    productsGrid.innerHTML = productsToShow.map(product => `
        <div class="grid-product-card" data-id="${product.id}">
            <img class="grid-product-img" src="${product.image}" alt="${product.title}" loading="lazy" onerror="this.src='${fallbackImages[product.category]}'">
            <div class="grid-product-info">
                <div class="grid-product-title">${product.title}</div>
                <div class="grid-product-price">PKR ${product.price.toLocaleString()}</div>
                <div class="grid-product-owner">Store ${product.owner}</div>
                <button class="grid-add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join("");
}

// Update Filtered Products for Featured Section
function updateFilteredProducts() {
    if (currentFilter === "all") {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(p => p.category === currentFilter);
    }
    
    if (filteredProducts.length === 0) {
        currentIndex = 0;
    } else if (currentIndex >= filteredProducts.length) {
        currentIndex = filteredProducts.length - 1;
    }
    if (currentIndex < 0 && filteredProducts.length > 0) {
        currentIndex = 0;
    }
    
    updateFeaturedDisplay();
    renderProductsGrid();
}

// Update Featured Display
function updateFeaturedDisplay() {
    if (filteredProducts.length === 0) {
        productTitle.textContent = "No products found";
        productDescription.textContent = "Try changing the filter to see products";
        productPrice.textContent = "PKR 0";
        productOwner.innerHTML = '<span class="owner-icon">Store</span><span>No seller</span>';
        productCategory.textContent = "N/A";
        productImage.src = fallbackImages.electronics;
        currentIndexSpan.textContent = "0";
        totalProductsSpan.textContent = "0";
        return;
    }
    
    const product = filteredProducts[currentIndex];
    
    const card = document.querySelector(".product-card");
    if (card) {
        card.style.animation = "none";
        setTimeout(() => {
            card.style.animation = "fadeInUp 0.5s ease";
        }, 10);
    }
    
    productImage.src = product.image;
    productImage.onerror = function() {
        this.src = fallbackImages[product.category];
    };
    productCategory.textContent = getCategoryName(product.category);
    productTitle.textContent = product.title;
    productDescription.textContent = product.description;
    productPrice.textContent = `PKR ${product.price.toLocaleString()}`;
    productOwner.innerHTML = `<span class="owner-icon">Store</span><span>${product.owner}</span>`;
    productRating.innerHTML = getStarRating(product.rating, product.reviews);
    
    currentIndexSpan.textContent = currentIndex + 1;
    totalProductsSpan.textContent = filteredProducts.length;
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        electronics: "Electronics",
        fashion: "Fashion",
        home: "Home and Living",
        sports: "Sports"
    };
    return names[category] || category;
}

// Get Star Rating
function getStarRating(rating, reviews) {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;
    let stars = "";
    for (let i = 0; i < fullStars; i++) stars += "★";
    for (let i = 0; i < emptyStars; i++) stars += "☆";
    return `<span>${stars}</span><span class="rating-count">(${reviews} reviews)</span>`;
}

// Navigation Functions
function nextProduct() {
    if (filteredProducts.length === 0) return;
    if (currentIndex < filteredProducts.length - 1) {
        currentIndex++;
        updateFeaturedDisplay();
    }
}

function prevProduct() {
    if (filteredProducts.length === 0) return;
    if (currentIndex > 0) {
        currentIndex--;
        updateFeaturedDisplay();
    }
}

// Set Filter
function setFilter(filter) {
    currentFilter = filter;
    currentIndex = 0;
    updateFilteredProducts();
    
    document.querySelectorAll(".filter-btn").forEach(btn => {
        if (btn.dataset.filter === filter) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    updateCart();
    showCartNotification();
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountSpan.textContent = totalItems;
    
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalSpan.textContent = `PKR ${totalAmount.toLocaleString()}`;
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        return;
    }
    
    cartItemsDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img class="cart-item-img" src="${item.image}" alt="${item.title}" onerror="this.src='https://placehold.co/70x70/1e3a5f/white?text=Product'">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">PKR ${(item.price).toLocaleString()}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join("");
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function showCartNotification() {
    const notification = document.createElement("div");
    notification.textContent = "Added to cart!";
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #07681b;
        color: white;
        padding: 10px 20px;
        border-radius: 10px;
        z-index: 1001;
        animation: fadeOut 2s ease;
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
}

// ========== CHECKOUT FUNCTIONS ==========

// Show Checkout Modal
function showCheckoutModal() {
    if (cart.length === 0) {
        showToast("Your cart is empty! Add some products first.", "error");
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    let modal = document.getElementById("checkoutModal");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "checkoutModal";
        modal.className = "checkout-modal";
        modal.innerHTML = `
            <div class="checkout-modal-content">
                <h3>Confirm Order</h3>
                <p>Are you sure you want to place this order?</p>
                <div class="order-total">PKR ${total.toLocaleString()}</div>
                <div class="checkout-modal-buttons">
                    <button class="confirm-btn" id="confirmOrderBtn">Confirm Order</button>
                    <button class="cancel-btn" id="cancelOrderBtn">Cancel</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    } else {
        const totalSpan = modal.querySelector(".order-total");
        if (totalSpan) totalSpan.innerHTML = `PKR ${total.toLocaleString()}`;
    }
    
    modal.classList.add("active");
    
    const confirmBtn = document.getElementById("confirmOrderBtn");
    const cancelBtn = document.getElementById("cancelOrderBtn");
    
    const confirmHandler = () => {
        const finalTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        showToast(`Order placed successfully! Total: PKR ${finalTotal.toLocaleString()}`, "success");
        cart = [];
        updateCart();
        modal.classList.remove("active");
        
        confirmBtn.removeEventListener("click", confirmHandler);
        cancelBtn.removeEventListener("click", cancelHandler);
    };
    
    const cancelHandler = () => {
        modal.classList.remove("active");
        confirmBtn.removeEventListener("click", confirmHandler);
        cancelBtn.removeEventListener("click", cancelHandler);
    };
    
    confirmBtn.addEventListener("click", confirmHandler);
    cancelBtn.addEventListener("click", cancelHandler);
}

// Toast Notification
function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = "toast-notification";
    
    const icon = type === "success" ? "✓" : "⚠";
    toast.innerHTML = `${icon} ${message}`;
    
    if (type === "error") {
        toast.style.background = "linear-gradient(135deg, #dc2626, #991b1b)";
    }
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = "slideOutRight 0.3s ease";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add animation style
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========== EVENT LISTENERS ==========

// Cart Sidebar Toggle
cartIcon.addEventListener("click", () => {
    cartSidebar.classList.add("open");
});

closeCart.addEventListener("click", () => {
    cartSidebar.classList.remove("open");
});

// Checkout Button
document.getElementById("checkoutBtn").addEventListener("click", showCheckoutModal);

// Navigation Buttons
prevBtn.addEventListener("click", prevProduct);
nextBtn.addEventListener("click", nextProduct);

// Add to Cart from Featured
addToCartFeatured.addEventListener("click", () => {
    if (filteredProducts.length > 0) {
        addToCart(filteredProducts[currentIndex].id);
    }
});

// Filter Buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        setFilter(btn.dataset.filter);
    });
});

// Keyboard Support
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") prevProduct();
    if (e.key === "ArrowRight") nextProduct();
});

// Initialize
updateFilteredProducts();