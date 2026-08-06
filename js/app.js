// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem('givify_cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    // If we are on the cart page, render the items
    if (document.getElementById('cartItemsContainer')) {
        renderCart();
    }
});

// Function called when 'Add to Cart' button is clicked
function addCart() {
    // Get the product card element that was clicked
    const button = event.target;
    const card = button.closest('.product-card');
    
    // Extract data
    const name = card.querySelector('h3').innerText;
    const priceText = card.querySelector('.product-price').innerText;
    const price = parseInt(priceText.replace('₹', ''));
    const image = card.querySelector('img').src;

    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(item => item.name === name);

    if (existingItemIndex > -1) {
        // Increase quantity if already there
        cart[existingItemIndex].quantity += 1;
    } else {
        // Add new object if not there
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }

    saveAndRefresh();
    alert(name + " added to your gift box! 🎁");
}

// Save to localStorage and update all UI elements
function saveAndRefresh() {
    localStorage.setItem('givify_cart', JSON.stringify(cart));
    updateCartUI();
    if (document.getElementById('cartItemsContainer')) {
        renderCart();
    }
}

function updateCartUI() {
    const cartDisplay = document.getElementById('cartCount');
    if (cartDisplay) {
        // Calculate total items (sum of quantities)
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartDisplay.innerText = totalItems;
    }
}

// Logic for the Cart Page
function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const subtotalEl = document.getElementById('subtotalPrice');
    const totalEl = document.getElementById('totalPrice');
    
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `<div style="text-align:center; padding: 40px;">
            <p style="font-size: 1.2rem; color: var(--text-light);">Your cart is empty.</p>
            <a href="products.html" class="btn btn-primary" style="margin-top:20px; display:inline-block;">Shop Now</a>
        </div>`;
        subtotalEl.innerText = "₹0";
        totalEl.innerText = "₹0";
        return;
    }

    let cartHTML = '';
    let subtotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        cartHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p style="color: var(--text-light); font-size: 0.9rem;">
                        Qty: ${item.quantity} 
                        <button onclick="changeQuantity(${index}, 1)" style="border:none; background:none; cursor:pointer; color:var(--primary-color); font-weight:bold; padding:0 5px;">+</button>
                        <button onclick="changeQuantity(${index}, -1)" style="border:none; background:none; cursor:pointer; color:var(--primary-color); font-weight:bold; padding:0 5px;">-</button>
                    </p>
                    <button onclick="removeItem(${index})" style="background:none; border:none; color:red; cursor:pointer; font-size:0.8rem; padding:0; margin-top:5px;">Remove</button>
                </div>
                <p class="item-price">₹${itemTotal}</p>
            </div>
        `;
    });

    container.innerHTML = cartHTML + `
        <div style="margin-top: 20px;">
            <a href="products.html" class="text-link">← Continue Shopping</a>
        </div>
    `;

    subtotalEl.innerText = "₹" + subtotal;
    totalEl.innerText = "₹" + subtotal; // Assuming no tax/shipping for demo
}

function removeItem(index) {
    cart.splice(index, 1);
    saveAndRefresh();
}

function changeQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity < 1) {
        removeItem(index);
    } else {
        saveAndRefresh();
    }
}

function clearCart() {
    cart = [];
    localStorage.removeItem('givify_cart');
    updateCartUI();
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.main-header');
    if (header) {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
        } else {
            header.style.boxShadow = "0 2px 5px rgba(0,0,0,0.05)";
        }
    }
});