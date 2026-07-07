function loadCheckout() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const checkoutItems = document.getElementById("checkoutItems");
    const totalAmount = document.getElementById("totalAmount");
    
    let total = 0;
    checkoutItems.innerHTML = "";
    
    if (cart.length === 0) {
        checkoutItems.innerHTML = `
            <div style="text-align:center; padding:20px;">
                <h3 style="color:#666;">🛒 Your Cart is Empty</h3>
            </div>
        `;
        totalAmount.textContent = "Total: ₹0";
        return;
    }
    
    // Validate cart items
    let hasError = false;
    cart.forEach(item => {
        const itemName = item.name || "Unknown";
        const itemPrice = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 1;
        const itemTotal = itemPrice * quantity;
        total += itemTotal;
        
        if (!item.name || itemPrice === 0) {
            hasError = true;
        }
        
        checkoutItems.innerHTML += `
            <div style="display:flex; justify-content:space-between; padding:12px 0; border-bottom:1px solid #eee;">
                <span>${itemName} × ${quantity}</span>
                <span style="font-weight:bold;">₹${itemTotal.toLocaleString()}</span>
            </div>
        `;
    });
    
    if (hasError) {
        checkoutItems.innerHTML += `
            <div style="margin-top:15px; padding:15px; background:#fff3cd; border-radius:8px; color:#856404;">
                ⚠️ Some items have invalid data. Please go back and fix your cart.
            </div>
        `;
    }
    
    // Show saved address
    const address = localStorage.getItem("address") || "No address saved";
    checkoutItems.innerHTML += `
        <div style="margin-top:15px; padding:15px; background:#f8f9fa; border-radius:8px;">
            <strong>📦 Delivery Address:</strong>
            <p style="margin-top:5px; color:#555;">${address}</p>
        </div>
    `;
    
    totalAmount.textContent = `Total: ₹${total.toLocaleString()}`;
    window.cart = cart;
    window.total = total;
}

function placeOrder() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    if (cart.length === 0) {
        alert("🛒 Your cart is empty!");
        return;
    }
    
    // Validate cart items
    const validCart = cart.filter(item => {
        return item.name && Number(item.price) > 0;
    });
    
    if (validCart.length !== cart.length) {
        alert("⚠️ Some items in your cart have invalid data. Please remove them and try again.");
        return;
    }
    
    const address = localStorage.getItem("address");
    if (!address || address.trim() === "") {
        alert("📍 Please add your delivery address first!");
        window.location.href = "address.html";
        return;
    }
    
    let total = 0;
    validCart.forEach(item => {
        total += Number(item.price) * (Number(item.quantity) || 1);
    });
    
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    
    let order = {
        orderId: "ORD" + Date.now(),
        date: new Date().toLocaleString(),
        items: validCart.map(item => ({
            name: item.name,
            price: Number(item.price),
            quantity: Number(item.quantity) || 1,
            category: item.category || "Uncategorized"
        })),
        total: total,
        status: "Placed",
        address: address
    };
    
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");
    
    alert("✅ Order Placed Successfully!");
    window.location.href = "orders.html";
}

loadCheckout();