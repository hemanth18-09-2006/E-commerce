const user = JSON.parse(localStorage.getItem("currentUser"));

if (!user) {
    window.location = "index.html";
}

document.getElementById("username").innerHTML = `👋 Hi, ${user.name}`;

// Update cart count in nav
function updateNavCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const countEl = document.getElementById("navCartCount");
    if (countEl) countEl.textContent = cart.length;
}
updateNavCart();

document.getElementById("logoutBtn").addEventListener("click", function() {
    localStorage.removeItem("currentUser");
    window.location = "index.html";
});

// Search functionality
document.getElementById("homeSearch")?.addEventListener("keyup", function(e) {
    if (e.key === "Enter") {
        const query = this.value.trim();
        if (query) {
            localStorage.setItem("searchQuery", query);
            window.location = "products.html";
        }
    }
});

// Category navigation function
function goToCategory(category) {
    localStorage.setItem("categoryFilter", category);
    window.location = "products.html";
}