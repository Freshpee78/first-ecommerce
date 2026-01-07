// ================= PRODUCT DATA =================
const products = [
    { id: 1, name: 'Retro British Black Shoe', price: 30, image: 'images/snek6.jpeg' },
    { id: 2, name: 'Men Mesh Sneakers for All Season', price: 33, image: 'images/snek8.jpeg' },
    { id: 3, name: 'New Trendy Versatile Sports Sneakers', price: 22, image: 'images/snek9.jpeg' },
    { id: 4, name: 'Casual Loafers', price: 30, image: 'images/snek10.jpeg' },
    { id: 5, name: 'Chunky Sole Sneakers', price: 35, image: 'images/snek11.jpeg' },
    { id: 6, name: 'Mid Top Sneakers', price: 25, image: 'images/snek12.jpeg' },
    { id: 7, name: 'Lace Up Sneakers', price: 22, image: 'images/snek13.jpeg' },
    { id: 8, name: 'High-Top Skate Shoe', price: 26, image: 'images/snek14.jpeg' },
    { id: 9, name: 'Flat Sneakers', price: 25, image: 'images/snek15.jpeg' },
    { id: 10, name: 'Palm Slippers', price: 36, image: 'images/snek21.jpeg' },
    { id: 11, name: 'Slip-on Business Sneakers', price: 40, image: 'images/snek22.jpeg' },
    { id: 12, name: 'Summer Sandals', price: 25, image: 'images/snek23.jpeg' },
    { id: 13, name: 'High Heel Boot', price: 52, image: 'images/snek24.jpeg' },
    { id: 14, name: 'Timberland Shoe', price: 40, image: 'images/snek25.jpeg' },
    { id: 15, name: 'Men Sandals', price: 36, image: 'images/snek26.jpeg' },
    { id: 16, name: 'Crocodile Loafers', price: 37, image: 'images/snek27.jpeg' },
    { id: 17, name: 'Fashion Sandals', price: 46, image: 'images/snek28.jpeg' },
    { id: 18, name: 'Wingtip Shoe', price: 36, image: 'images/snek29.jpeg' },
    { id: 19, name: 'Casual Sports Sneakers', price: 25, image: 'images/snek41.jpeg' },
    { id: 20, name: 'Casual Loafers', price: 43, image: 'images/snek42.jpeg' },
    { id: 21, name: 'Palm Slippers', price: 29, image: 'images/snek43.jpeg' },
    { id: 22, name: 'Chelsea Boot', price: 45, image: 'images/snek44.jpeg' },
    { id: 23, name: 'Moccasin Shoe', price: 30, image: 'images/snek45.jpeg' },
    { id: 24, name: 'Men Boot', price: 39, image: 'images/snek46.jpeg' }
];

// ================= CART =================
let cart = [];

// ================= DOM =================
const cartIcon = document.querySelector('.cart-icon');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.querySelector('.close-cart');
const cartItemsDiv = document.getElementById('cartItems');
const cartCount = document.querySelector('.cart-count');
const totalPriceEl = document.querySelector('.total-price');

// ================= CART OPEN / CLOSE =================
cartIcon.onclick = () => {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
};

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
}

closeCartBtn.onclick = closeCart;
cartOverlay.onclick = closeCart;

// ================= SIZE + ADD TO CART =================
document.querySelectorAll('.product-card').forEach(card => {
    let selectedSize = null;

    const sizeBtns = card.querySelectorAll('.size-btn');
    const addBtn = card.querySelector('.add-to-cart');

    sizeBtns.forEach(btn => {
        btn.onclick = () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedSize = btn.textContent;
        };
    });

    addBtn.onclick = () => {
        if (!selectedSize) {
            alert('Please select a size first');
            return;
        }

        const productId = Number(card.dataset.id);
        const product = products.find(p => p.id === productId);

        addToCart(product, selectedSize);
    };
});

// ================= ADD TO CART =================
function addToCart(product, size) {
    const existing = cart.find(
        item => item.id === product.id && item.size === size
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            size,
            quantity: 1
        });
    }

    updateCart();
}

// ================= UPDATE CART =================
function updateCart() {
    cartItemsDiv.innerHTML = '';

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartCount.textContent = 0;
        totalPriceEl.textContent = '$0.00';
        return;
    }

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItemsDiv.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" class="cart-item-image">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Size: <strong>${item.size}</strong></p>
                    <p class="cart-item-price">$${item.price}</p>
                    <div class="cart-item-actions">
                        <button class="quantity-btn" onclick="changeQty(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="changeQty(${index}, 1)">+</button>
                        <button class="remove-item" onclick="removeItem(${index})">Remove</button>
                    </div>
                </div>
            </div>
        `;
    });

    cartCount.textContent = count;
    totalPriceEl.textContent = `$${total.toFixed(2)}`;
}

// ================= CART ACTIONS =================
function changeQty(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// ================= CHECKOUT =================
document.querySelector('.checkout-btn').onclick = () => {
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }

    alert(`Thank you! Total: ${totalPriceEl.textContent}`);
    cart = [];
    updateCart();
    closeCart();
};

// INIT
updateCart();
