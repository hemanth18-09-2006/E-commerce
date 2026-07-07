const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    
    if (password.length < 6) {
        alert("⚠️ Password must be at least 6 characters!");
        return;
    }
    
    if (password !== confirmPassword) {
        alert("⚠️ Passwords do not match!");
        return;
    }
    
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.find(user => user.email === email);
    
    if (exists) {
        alert("⚠️ Email already registered!");
        return;
    }
    
    users.push({
        id: Date.now(),
        name,
        email,
        phone,
        password
    });
    
    localStorage.setItem("users", JSON.stringify(users));
    alert("✅ Registration Successful! Please login.");
    window.location = "index.html";
});