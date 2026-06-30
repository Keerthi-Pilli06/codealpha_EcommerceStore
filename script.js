// State & LocalStorage Management
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = Number(localStorage.getItem("total")) || 0;
let currentUser = localStorage.getItem("user") || null;

// --- AUTHENTICATION FLOWS ---
function checkAuth() {
    const authView = document.getElementById("auth-view");
    const appView = document.getElementById("app-view");
    const userDisplay = document.getElementById("user-display");

    if (currentUser) {
        authView.classList.add("hidden");
        appView.classList.remove("hidden");
        userDisplay.innerText = `Welcome, ${currentUser}!`;
        fetchProducts();
    } else {
        authView.classList.remove("hidden");
        appView.classList.add("hidden");
    }
}

function toggleAuthForms() {
    document.getElementById("login-form").classList.toggle("hidden");
    document.getElementById("register-form").classList.toggle("hidden");
}

function loginUser() {
    const email = document.getElementById("login-email").value.trim();
    if (!email) return alert("Please fill in login credentials!");
    
    currentUser = email.split('@')[0]; // Simple mock username extraction
    localStorage.setItem("user", currentUser);
    checkAuth();
}

function registerUser() {
    const name = document.getElementById("reg-name").value.trim();
    if (!name) return alert("Please fill in registration details!");
    
    currentUser = name;
    localStorage.setItem("user", currentUser);
    checkAuth();
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem("user");
    clearCart(); // Auto clear state on exit
    checkAuth();
}

// --- STORE LOGIC ---
function fetchProducts() {
    fetch("http://localhost:5000/products")
        .then(response => response.json())
        .then(data => {
            let productsDiv = document.getElementById("products");
            productsDiv.innerHTML = "";

            data.forEach(product => {
                productsDiv.innerHTML += `
                    <div class="product-card">
                        <img class="product-img" src="${product.img}" alt="${product.name}">
                        <div class="product-info">
                            <h4>${product.name}</h4>
                            <p>₹${product.price}</p>
                            <button onclick="addToCart('${product.name}', ${product.price})">Add to Cart</button>
                        </div>
                    </div>
                `;
            });
            updateCartUI();
        })
        .catch(err => console.log("Make sure server.js backend is live!", err));
}

function addNewProduct() {
    const nameInput = document.getElementById("new-name");
    const priceInput = document.getElementById("new-price");
    const imgInput = document.getElementById("new-img");

    if (!nameInput.value || !priceInput.value) return alert("Fill Name and Price!");

    fetch("http://localhost:5000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: nameInput.value,
            price: priceInput.value,
            img: imgInput.value
        })
    })
    .then(res => res.json())
    .then(() => {
        nameInput.value = "";
        priceInput.value = "";
        imgInput.value = "";
        fetchProducts();
    });
}

// --- CART & ORDER CANCEL LOGIC ---
function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    saveCartState();
}

function cancelItem(index) {
    // Deduct price and remove individual item from array
    total -= cart[index].price;
    cart.splice(index, 1);
    saveCartState();
}

function saveCartState() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("total", total);
    updateCartUI();
}

function updateCartUI() {
    let cartDiv = document.getElementById("cart-items");
    let totalSpan = document.getElementById("cart-total");

    cartDiv.innerHTML = cart.length === 0 ? "<p style='color:#7f8c8d; text-align:center;'>Empty Cart</p>" : "";

    cart.forEach((item, index) => {
        cartDiv.innerHTML += `
            <div class="cart-item">
                <span>📦 ${item.name}</span>
                <span>₹${item.price} 
                    <button class="cancel-item-btn" onclick="cancelItem(${index})" title="Cancel Item">×</button>
                </span>
            </div>
        `;
    });
    totalSpan.innerText = total;
}

function clearCart() {
    cart = [];
    total = 0;
    localStorage.removeItem("cart");
    localStorage.removeItem("total");
    updateCartUI();
}

// Initialize application security routing on load
checkAuth();