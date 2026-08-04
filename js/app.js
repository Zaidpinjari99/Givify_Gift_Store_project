
let cartCount = parseInt(localStorage.getItem('givify_cart_count')) || 0;

//This runs as soon as the page loads
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
});

// Function called when 'Add to Cart' button is clicked
function addCart() {
    // Increment the count
    cartCount++;

    // Save the new count to localStorage so it persists across pages
    localStorage.setItem('givify_cart_count', cartCount);

    // Update the number shown in the navbar
    updateCartUI();

    // Show a simple confirmation message to the user
    // In a student project, a clean alert is effective and simple
    alert("Item added to your gift box! 🎁");
}


 // Updates the cart number display in the navigation bar
 
function updateCartUI() {
    const cartDisplay = document.getElementById('cartCount');
    
    // Check if the element exists to avoid console errors
    if (cartDisplay) {
        cartDisplay.innerText = cartCount;
    }
}


 // Function to clear the cart (can be used on the checkout page)
function clearCart() {
    cartCount = 0;
    localStorage.removeItem('givify_cart_count');
    updateCartUI();
}

 // Simple animation trigger for the navbar on scroll
 // Makes the site feel more modern
window.addEventListener('scroll', () => {
    const header = document.querySelector('.main-header');
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
    } else {
        header.style.boxShadow = "0 2px 5px rgba(0,0,0,0.05)";
    }
});
