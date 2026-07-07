const user = JSON.parse(localStorage.getItem("currentUser"));

if (!user) {
    window.location = "index.html";
}

// Product Data with Realistic Images
const products = [
    { 
        id: 1, 
        name: "iPhone 15", 
        price: 69999, 
        category: "Mobiles", 
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&h=300&fit=crop"
    },
    { 
        id: 2, 
        name: "Samsung Galaxy S25", 
        price: 74999, 
        category: "Mobiles", 
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300&h=300&fit=crop"
    },
    { 
        id: 3, 
        name: "Dell Inspiron", 
        price: 55999, 
        category: "Laptops", 
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=300&h=300&fit=crop"
    },
    { 
        id: 4, 
        name: "HP Pavilion", 
        price: 62999, 
        category: "Laptops", 
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=300&h=300&fit=crop"
    },
    { 
        id: 5, 
        name: "Nike Air Max", 
        price: 3999, 
        category: "Shoes", 
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop"
    },
    { 
        id: 6, 
        name: "Puma RS-X", 
        price: 3499, 
        category: "Shoes", 
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=300&h=300&fit=crop"
    },
    { 
        id: 7, 
        name: "Apple Watch", 
        price: 2999, 
        category: "Watches", 
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&h=300&fit=crop"
    },
    { 
        id: 8, 
        name: "Bluetooth Speaker", 
        price: 1999, 
        category: "Electronics", 
        image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=300&h=300&fit=crop"
    },
    { 
        id: 9, 
        name: "Samsung TV", 
        price: 45999, 
        category: "Electronics", 
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=300&fit=crop"
    },
    { 
        id: 10, 
        name: "Adidas Ultraboost", 
        price: 2999, 
        category: "Shoes", 
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop"
    },
    { 
        id: 11, 
        name: "MacBook Air", 
        price: 89999, 
        category: "Laptops", 
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop"
    },
    { 
        id: 12, 
        name: "OnePlus 12", 
        price: 64999, 
        category: "Mobiles", 
        image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=300&h=300&fit=crop"
    },
    { 
        id: 13, 
        name: "Levi's Jeans", 
        price: 2499, 
        category: "Fashion", 
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=300&fit=crop"
    },
    { 
        id: 14, 
        name: "Polo T-Shirt", 
        price: 1499, 
        category: "Fashion", 
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop"
    },
    { 
        id: 15, 
        name: "Leather Jacket", 
        price: 3999, 
        category: "Fashion", 
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=300&fit=crop"
    },
    { 
        id: 16, 
        name: "Smart Watch Pro", 
        price: 4999, 
        category: "Watches", 
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop"
    },
    { 
        id: 17, 
        name: "Wireless Earbuds", 
        price: 1499, 
        category: "Electronics", 
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop"
    },
    { 
        id: 18, 
        name: "Gaming Chair", 
        price: 9999, 
        category: "Furniture", 
        image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=300&h=300&fit=crop"
    },
    { 
        id: 19, 
        name: "Coffee Maker", 
        price: 3499, 
        category: "Home Appliances", 
        image: "https://images.unsplash.com/photo-1572119865084-43c285814d63?w=300&h=300&fit=crop"
    },
    { 
        id: 20, 
        name: "Backpack", 
        price: 1999, 
        category: "Fashion", 
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop"
    }
];

const productContainer = document.getElementById("products");
const cartCount = document.getElementById("cartCount");

// Get category filter from localStorage
const categoryFilter = localStorage.getItem("categoryFilter");
const searchQuery = localStorage.getItem("searchQuery");

function loadProducts(list, category = null) {
    productContainer.innerHTML = "";
    
    if (!list || list.length === 0) {
        productContainer.innerHTML = `
            <div style="text-align:center; padding:60px 20px; grid-column: 1/-1;">
                <h3 style="color:#666;">😕 No products found</h3>
                <p style="margin-top:10px; color:#999;">Try a different category or search term</p>
                <a href="products.html" style="display:inline-block; margin-top:20px; padding:10px 30px; background:#2874F0; color:white; text-decoration:none; border-radius:8px;">
                    View All Products
                </a>
            </div>
        `;
        return;
    }
    
    // Add category title if filtering
    if (category) {
        productContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align:center; margin-bottom:10px;">
                <h2 style="color:#2874F0; font-size:28px;">📂 ${category}</h2>
                <p style="color:#666; margin-top:5px;">${list.length} products found</p>
                <button onclick="clearCategoryFilter()" style="margin-top:10px; padding:8px 20px; background:#e74c3c; color:white; border:none; border-radius:6px; cursor:pointer; font-size:14px;">
                    ✕ Clear Filter
                </button>
                <hr style="margin:15px auto; max-width:100px; border:2px solid #2874F0;">
            </div>
        `;
    }
    
    list.forEach(product => {
        productContainer.innerHTML += `
            <div class="card">
                <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://picsum.photos/300?random=${product.id}'">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <h4>₹${Number(product.price).toLocaleString()}</h4>
                <button onclick="addToCart(${product.id})">🛒 Add To Cart</button>
            </div>
        `;
    });
}

// Determine which products to show
let filteredProducts = [...products];

if (categoryFilter) {
    // Filter by category
    filteredProducts = products.filter(p => 
        p.category.toLowerCase() === categoryFilter.toLowerCase()
    );
    loadProducts(filteredProducts, categoryFilter);
    // Clear category filter after use (so refresh shows all)
    localStorage.removeItem("categoryFilter");
} else if (searchQuery) {
    // Filter by search
    filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
    loadProducts(filteredProducts);
    localStorage.removeItem("searchQuery");
} else {
    // Show all products
    loadProducts(products);
}

function clearCategoryFilter() {
    localStorage.removeItem("categoryFilter");
    window.location.href = "products.html";
}

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const product = products.find(p => p.id === id);
    
    if (!product) {
        alert("❌ Product not found!");
        return;
    }
    
    const cartItem = {
        id: product.id,
        name: product.name || "Unknown Product",
        price: Number(product.price) || 0,
        category: product.category || "Uncategorized",
        image: product.image || "https://picsum.photos/300?random=1",
        quantity: 1
    };
    
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push(cartItem);
    }
    
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
    alert(`✅ ${product.name} added to cart!`);
}

function updateCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartCount.textContent = cart.length;
}

updateCart();

// Live search
document.getElementById("search").addEventListener("keyup", function() {
    const value = this.value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(value) ||
        p.category.toLowerCase().includes(value)
    );
    loadProducts(filtered);
});

// Show search query in input if exists
if (searchQuery) {
    document.getElementById("search").value = searchQuery;
}