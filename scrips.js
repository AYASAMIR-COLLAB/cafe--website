
let cartItems = [];
let total = 0;

const cartItemsContainer = document.querySelector('.cart-items');
const cartTotalElement = document.querySelector('.cart-total');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const checkoutButton = document.querySelector('.checkout-btn');
const emptyCartMsg = document.querySelector('.empty-cart-msg');

function updateCart() {
    cartItemsContainer.innerHTML = '';
    total = 0;
    
    if (cartItems.length === 0) {
        emptyCartMsg.style.display = 'block';
    } else {
        emptyCartMsg.style.display = 'none';
        
        cartItems.forEach((item, index) => {
            const cartItemElement = document.createElement('div');
            cartItemElement.classList.add('cart-item');
            cartItemElement.innerHTML = `
                <span>${item.name}</span>
                <span>${item.price} EGP
                    <button class="remove-item" data-index="${index}">✕</button>
                </span>
            `;
            cartItemsContainer.appendChild(cartItemElement);
            total += item.price;
        });
        
        const removeButtons = document.querySelectorAll('.remove-item');
        removeButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const index = parseInt(e.target.getAttribute('data-index'));
                removeFromCart(index);
            });
        });
    }
    
    cartTotalElement.textContent = `Total-Price: ${total} EGP`;
}

function addToCart(product, price) {
    cartItems.push({
        name: product,
        price: price
    });
    
    updateCart();
    showNotification(`تم إضافة ${product} إلى السلة`);
}

function removeFromCart(index) {
    const removedItem = cartItems[index].name;
    cartItems.splice(index, 1);
    updateCart();
    showNotification(`تم إزالة ${removedItem} من السلة`);
}

function checkout() {
    if (cartItems.length === 0) {
        showNotification('السلة فارغة. أضف بعض المنتجات أولاً', 'error');
        return;
    }
    
    showNotification(`تم إتمام الشراء بنجاج! المجموع: ${total} EGP`, 'success');
    
    cartItems = [];
    updateCart();
}


function showNotification(message, type = 'success') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.classList.add('notification', type);
    notification.textContent = message;
    
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '10px 20px';
    notification.style.borderRadius = '4px';
    notification.style.color = 'white';
    notification.style.zIndex = '1000';
    notification.style.opacity = '0';
    notification.style.transition = 'opacity 0.3s';
    
    if (type === 'success') {
        notification.style.background = '#4caf50';
    } else {
        notification.style.background = '#f44336';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 10);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const product = button.getAttribute('data-product');
        const price = parseInt(button.getAttribute('data-price'));
        
        addToCart(product, price);
        
        button.textContent = 'تمت الإضافة!';
        setTimeout(() => {
            button.textContent = 'إضافة إلى السلة';
        }, 1500);
    });
});

checkoutButton.addEventListener('click', checkout);

document.addEventListener('DOMContentLoaded', updateCart);

addToCartButtons.forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'scale(1.05)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
    });
});