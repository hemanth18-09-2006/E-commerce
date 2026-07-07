const ordersList = document.getElementById("ordersList");
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// Filter out invalid orders
orders = orders.filter(order => {
    if (!order.items || !Array.isArray(order.items)) return false;
    return order.items.some(item => item.name && Number(item.price) > 0);
});

// Save cleaned orders back
localStorage.setItem("orders", JSON.stringify(orders));

if (orders.length === 0) {
    ordersList.innerHTML = `
        <div style="text-align:center; padding:60px 20px;">
            <h3 style="color:#666;">📦 No Orders Found</h3>
            <p style="margin-top:10px; color:#999;">Start shopping to place your first order!</p>
            <a href="products.html" style="display:inline-block; margin-top:20px; padding:12px 30px; background:#2874F0; color:white; text-decoration:none; border-radius:8px;">
                Shop Now
            </a>
        </div>
    `;
} else {
    orders.reverse().forEach(order => {
        // Skip orders with no valid items
        const validItems = order.items.filter(item => item.name && Number(item.price) > 0);
        if (validItems.length === 0) return;
        
        let itemsHtml = "";
        validItems.forEach(item => {
            const price = Number(item.price) || 0;
            const quantity = Number(item.quantity) || 1;
            itemsHtml += `
                <li>${item.name} × ${quantity} - ₹${(price * quantity).toLocaleString()}</li>
            `;
        });
        
        if (itemsHtml === "") return;
        
        const total = validItems.reduce((sum, item) => {
            return sum + (Number(item.price) || 0) * (Number(item.quantity) || 1);
        }, 0);
        
        ordersList.innerHTML += `
            <div class="order-card">
                <h3>📋 Order ID: ${order.orderId || "N/A"}</h3>
                <p><strong>📅 Date:</strong> ${order.date || "N/A"}</p>
                <p><strong>📍 Address:</strong> ${order.address || "N/A"}</p>
                <p><strong>📊 Status:</strong> <span style="color:#27ae60; font-weight:bold;">${order.status || "Placed"}</span></p>
                <p><strong>💰 Total:</strong> ₹${total.toLocaleString()}</p>
                <h4 style="margin-top:10px;">🛍️ Products:</h4>
                <ul>${itemsHtml}</ul>
                <hr>
            </div>
        `;
    });
}