/*responsividade*/
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

/* animacao scroll*/
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');

            /*observer.unobserve(entry.target);*/
        }
    });
}, {
    threshold: 0.1
});

const hiddenElements = document.querySelectorAll('.hidden');

hiddenElements.forEach((el) => observer.observe(el));

/*carrinh compras*/

let cart = JSON.parse(localStorage.getItem('coffeeCart')) || []; 

const cartOverlay = document.getElementById('cart-overlay');
const cartSidebar = document.getElementById('cart-sidebar');
const btnOpenCart = document.getElementById('cart-icon-btn');
const btnCloseCart = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total-price');
const cartCounterElement = document.getElementById('cart-counter');
const btnClearCart = document.getElementById('btn-clear-cart');
const btnCheckout = document.getElementById('btn-checkout');

function toggleCart() {
    cartOverlay.classList.toggle('active');
    cartSidebar.classList.toggle('active');
}

btnOpenCart.addEventListener('click', toggleCart);
btnCloseCart.addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', toggleCart);

function updateCartUI() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let totalItems = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:#888; margin-top:20px;">O seu carrinho está vazio.</p>';
        cartTotalElement.textContent = 'R$ 0,00';
        cartCounterElement.textContent = '0';
        localStorage.setItem('coffeeCart', JSON.stringify(cart));
        return;
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        totalItems += item.quantity;

        const itemElement = document.createElement('div');
        itemElement.classList.add('cart-item');
        itemElement.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <span class="cart-item-price">R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn minus" data-index="${index}">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn plus" data-index="${index}">+</button>
                <button class="remove-item" data-index="${index}">🗑️</button>
            </div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    cartTotalElement.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    cartCounterElement.textContent = totalItems;

    localStorage.setItem('coffeeCart', JSON.stringify(cart));
}

const addButtons = document.querySelectorAll('.btn-add-cart');
addButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        const name = e.target.getAttribute('data-name');
        const price = parseFloat(e.target.getAttribute('data-price'));

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ id, name, price, quantity: 1 });
        }

        updateCartUI(); 
        if (!cartSidebar.classList.contains('active')) {
            toggleCart();
        }
    });
});

cartItemsContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('plus')) {
        const index = e.target.getAttribute('data-index');
        cart[index].quantity += 1;
        updateCartUI();
    } 
    else if (e.target.classList.contains('minus')) {
        const index = e.target.getAttribute('data-index');
        if (cart[index].quantity > 1) {
            cart[index].quantity -= 1;
        } else {
            cart.splice(index, 1);
        }
        updateCartUI();
    } 
    else if (e.target.classList.contains('remove-item')) {
        const index = e.target.getAttribute('data-index');
        cart.splice(index, 1);
        updateCartUI();
    }
});

btnClearCart.addEventListener('click', () => {
    cart = [];
    updateCartUI();
});

btnCheckout.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('O seu carrinho está vazio. Adicione alguns cafés deliciosos primeiro!');
        return;
    }

    const phone = "5541988428011"; // O número de telefone da cafeteria (coloque o código do país)
    let message = "Olá! Gostaria de fazer o seguinte pedido:%0A%0A"; // %0A é o código para quebra de linha no WhatsApp
    let total = 0;

    cart.forEach(item => {
        message += `- ${item.quantity}x ${item.name} (R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')})%0A`;
        total += item.price * item.quantity;
    });

    message += `%0A*Total do Pedido: R$ ${total.toFixed(2).replace('.', ',')}*%0A%0A`;
    message += "Aguardo a confirmação. Muito obrigado!";

    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
});


updateCartUI();