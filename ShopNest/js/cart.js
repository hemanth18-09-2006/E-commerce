const cartContainer = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

function loadCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartContainer.innerHTML = "";
    let total = 0;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div style="text-align:center; padding:40px;">
                <h3 style="color:#666;">🛒 Your Cart is Empty</h3>
                <p style="margin-top:10px; color:#999;">Start shopping to add items!</p>
            </div>
        `;
        totalPrice.textContent = "Total: ₹0";
        return;
    }
    
    cart.forEach((item, index) => {
        // Validate item data
        const itemName = item.name || "Unknown Product";
        const itemPrice = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 1;
        const itemTotal = itemPrice * quantity;
        total += itemTotal;
        
        cartContainer.innerHTML += `
            <div class="cart-card">
                <img src="${item.image || 'https://picsum.photos/300?random=1'}" alt="${itemName}">
                <h3>${itemName}</h3>
                <p>₹${itemPrice.toLocaleString()} × ${quantity}</p>
                <p style="font-weight:bold; color:#2874F0;">₹${itemTotal.toLocaleString()}</p>
                <button onclick="removeItem(${index})">🗑️ Remove</button>
            </div>
        `;
    });
    
    totalPrice.textContent = `Total: ₹${total.toLocaleString()}`;
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    updateNavCart();
}

function goToCheckout() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length > 0) {
        // Validate cart items before checkout
        const validCart = cart.filter(item => {
            return item.name && Number(item.price) > 0;
        });
        
        if (validCart.length !== cart.length) {
            alert("⚠️ Some items in your cart have invalid data. Please remove them and try again.");
            return;
        }
        
        window.location.href = "checkout.html";
    } else {
        alert("🛒 Your cart is empty!");
    }
}

function updateNavCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const countEl = document.getElementById("navCartCount");
    if (countEl) countEl.textContent = cart.length;
}

loadCart();
updateNavCart();