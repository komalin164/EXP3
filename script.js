let cart = [];

const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const closeModal = document.querySelector(".close");
const cartItemsList = document.getElementById("cartItems");
const totalPriceElement = document.getElementById("totalPrice");
const checkoutBtn = document.getElementById("checkoutBtn");

// Add to Cart functionality
document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
        const product = {
            id: button.getAttribute("data-id"),
            name: button.getAttribute("data-name"),
            price: parseFloat(button.getAttribute("data-price")),
        };
        cart.push(product);
        updateCart();
    });
});

// Update cart and button display
function updateCart() {
    let total = 0;
    cartItemsList.innerHTML = "";

    cart.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - $${item.price}`;
        cartItemsList.appendChild(li);
        total += item.price;
    });

    totalPriceElement.textContent = total.toFixed(2);
    cartBtn.textContent = `View Cart (${cart.length})`;
}

// Open Cart Modal
cartBtn.addEventListener("click", () => {
    cartModal.style.display = "flex";
});

// Close Cart Modal
closeModal.addEventListener("click", () => {
    cartModal.style.display = "none";
});

// Checkout
checkoutBtn.addEventListener("click", () => {
    alert("Proceeding to Checkout");
    cart = [];  // Clear the cart
    updateCart();  // Update cart view
    cartModal.style.display = "none";  // Close the modal
});
