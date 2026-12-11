const storageKey = 'bep-som-demo-cart';
const receiptKey = 'bep-som-demo-receipt';
const receiptNames = { delivery: 'Giao hàng', pickup: 'Nhận tại quán', preorder: 'Đặt trước' };
const formatPrice = (value) => `${new Intl.NumberFormat('vi-VN').format(value)}₫`;
const readCart = () => {
    try {
        const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
        if (!Array.isArray(stored)) return [];
        return stored.filter((item) => item && /^[a-z0-9-]+$/.test(item.slug) && typeof item.name === 'string' && item.name.length <= 80 && Number.isInteger(item.price) && item.price > 0 && Number.isInteger(item.image) && item.image >= 0 && item.image <= 5 && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 20);
    } catch {
        return [];
    }
};
const saveCart = (cart) => {
    localStorage.setItem(storageKey, JSON.stringify(cart));
    updateCartCount();
    renderCart();
    renderCheckout();
};
const announce = (message) => {
    const toast = document.querySelector('.shop-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(window.shopToastTimer);
    window.shopToastTimer = setTimeout(() => { toast.hidden = true; }, 3500);
};
const updateCartCount = () => {
    const count = readCart().reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.querySelector('[data-cart-count]');
    const link = document.querySelector('[data-cart-link]');
    if (badge) { badge.textContent = count; badge.hidden = count === 0; }
    if (link) link.setAttribute('aria-label', `Giỏ hàng, ${count} món`);
};
const productImage = (image) => `<div class="cart-item-image product-image product-image--${image}" role="img"></div>`;
const cartTotal = (cart) => cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
const renderCart = () => {
    const container = document.querySelector('[data-cart-items]');
    if (!container) return;
    const cart = readCart();
    const empty = document.querySelector('[data-cart-empty]');
    const summary = document.querySelector('[data-cart-summary]');
    empty.hidden = cart.length > 0;
    summary.hidden = cart.length === 0;
    document.querySelector('[data-cart-receipt]').textContent = receiptNames[localStorage.getItem(receiptKey)] || receiptNames.delivery;
    container.replaceChildren();
    cart.forEach((item) => {
        const row = document.createElement('article');
        row.className = 'cart-item';
        row.innerHTML = `${productImage(item.image)}<div class="cart-item-main"><h2></h2><p>${formatPrice(item.price)}</p><div class="cart-item-controls"><button type="button" data-cart-decrease aria-label="Giảm số lượng">−</button><output>${item.quantity}</output><button type="button" data-cart-increase aria-label="Tăng số lượng">+</button></div></div><div class="cart-item-end"><strong>${formatPrice(item.price * item.quantity)}</strong><button type="button" data-cart-remove>Xóa</button></div>`;
        row.querySelector('h2').textContent = item.name;
        row.querySelector('.cart-item-image').setAttribute('aria-label', item.name);
        row.querySelector('[data-cart-decrease]').setAttribute('aria-label', `Giảm số lượng ${item.name}`);
        row.querySelector('[data-cart-increase]').setAttribute('aria-label', `Tăng số lượng ${item.name}`);
        row.querySelector('[data-cart-decrease]').addEventListener('click', () => changeQuantity(item.slug, -1));
        row.querySelector('[data-cart-increase]').addEventListener('click', () => changeQuantity(item.slug, 1));
        row.querySelector('[data-cart-remove]').addEventListener('click', () => { saveCart(readCart().filter((entry) => entry.slug !== item.slug)); announce(`Đã xóa ${item.name} khỏi giỏ`); });
        container.append(row);
    });
    document.querySelector('[data-cart-subtotal]').textContent = formatPrice(cartTotal(cart));
    document.querySelector('[data-cart-total]').textContent = formatPrice(cartTotal(cart));
};
const changeQuantity = (slug, change) => {
    const cart = readCart().map((item) => item.slug === slug ? { ...item, quantity: Math.min(20, item.quantity + change) } : item).filter((item) => item.quantity > 0);
    saveCart(cart);
};
const renderCheckout = () => {
    const container = document.querySelector('[data-checkout-items]');
    if (!container) return;
    const cart = readCart();
    container.replaceChildren();
    document.querySelector('[data-checkout-empty]').hidden = cart.length > 0;
    document.querySelector('.checkout-layout').hidden = cart.length === 0;
    if (!cart.length) {
        const empty = document.createElement('p');
        empty.textContent = 'Giỏ hàng đang trống. Hãy chọn món trước khi tiếp tục.';
        container.append(empty);
        document.querySelector('#demo-checkout-form button[type="submit"]').disabled = true;
    } else {
        document.querySelector('#demo-checkout-form button[type="submit"]').disabled = false;
        cart.forEach((item) => {
            const row = document.createElement('div');
            row.className = 'checkout-item';
            const label = document.createElement('span');
            label.textContent = `${item.quantity} × ${item.name}`;
            const price = document.createElement('strong');
            price.textContent = formatPrice(item.quantity * item.price);
            row.append(label, price);
            container.append(row);
        });
    }
    document.querySelector('[data-checkout-total]').textContent = formatPrice(cartTotal(cart));
};

document.querySelector('[data-menu-toggle]')?.addEventListener('click', (event) => {
    const button = event.currentTarget;
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    button.setAttribute('aria-label', expanded ? 'Mở menu' : 'Đóng menu');
    document.querySelector('#shop-navigation').classList.toggle('is-open', !expanded);
});
document.querySelector('[data-search-toggle]')?.addEventListener('click', (event) => {
    const button = event.currentTarget;
    const search = document.querySelector('#shop-search');
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    button.setAttribute('aria-label', expanded ? 'Mở tìm kiếm' : 'Đóng tìm kiếm');
    search.hidden = expanded;
    if (!expanded) search.querySelector('input').focus();
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        const button = document.querySelector('[data-menu-toggle]');
        button?.setAttribute('aria-expanded', 'false');
        button?.setAttribute('aria-label', 'Mở menu');
        document.querySelector('#shop-navigation')?.classList.remove('is-open');
        document.querySelectorAll('.nav-categories[open]').forEach((entry) => { entry.open = false; });
        const search = document.querySelector('#shop-search');
        if (search && !search.hidden) {
            search.hidden = true;
            document.querySelector('[data-search-toggle]').setAttribute('aria-expanded', 'false');
            document.querySelector('[data-search-toggle]').setAttribute('aria-label', 'Mở tìm kiếm');
            document.querySelector('[data-search-toggle]').focus();
        }
    }
});
let activeFilter = 'all';
const originalMenuOrder = new Map([...document.querySelectorAll('[data-product-category]')].map((entry, index) => [entry, index]));
const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd');
const updateMenu = () => {
    const query = normalize(document.querySelector('[data-menu-search]')?.value.trim() || '');
    const sort = document.querySelector('[data-menu-sort]')?.value || 'default';
    document.querySelectorAll('[data-filter]').forEach((entry) => { const selected = entry.dataset.filter === activeFilter; entry.classList.toggle('is-active', selected); entry.setAttribute('aria-pressed', String(selected)); });
    let visible = 0;
    const entries = [...document.querySelectorAll('[data-product-category]')];
    entries.forEach((entry) => { const show = (activeFilter === 'all' || entry.dataset.productCategory === activeFilter) && normalize(`${entry.dataset.productName} ${entry.dataset.productCategory}`).includes(query); entry.hidden = !show; if (show) visible++; });
    entries.sort((a, b) => sort === 'default' ? originalMenuOrder.get(a) - originalMenuOrder.get(b) : sort === 'name' ? a.dataset.productName.localeCompare(b.dataset.productName, 'vi') : (Number(a.dataset.productPrice) - Number(b.dataset.productPrice)) * (sort === 'price-desc' ? -1 : 1));
    document.querySelector('[data-menu-grid]').append(...entries);
    document.querySelector('[data-menu-count]').textContent = `${visible} món`;
    document.querySelector('[data-empty-filter]').hidden = visible > 0;
};
document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => { activeFilter = button.dataset.filter; updateMenu(); }));
document.querySelector('[data-menu-search]')?.addEventListener('input', updateMenu);
document.querySelector('[data-menu-sort]')?.addEventListener('change', updateMenu);
document.querySelector('[data-clear-filters]')?.addEventListener('click', () => { activeFilter = 'all'; document.querySelector('[data-menu-search]').value = ''; document.querySelector('[data-menu-sort]').value = 'default'; updateMenu(); document.querySelector('[data-menu-search]').focus(); });
if (document.querySelector('[data-menu-grid]')) {
    const params = new URLSearchParams(location.search);
    const group = params.get('nhom');
    if ([...document.querySelectorAll('[data-filter]')].some((entry) => entry.dataset.filter === group)) activeFilter = group;
    document.querySelector('[data-menu-search]').value = params.get('q') || '';
    if (['delivery', 'pickup', 'preorder'].includes(params.get('nhan'))) localStorage.setItem(receiptKey, params.get('nhan'));
    updateMenu();
}
const selectedDetailReceipt = [...document.querySelectorAll('input[name="detail-receipt"]')].find((input) => input.value === (localStorage.getItem(receiptKey) || 'delivery'));
if (selectedDetailReceipt) selectedDetailReceipt.checked = true;
document.querySelectorAll('input[name="detail-receipt"]').forEach((input) => input.addEventListener('change', () => { if (input.checked) { localStorage.setItem(receiptKey, input.value); announce('Đã chọn cách nhận món mẫu'); } }));
document.querySelector('[data-quantity-minus]')?.addEventListener('click', () => { const output = document.querySelector('[data-quantity]'); output.textContent = Math.max(1, Number(output.textContent) - 1); });
document.querySelector('[data-quantity-plus]')?.addEventListener('click', () => { const output = document.querySelector('[data-quantity]'); output.textContent = Math.min(20, Number(output.textContent) + 1); });
document.querySelectorAll('[data-add-to-cart]').forEach((button) => button.addEventListener('click', () => {
    const { slug, name, price, image } = button.dataset;
    const quantity = Number(document.querySelector('[data-quantity]')?.textContent || 1);
    const cart = readCart();
    const item = cart.find((entry) => entry.slug === slug);
    if (item) item.quantity = Math.min(20, item.quantity + quantity);
    else cart.push({ slug, name, price: Number(price), image: Number(image), quantity });
    saveCart(cart);
    announce(`Đã thêm ${quantity} ${name} vào giỏ`);
}));
document.querySelectorAll('#demo-checkout-form input, #demo-checkout-form select').forEach((input) => ['input', 'change'].forEach((eventName) => input.addEventListener(eventName, () => {
    if (!input.validity.valid) return;
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    input.parentElement.querySelector('[data-field-error]')?.remove();
    if (input.form.checkValidity()) document.querySelector('[data-form-error]').hidden = true;
})));
const updateReceiptFields = () => {
    const form = document.querySelector('#demo-checkout-form');
    if (!form) return;
    const choice = form.querySelector('input[name="receipt"]:checked').value;
    localStorage.setItem(receiptKey, choice);
    form.querySelector('[data-delivery-fields]').hidden = choice !== 'delivery';
    form.querySelector('[data-pickup-fields]').hidden = choice === 'delivery';
    form.querySelector('[data-schedule-fields]').hidden = choice === 'delivery';
    form.elements.address.required = choice === 'delivery';
    form.elements.pickup_date.required = choice !== 'delivery';
    form.elements.pickup_time.required = choice !== 'delivery';
    form.elements.pickup_date.min = new Date().toLocaleDateString('en-CA');
};
document.querySelectorAll('input[name="receipt"]').forEach((input) => input.addEventListener('change', updateReceiptFields));
const storedReceipt = localStorage.getItem(receiptKey);
const checkoutChoice = [...document.querySelectorAll('#demo-checkout-form input[name="receipt"]')].find((input) => input.value === storedReceipt);
if (checkoutChoice) checkoutChoice.checked = true;
updateReceiptFields();
document.querySelector('#demo-checkout-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const error = document.querySelector('[data-form-error]');
    if (!form.checkValidity()) {
        error.hidden = false;
        const messages = { name: 'Vui lòng nhập họ và tên.', phone: 'Vui lòng nhập số điện thoại hợp lệ.', address: 'Vui lòng nhập địa chỉ nhận món.', pickup_date: 'Vui lòng chọn ngày nhận món.', pickup_time: 'Vui lòng chọn khung giờ.' };
        form.querySelectorAll('[required]').forEach((input) => {
            input.parentElement.querySelector('[data-field-error]')?.remove();
            if (input.validity.valid) return;
            const fieldError = document.createElement('span');
            fieldError.className = 'field-error';
            fieldError.dataset.fieldError = '';
            fieldError.id = `error-${input.name}`;
            fieldError.textContent = messages[input.name];
            input.parentElement.append(fieldError);
            input.setAttribute('aria-invalid', 'true');
            input.setAttribute('aria-describedby', fieldError.id);
        });
        form.querySelector(':invalid')?.focus();
        return;
    }
    error.hidden = true;
    localStorage.removeItem(storageKey);
    updateCartCount();
    form.hidden = true;
    document.querySelector('.checkout-summary').hidden = true;
    const success = document.querySelector('[data-checkout-success]');
    success.hidden = false;
    success.focus();
});
updateCartCount();
renderCart();
renderCheckout();
