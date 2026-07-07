const addressBox = document.getElementById("address");

// Load saved address
addressBox.value = localStorage.getItem("address") || "";

function saveAddress() {
    const address = addressBox.value.trim();
    
    if (!address) {
        alert("⚠️ Please enter your address!");
        return;
    }
    
    localStorage.setItem("address", address);
    alert("✅ Address Saved Successfully!");
    
    // If coming from checkout, go back
    if (document.referrer.includes("checkout.html")) {
        window.history.back();
    }
}