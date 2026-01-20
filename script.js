  
const products = [
    { id: 1, name: 'Custom Photo Mug', price: 399, img: 'https://www.incrediblegifts.in/wp-content/uploads/2022/08/11.jpg'},
    { id: 2, name: 'Personalized T-Shirt', price: 699, img: 'https://i.pinimg.com/736x/e0/2d/f8/e02df8d6ff65c67f8a4990e4a868e488.jpg' },
    { id: 3, name: 'Custom Phone Case', price: 299, img: 'https://ideas.shutterfly.com/wp-content/uploads/2019/09/22_01_SFLY_SOB_LS_01-2-scaled.jpg' },
    { id: 4, name: 'Personalized Poster', price: 259, img: 'https://macorner.co/cdn/shop/products/Family-New-Version-Personalized-PosterCanvas-Anniversary-Birthday-Home-Decor-Gift-For-Family-Sisters-Brothers-Siblings-Family-Members_2.jpg?v=1710601019&width=1445' },
    { id: 5, name: 'Custom Keychain', price: 199, img: 'https://coolvibe.in/wp-content/uploads/2024/03/il_1140xN.5615311145_4fhp.jpg' },
    { id: 6, name: 'Personalized Cushion', price: 499, img: 'https://images.zoomin.com/photo_cushion_fur_snowy_white/1.0.0/product_images/web/cover.jpg' },
   
   
];

let cart = [];
let currentProductId = null;


const productsGrid = document.getElementById('productsGrid');
const cartCount = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const customizeModal = document.getElementById('customizeModal');
const feedbackSuccessModal = document.getElementById('feedbackSuccessModal');
const successModal = document.getElementById('successModal');
const cartLink = document.getElementById('cartLink');


document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartCount();
    setupNavigation();
    setupCustomizationPreview();
});

function loadProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.img}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">₹${product.price}</div>
                <div style="margin-bottom: 15px;">
                    <button class="customize-btn" onclick="openCustomize(${product.id})">
                        <i class="fas fa-magic"></i> Customize
                    </button>
                    <button class="add-to-cart" onclick="addToCart(${product.id})" style="width: auto; padding: 12px 20px;">
                        <i class="fas fa-cart-plus"></i> Quick Add
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}


function submitFeedback(event) {
    event.preventDefault();

    const name = document.getElementById("feedbackName").value;
    const email = document.getElementById("feedbackEmail").value;
    const mobile = document.getElementById("feedbackMobile").value;
    const rating = document.getElementById("feedbackRating").value;
    const product = document.getElementById("feedbackProduct").value || "Not specified";
    const message = document.getElementById("feedbackMessage").value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address");
        return;
    }

    const mobilePattern = /^[6-9]\d{9}$/;
    if (!mobilePattern.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number");
        return;
    }

    const dateTime = new Date().toLocaleString();
    let feedbackText = "CUSTOM GIFTS - FEEDBACK\n";
    feedbackText += "----------------------------\n";
    feedbackText += "Date & Time : " + dateTime + "\n";
    feedbackText += "Name        : " + name + "\n";
    feedbackText += "Email       : " + email + "\n";
    feedbackText += "Mobile      : " + mobile + "\n";
    feedbackText += "Rating      : " + rating + "/5\n";
    feedbackText += "Product     : " + product + "\n\n";
    feedbackText += "Feedback:\n" + message + "\n";
    feedbackText += "----------------------------\n";

    const blob = new Blob([feedbackText], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "feedback_" + Date.now() + ".txt";
    link.click();

    alert("Thank you for your feedback!");

    document.querySelector(".feedback-form").reset();

    document.getElementById("feedbackSuccessModal").style.display = "block";
}


function openCustomize(productId) {
    currentProductId = productId;
    const product = products.find(p => p.id === productId);
    document.getElementById('customizeTitle').textContent = `Customize ${product.name}`;
    customizeModal.style.display = 'block';
    document.getElementById('customText').focus();
}

function closeCustomize() {
    customizeModal.style.display = 'none';
    document.getElementById('customizeForm').reset();
    updatePreview();
}

function addCustomizedToCart(event) {
    event.preventDefault();
    const customData = {
        text: document.getElementById('customText').value,
        photo: document.getElementById('customPhoto').value,
        font: document.getElementById('customFont').value,
        color: document.getElementById('customColor').value
    };
    const product = products.find(p => p.id === currentProductId);
    const customizedItem = {
        ...product,
        quantity: 1,
        customization: customData,
        name: `${product.name} (Custom: "${customData.text}")`
    };
    cart.push(customizedItem);
    updateCartCount();
    closeCustomize();
    showNotification(`Customized ${product.name} added to cart!`);
}

function setupCustomizationPreview() {
    const inputs = ['customText', 'customFont', 'customColor'];
    inputs.forEach(id => {
        document.getElementById(id).addEventListener('input', updatePreview);
    });
}

function updatePreview() {
    const preview = document.getElementById('previewCanvas');
    const text = document.getElementById('customText').value || 'Your customized text will appear here';
    const font = document.getElementById('customFont').value;
    const color = document.getElementById('customColor').value;
    preview.innerHTML = text;
    preview.style.fontFamily = font;
    preview.style.color = color;
    preview.style.fontSize = '24px';
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId && !item.customization);
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartCount();
    showNotification('Added to cart!');
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function showCart() {
    cartModal.style.display = 'block';
    renderCartItems();
}

function closeCart() {
    cartModal.style.display = 'none';
}

function renderCartItems() {
    const cartItemsEl = document.getElementById('cartItems');
    const cartTotalEl = document.getElementById('cartTotal');

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p style="text-align:center;color:#666;">Your cart is empty</p>';
        cartTotalEl.textContent = '0';
        return;
    }

    cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                ${item.customization ? `<p style="font-size:0.9rem;color:#667eea;"><i class="fas fa-magic"></i> Customized: "${item.customization.text}"</p>` : ''}
                <p> ₹${item.price} x ${item.quantity}</p>
            </div>
            <div>
                <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalEl.textContent = total.toFixed(2);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartItems();
}

function placeOrder() {
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }
    closeCart();
    successModal.style.display = 'block';
    cart = [];
    updateCartCount();
}

function closeSuccess() {
    successModal.style.display = 'none';
}

function closeFeedbackSuccess() {
    feedbackSuccessModal.style.display = 'none';
}


function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed; top: 100px; right: 20px; background: #04AA6D; 
        color: white; padding: 15px 20px; border-radius: 10px; 
        z-index: 3000; font-weight: bold; transform: translateX(400px);
        transition: transform 0.3s ease; box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.style.transform = 'translateX(0)', 100);
    setTimeout(() => notification.remove(), 3000);
}


function toggleMenu() {
    document.getElementById("myTopnav").classList.toggle("responsive");
}

function setupNavigation() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
            document.getElementById("myTopnav").classList.remove("responsive");
        });
    });
    cartLink.addEventListener('click', function(e) {
        e.preventDefault();
        showCart();
    });
}
