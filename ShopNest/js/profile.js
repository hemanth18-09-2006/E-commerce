let user = JSON.parse(localStorage.getItem("currentUser"));

if (!user) {
    window.location = "index.html";
}

document.getElementById("name").value = user?.name || "";
document.getElementById("email").value = user?.email || "";

function updateProfile() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    
    if (!name || !email) {
        alert("⚠️ Please fill all fields!");
        return;
    }
    
    // Update current user
    user.name = name;
    user.email = email;
    localStorage.setItem("currentUser", JSON.stringify(user));
    
    // Update in users list
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const index = users.findIndex(u => u.email === user.email);
    if (index !== -1) {
        users[index].name = name;
        users[index].email = email;
        localStorage.setItem("users", JSON.stringify(users));
    }
    
    alert("✅ Profile Updated Successfully!");
}