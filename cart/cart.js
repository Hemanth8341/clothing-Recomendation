// This file manages the shopping cart functionality. It includes functions to add, remove, and display items in the cart, as well as calculating the total price.

let cart = [];

function addToCart(product) {
    cart.push(product);
    displayCart();
}

function removeFromCart(productId) {
    cart = cart.filter(product => product.id !== productId);
    displayCart();
}

function displayCart() {
    const cartContainer = document.getElementById('cart-items');
    cartContainer.innerHTML = '';

    cart.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('cart-item');
        productElement.innerHTML = `
            <h4>${product.name}</h4>
            <p>Price: $${product.price}</p>
            <button onclick="removeFromCart(${product.id})">Remove</button>
        `;
        cartContainer.appendChild(productElement);
    });

    calculateTotal();
}

function calculateTotal() {
    const total = cart.reduce((sum, product) => sum + product.price, 0);
    document.getElementById('total-price').innerText = `Total: $${total.toFixed(2)}`;
}