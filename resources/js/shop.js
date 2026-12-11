const storageKey = 'bep-som-demo-cart';
const receiptKey = 'bep-som-demo-receipt';
const receiptNames = { delivery: 'Giao trong ngày', pickup: 'Nhận tại quán', preorder: 'Đặt trước', nationwide: 'Giao xa' };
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
    const receipt = localStorage.getItem(receiptKey) || 'delivery';
    document.querySelector('[data-cart-receipt]').textContent = receiptNames[receipt] || receiptNames.delivery;
    const fee = receipt === 'delivery' ? 18000 : receipt === 'nationwide' ? 45000 : 0;
    document.querySelector('[data-cart-fee]').textContent = formatPrice(fee);
    document.querySelector('[data-checkout-link]').href = `/thanh-toan/${['delivery', 'pickup', 'preorder', 'nationwide'].includes(receipt) ? receipt : 'delivery'}`;
    container.replaceChildren();
    cart.forEach((item) => {
        const row = document.createElement('article');
        row.className = 'cart-item';
        row.innerHTML = `${productImage(item.image)}<div class="cart-item-main"><h2></h2><p>${formatPrice(item.price)}</p><div class="cart-item-controls"><button type="button" data-cart-decrease aria-label="Giảm số lượng">−</button><output>${item.quantity}</output><button type="button" data-cart-increase aria-label="Tăng số lượng">+</button></div></div><div class="cart-item-end"><strong>${formatPrice(item.price * item.quantity)}</strong><button type="button" data-cart-remove>Xóa</button></div>`;
        row.querySelector('h2').textContent = `${item.name}${item.variantName ? ` · ${item.variantName}` : ''}`;
        row.querySelector('.cart-item-image').setAttribute('aria-label', item.name);
        row.querySelector('[data-cart-decrease]').setAttribute('aria-label', `Giảm số lượng ${item.name}`);
        row.querySelector('[data-cart-increase]').setAttribute('aria-label', `Tăng số lượng ${item.name}`);
        row.querySelector('[data-cart-decrease]').addEventListener('click', () => changeQuantity(item.slug, item.variant || 'standard', -1));
        row.querySelector('[data-cart-increase]').addEventListener('click', () => changeQuantity(item.slug, item.variant || 'standard', 1));
        row.querySelector('[data-cart-remove]').addEventListener('click', () => { saveCart(readCart().filter((entry) => entry.slug !== item.slug || (entry.variant || 'standard') !== (item.variant || 'standard'))); announce(`Đã xóa ${item.name} khỏi giỏ`); });
        container.append(row);
    });
    document.querySelector('[data-cart-subtotal]').textContent = formatPrice(cartTotal(cart));
    document.querySelector('[data-cart-total]').textContent = formatPrice(cartTotal(cart) + fee);
};
const changeQuantity = (slug, variant, change) => {
    const cart = readCart().map((item) => item.slug === slug && (item.variant || 'standard') === variant ? { ...item, quantity: Math.min(20, item.quantity + change) } : item).filter((item) => item.quantity > 0);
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
            label.textContent = `${item.quantity} × ${item.name}${item.variantName ? ` · ${item.variantName}` : ''}`;
            const price = document.createElement('strong');
            price.textContent = formatPrice(item.quantity * item.price);
            row.append(label, price);
            container.append(row);
        });
    }
    const method = document.querySelector('[data-checkout-method]')?.dataset.checkoutMethod || localStorage.getItem(receiptKey) || 'delivery';
    const fee = method === 'delivery' ? 18000 : method === 'nationwide' ? 45000 : 0;
    document.querySelector('[data-checkout-fee]')?.replaceChildren(document.createTextNode(formatPrice(fee)));
    document.querySelector('[data-checkout-total]').textContent = formatPrice(cartTotal(cart) + fee);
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
let activeFilter = document.querySelector('[data-initial-category]')?.dataset.initialCategory || 'all';
let menuPage = 1;
const pageSize = 6;
const originalMenuOrder = new Map([...document.querySelectorAll('[data-product-category]')].map((entry, index) => [entry, index]));
const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd');
const updateMenu = () => {
    const query = normalize(document.querySelector('[data-menu-search]')?.value.trim() || '');
    const sort = document.querySelector('[data-menu-sort]')?.value || 'default';
    const price = document.querySelector('[data-menu-price]')?.value || 'all';
    document.querySelectorAll('[data-filter]').forEach((entry) => { const selected = entry.dataset.filter === activeFilter; entry.classList.toggle('is-active', selected); entry.setAttribute('aria-pressed', String(selected)); });
    let visible = 0;
    const entries = [...document.querySelectorAll('[data-product-category]')];
    entries.forEach((entry) => { const amount = Number(entry.dataset.productPrice); const priceMatches = price === 'all' || (price === 'under-45000' && amount < 45000) || (price === '45000-55000' && amount >= 45000 && amount <= 55000) || (price === 'over-55000' && amount > 55000); const show = (activeFilter === 'all' || entry.dataset.productCategory === activeFilter) && normalize(`${entry.dataset.productName} ${entry.dataset.productCategory}`).includes(query) && priceMatches; entry.dataset.matches = String(show); if (show) visible++; });
    entries.sort((a, b) => sort === 'default' ? originalMenuOrder.get(a) - originalMenuOrder.get(b) : sort === 'name' ? a.dataset.productName.localeCompare(b.dataset.productName, 'vi') : (Number(a.dataset.productPrice) - Number(b.dataset.productPrice)) * (sort === 'price-desc' ? -1 : 1));
    document.querySelector('[data-menu-grid]').append(...entries);
    const pageCount = Math.max(1, Math.ceil(visible / pageSize));
    menuPage = Math.min(menuPage, pageCount);
    let index = 0;
    entries.forEach((entry) => { entry.hidden = entry.dataset.matches !== 'true' || Math.floor(index++ / pageSize) !== menuPage - 1; if (entry.dataset.matches !== 'true') index--; });
    document.querySelector('[data-menu-count]').textContent = `${visible} món`;
    document.querySelector('[data-empty-filter]').hidden = visible > 0;
    document.querySelector('[data-menu-page]').textContent = `Trang ${menuPage} / ${pageCount}`;
    document.querySelector('[data-menu-prev]').disabled = menuPage <= 1;
    document.querySelector('[data-menu-next]').disabled = menuPage >= pageCount;
    document.querySelector('.menu-pagination').hidden = visible === 0;
};
document.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => { activeFilter = button.dataset.filter; menuPage = 1; updateMenu(); }));
document.querySelector('[data-menu-search]')?.addEventListener('input', () => { menuPage = 1; updateMenu(); });
document.querySelector('[data-menu-sort]')?.addEventListener('change', () => { menuPage = 1; updateMenu(); });
document.querySelector('[data-menu-price]')?.addEventListener('change', () => { menuPage = 1; updateMenu(); });
document.querySelectorAll('[data-clear-filters]').forEach((button) => button.addEventListener('click', () => { activeFilter = 'all'; menuPage = 1; document.querySelector('[data-menu-search]').value = ''; document.querySelector('[data-menu-sort]').value = 'default'; document.querySelector('[data-menu-price]').value = 'all'; updateMenu(); document.querySelector('[data-menu-search]').focus(); }));
document.querySelector('[data-menu-prev]')?.addEventListener('click', () => { menuPage--; updateMenu(); });
document.querySelector('[data-menu-next]')?.addEventListener('click', () => { menuPage++; updateMenu(); });
if (document.querySelector('[data-menu-grid]')) {
    if (window.matchMedia('(max-width: 767px)').matches) document.querySelector('.menu-advanced').open = false;
    const params = new URLSearchParams(location.search);
    const group = params.get('nhom');
    if ([...document.querySelectorAll('[data-filter]')].some((entry) => entry.dataset.filter === group)) activeFilter = group;
    document.querySelector('[data-menu-search]').value = params.get('q') || '';
    if (['delivery', 'pickup', 'preorder', 'nationwide'].includes(params.get('nhan'))) localStorage.setItem(receiptKey, params.get('nhan'));
    updateMenu();
}
const selectedDetailReceipt = [...document.querySelectorAll('input[name="detail-receipt"]')].find((input) => input.value === (localStorage.getItem(receiptKey) || 'delivery'));
if (selectedDetailReceipt) selectedDetailReceipt.checked = true;
document.querySelectorAll('input[name="detail-receipt"]').forEach((input) => input.addEventListener('change', () => { if (input.checked) { localStorage.setItem(receiptKey, input.value); announce('Đã chọn cách nhận món mẫu'); } }));
document.querySelectorAll('[data-gallery-view]').forEach((button) => button.addEventListener('click', () => { const image = document.querySelector('[data-gallery-main]'); image.dataset.galleryView = button.dataset.galleryView; document.querySelectorAll('[data-gallery-view]').forEach((entry) => entry.setAttribute('aria-pressed', String(entry === button))); }));
document.querySelector('[data-quantity-minus]')?.addEventListener('click', () => { const output = document.querySelector('[data-quantity]'); output.textContent = Math.max(1, Number(output.textContent) - 1); });
document.querySelector('[data-quantity-plus]')?.addEventListener('click', () => { const output = document.querySelector('[data-quantity]'); output.textContent = Math.min(20, Number(output.textContent) + 1); });
document.querySelectorAll('[data-add-to-cart]').forEach((button) => button.addEventListener('click', () => {
    const { slug, name, price, image } = button.dataset;
    const variantInput = document.querySelector('input[name="variant"]:checked');
    const variant = variantInput?.value || 'standard';
    const variantName = variantInput ? variantInput.parentElement.textContent.trim().replace(/\s*\+.*$/, '') : '';
    const unitPrice = Number(price) + Number(variantInput?.dataset.adjustment || 0);
    const quantity = Number(document.querySelector('[data-quantity]')?.textContent || 1);
    const cart = readCart();
    const item = cart.find((entry) => entry.slug === slug && (entry.variant || 'standard') === variant);
    if (item) item.quantity = Math.min(20, item.quantity + quantity);
    else cart.push({ slug, name, price: unitPrice, image: Number(image), quantity, variant, variantName });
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
    if (!form || !form.querySelector('input[name="receipt"]')) return;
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
        const messages = { name: 'Vui lòng nhập họ và tên.', phone: 'Vui lòng nhập số điện thoại hợp lệ.', address: 'Vui lòng nhập địa chỉ nhận món.', delivery_time: 'Vui lòng chọn khung giờ giao.', pickup_date: 'Vui lòng chọn ngày nhận món.', pickup_time: 'Vui lòng chọn khung giờ.', store: 'Vui lòng chọn điểm nhận.', province: 'Vui lòng nhập tỉnh hoặc thành phố.', postal_code: 'Vui lòng nhập mã bưu chính.' };
        form.querySelectorAll('[required]').forEach((input) => {
            input.parentElement.querySelector('[data-field-error]')?.remove();
            if (input.validity.valid) return;
            const fieldError = document.createElement('span');
            fieldError.className = 'field-error';
            fieldError.dataset.fieldError = '';
            fieldError.id = `error-${input.name}`;
            fieldError.textContent = messages[input.name] || 'Vui lòng điền trường này.';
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
const checkoutDate = document.querySelector('#demo-checkout-form input[name="pickup_date"]');
if (checkoutDate) { const earliestDate = new Date(); if (document.querySelector('[data-checkout-method]')?.dataset.checkoutMethod === 'preorder') earliestDate.setDate(earliestDate.getDate() + 1); checkoutDate.min = earliestDate.toLocaleDateString('en-CA'); }
const checkoutMethod = document.querySelector('[data-checkout-method]')?.dataset.checkoutMethod;
if (checkoutMethod) localStorage.setItem(receiptKey, checkoutMethod);
document.querySelectorAll('input[name="event_date"], input[name="send_date"]').forEach((input) => { input.min = new Date().toLocaleDateString('en-CA'); });
const headerSearch = document.querySelector('#header-search-input');
headerSearch?.addEventListener('input', () => {
    const target = document.querySelector('[data-search-suggestions]');
    const query = normalize(headerSearch.value.trim());
    target.replaceChildren();
    if (!query) return;
    const matches = [...document.querySelectorAll('[data-search-product]')].filter((item) => normalize(item.dataset.searchProduct).includes(query)).slice(0, 5);
    if (!matches.length) { const message = document.createElement('p'); message.textContent = 'Không có gợi ý. Xem tất cả kết quả để thử tìm kiếm.'; target.append(message); return; }
    matches.forEach((item) => { const link = document.createElement('a'); link.href = item.dataset.searchUrl; link.textContent = item.dataset.searchProduct; target.append(link); });
});
document.querySelectorAll('[data-demo-form]').forEach((form) => form.addEventListener('submit', (event) => {
    event.preventDefault();
    const error = form.querySelector('[data-demo-error]');
    if (!form.checkValidity()) { error.hidden = false; form.querySelector(':invalid')?.focus(); return; }
    error.hidden = true;
    form.hidden = true;
    const success = document.querySelector('[data-demo-success]');
    success.hidden = false;
    success.focus();
}));
const giftForm = document.querySelector('[data-demo-kind="gift"]');
giftForm?.addEventListener('input', () => {
    const amount = giftForm.elements.amount.value;
    document.querySelector('[data-gift-preview-amount]').textContent = amount ? formatPrice(Number(amount)) : 'Chọn mệnh giá';
    document.querySelector('[data-gift-preview-recipient]').textContent = giftForm.elements.recipient_name.value ? `Gửi đến ${giftForm.elements.recipient_name.value}` : 'Gửi đến người bạn thương';
    document.querySelector('[data-gift-preview-message]').textContent = giftForm.elements.message.value || 'Lời nhắn sẽ xuất hiện ở đây';
    document.querySelector('.gift-preview').dataset.design = giftForm.elements.design.value;
    const channel = giftForm.elements.delivery_channel.value;
    const emailField = giftForm.querySelector('[data-gift-email]');
    const phoneField = giftForm.querySelector('[data-gift-phone]');
    emailField.hidden = channel !== 'email';
    phoneField.hidden = channel !== 'sms';
    giftForm.elements.recipient_email.required = channel === 'email';
    giftForm.elements.recipient_phone.required = channel === 'sms';
    const schedule = giftForm.elements.send_when.value === 'later';
    giftForm.querySelector('[data-gift-date]').hidden = !schedule;
    giftForm.elements.send_date.required = schedule;
});
document.querySelector('[data-gift-preview-button]')?.addEventListener('click', () => {
    document.querySelector('.gift-preview').focus();
    document.querySelector('.gift-preview').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
document.querySelector('[data-store-region]')?.addEventListener('change', (event) => {
    let visible = 0;
    document.querySelectorAll('[data-store-card]').forEach((card) => { card.hidden = event.target.value !== 'all' && card.dataset.storeCard !== event.target.value; if (!card.hidden) visible++; });
    document.querySelector('[data-store-count]').textContent = `${visible} điểm mẫu`;
});
const productCarousel = document.querySelector('[data-product-carousel]');
document.querySelector('[data-carousel-prev]')?.addEventListener('click', () => productCarousel.scrollBy({ left: -productCarousel.clientWidth * 0.8, behavior: 'smooth' }));
document.querySelector('[data-carousel-next]')?.addEventListener('click', () => productCarousel.scrollBy({ left: productCarousel.clientWidth * 0.8, behavior: 'smooth' }));
let announcementIndex = 0;
const announcements = [...document.querySelectorAll('[data-announcement]')];
const switchAnnouncement = (step) => { announcementIndex = (announcementIndex + step + announcements.length) % announcements.length; announcements.forEach((entry, index) => { entry.hidden = index !== announcementIndex; }); };
document.querySelector('[data-announcement-prev]')?.addEventListener('click', () => switchAnnouncement(-1));
document.querySelector('[data-announcement-next]')?.addEventListener('click', () => switchAnnouncement(1));
updateCartCount();
renderCart();
renderCheckout();
