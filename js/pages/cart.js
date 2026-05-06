import { cart, getCartTotal, removeFromCart, clearCart, getCartItems, saveCart } from "../core/cart-state.js";

const cartItemsContainer = document.getElementById("cart-items-container");
const summaryTotal = document.getElementById("summary-total");
const summaryCount = document.getElementById("summary-count");
const checkoutForm = document.getElementById("checkout-form-page");

document.addEventListener("DOMContentLoaded", () => {
    renderCartPage();
});

function renderCartPage() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
        <div style="text-align: center; padding: 3rem;">
            <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Tu carrito está vacío.</p>
            <a href="index.html" class="btn-primary" style="text-decoration: none;">Ir a comprar</a>
        </div>
        `;

        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.thumbnail}" alt="${item.title}">
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <p>$${item.price}</p>
                <div class="quantity-controls">
                    <button class="qty-btn minus" data-id="${item.id}">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn plus" data-id="${item.id}">+</button>
                </div>
            </div>
            <div class="cart-item-subtotal">
                <p>Subtotal: $${(item.price * item.quantity).toFixed(2)}</p>
                <button class="delete-btn" data-id="${item.id}">
                    <i data-lucide="trash-2"></i> Eliminar
                </button>
            </div>
        </div>
        `);

        cartItemsContainer.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const isPlus = btn.classList.contains('plus');
                handleQuantityChange(id, isPlus);
            });
        });

        cartItemsContainer.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                handleRemove(id);
            });
        });

        summaryCount.textContent = getCartItems();
        summaryTotal.textContent = `$${getCartTotal()}`;
}   

function handleQuantityChange(productId, isIncrease) {
    const item = cart.find(item => item.id === productId);

    if (item) {
        if (isIncrease) {
            item.quantity += 1;
        } else if (item.quantity > 1) {
            item.quantity -= 1;
        }
        saveCart();
        renderCartPage();
    }
}

function handleRemove(productId) {
    if (window.confirm("¿Estás seguro de que deseas eliminar este producto del carrito?")) {
        removeFromCart(productId);
        renderCartPage();
    }

}