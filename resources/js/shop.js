// Backend connection: replace browser cart storage with an authenticated cart API.
const storageGet = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const storageSet = (key, value) => { try { localStorage.setItem(key, value); return true; } catch { return false; } };
const cartUser = document.body.dataset.cartUser;
const storageKey = cartUser ? `bep-som-cart-${cartUser}` : null;
const receiptKey = cartUser ? `bep-som-receipt-${cartUser}` : 'bep-som-guest-receipt';
document.querySelectorAll('[data-password-toggle]').forEach((button) => button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.passwordToggle);
    const visible = input.type === 'password';
    input.type = visible ? 'text' : 'password';
    button.textContent = visible ? 'Ẩn' : 'Hiện';
    button.setAttribute('aria-label', visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu');
}));
const registerPassword = document.getElementById('register-password');
const registerConfirmation = document.getElementById('register-confirmation');
if (registerPassword && registerConfirmation) {
    const checkConfirmation = () => registerConfirmation.setCustomValidity(registerConfirmation.value && registerConfirmation.value !== registerPassword.value ? 'Mật khẩu xác nhận chưa khớp.' : '');
    registerPassword.addEventListener('input', checkConfirmation);
    registerConfirmation.addEventListener('input', checkConfirmation);
}
const receiptNames = { delivery: 'Giao trong ngày', pickup: 'Nhận tại quán', preorder: 'Đặt trước', nationwide: 'Giao xa' };
const formatPrice = (value) => `${new Intl.NumberFormat('vi-VN').format(value)}₫`;
const readCart = () => {
    if (!storageKey) return [];
    try {
        const stored = JSON.parse(storageGet(storageKey) || '[]');
        if (!Array.isArray(stored)) return [];
        return stored.filter((item) => item && /^[a-z0-9-]+$/.test(item.slug) && typeof item.name === 'string' && item.name.length <= 80 && Number.isInteger(item.price) && item.price > 0 && Number.isInteger(item.image) && item.image >= 0 && item.image <= 5 && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 20);
    } catch {
        return [];
    }
};
const saveCart = (cart) => {
    if (!storageKey) return;
    if (!storageSet(storageKey, JSON.stringify(cart))) { announce('Không thể lưu giỏ trên thiết bị này. Vui lòng cho phép lưu trữ rồi thử lại.'); return false; }
    updateCartCount();
    renderCart();
    renderCheckout();
    return true;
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
    const receipt = storageGet(receiptKey) || 'delivery';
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
        row.querySelector('[data-cart-remove]').addEventListener('click', () => { if (saveCart(readCart().filter((entry) => entry.slug !== item.slug || (entry.variant || 'standard') !== (item.variant || 'standard')))) announce(`Đã xóa ${item.name} khỏi giỏ`); });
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
        document.querySelector('#checkout-form button[type="submit"]').disabled = true;
    } else {
        document.querySelector('#checkout-form button[type="submit"]').disabled = false;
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
    const method = document.querySelector('[data-checkout-method]')?.dataset.checkoutMethod || storageGet(receiptKey) || 'delivery';
    const fee = method === 'delivery' ? 18000 : method === 'nationwide' ? 45000 : 0;
    document.querySelector('[data-checkout-fee]')?.replaceChildren(document.createTextNode(formatPrice(fee)));
    document.querySelector('[data-checkout-total]').textContent = formatPrice(cartTotal(cart) + fee);
};

const categoryMenus = [...document.querySelectorAll('.nav-categories')];
const menuToggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('#shop-navigation');
const searchToggle = document.querySelector('[data-search-toggle]');
const searchPanel = document.querySelector('#shop-search');
const closeNavigation = (returnFocus = false) => {
    const wasOpen = menuToggle?.getAttribute('aria-expanded') === 'true';
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Mở menu');
    navigation?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    categoryMenus.forEach((menu) => { menu.open = false; });
    if (returnFocus && wasOpen) menuToggle.focus();
};
categoryMenus.forEach((menu) => {
    let closeTimer;
    menu.addEventListener('pointerenter', (event) => {
        clearTimeout(closeTimer);
        if (event.pointerType !== 'mouse' || matchMedia('(max-width: 900px)').matches) return;
        categoryMenus.forEach((other) => { if (other !== menu) other.open = false; });
        menu.open = true;
    });
    menu.addEventListener('pointerleave', (event) => {
        if (event.pointerType !== 'mouse') return;
        closeTimer = setTimeout(() => {
            if (!menu.matches(':hover') && !menu.contains(document.activeElement)) menu.open = false;
        }, 280);
    });
    menu.addEventListener('focusin', () => clearTimeout(closeTimer));
    menu.addEventListener('focusout', () => queueMicrotask(() => {
        if (!menu.contains(document.activeElement)) menu.open = false;
    }));
    menu.addEventListener('toggle', () => {
        if (menu.open) categoryMenus.forEach((other) => { if (other !== menu) other.open = false; });
    });
});
menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    closeNavigation();
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    navigation.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (open && searchPanel) { searchPanel.hidden = true; searchToggle.setAttribute('aria-expanded', 'false'); }
});
searchToggle?.addEventListener('click', () => {
    const open = searchPanel.hidden;
    closeNavigation();
    searchPanel.hidden = !open;
    searchToggle.setAttribute('aria-expanded', String(open));
    searchToggle.setAttribute('aria-label', open ? 'Đóng tìm kiếm' : 'Mở tìm kiếm');
    if (open) searchPanel.querySelector('input').focus();
});
document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-categories')) categoryMenus.forEach((menu) => { menu.open = false; });
    if (!event.target.closest('.shop-header') && navigation?.classList.contains('is-open')) closeNavigation();
});
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        const openedMenu = categoryMenus.find((menu) => menu.open);
        if (openedMenu && !navigation.classList.contains('is-open')) {
            openedMenu.open = false;
            openedMenu.querySelector('summary').focus();
        } else { closeNavigation(true); }
        if (searchPanel && !searchPanel.hidden) {
            searchPanel.hidden = true;
            searchToggle.setAttribute('aria-expanded', 'false');
            searchToggle.setAttribute('aria-label', 'Mở tìm kiếm');
            searchToggle.focus();
        }
    }
    if (event.key === 'Tab' && navigation?.classList.contains('is-open')) {
        const controls = [menuToggle, ...navigation.querySelectorAll('a,summary'), ...document.querySelectorAll('.shop-header-actions a,.shop-header-actions button')].filter(el => el.getClientRects().length);
        if (event.shiftKey && document.activeElement === controls[0]) { event.preventDefault(); controls.at(-1).focus(); }
        if (!event.shiftKey && document.activeElement === controls.at(-1)) { event.preventDefault(); controls[0].focus(); }
    }
});
matchMedia('(max-width: 900px)').addEventListener('change', () => closeNavigation());
const notices = [
    { text: 'Chọn bánh, chọn cà phê, bắt đầu ngày theo cách của bạn', url: '/dat-hang/delivery' },
    { text: 'Có hẹn với một ngày đặc biệt? Khám phá cách đặt trước', url: '/dat-hang/preorder' },
    { text: 'Một bàn bánh cho buổi gặp gỡ — khám phá tiệc và sự kiện', url: '/catering' },
];
let noticeIndex = 0;
const changeNotice = (direction) => {
    noticeIndex = (noticeIndex + direction + notices.length) % notices.length;
    const link = document.querySelector('[data-announcement-text]');
    link.textContent = notices[noticeIndex].text;
    link.href = notices[noticeIndex].url;
};
document.querySelector('[data-announcement-prev]')?.addEventListener('click', () => changeNotice(-1));
document.querySelector('[data-announcement-next]')?.addEventListener('click', () => changeNotice(1));
const carousel = document.querySelector('[data-category-carousel]');
if (carousel) {
    const previous = document.querySelector('[data-carousel-prev]');
    const next = document.querySelector('[data-carousel-next]');
    const updateCarousel = () => {
        previous.disabled = carousel.scrollLeft < 4;
        next.disabled = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 4;
        const index = Math.round(carousel.scrollLeft / (carousel.firstElementChild.offsetWidth + parseFloat(getComputedStyle(carousel).gap)));
        document.querySelector('[data-carousel-status]').textContent = `Đang xem từ danh mục ${index + 1} trên ${carousel.children.length}`;
    };
    const moveCarousel = (direction) => carousel.scrollBy({ left: direction * (carousel.firstElementChild.offsetWidth + parseFloat(getComputedStyle(carousel).gap)), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    previous.addEventListener('click', () => moveCarousel(-1));
    next.addEventListener('click', () => moveCarousel(1));
    carousel.addEventListener('scroll', updateCarousel, { passive: true });
    new ResizeObserver(updateCarousel).observe(carousel);
    carousel.addEventListener('keydown', (event) => {
        if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        if (event.key === 'Home' || event.key === 'End') carousel.scrollTo({ left: event.key === 'Home' ? 0 : carousel.scrollWidth, behavior: 'instant' });
        else moveCarousel(event.key === 'ArrowRight' ? 1 : -1);
    });
    updateCarousel();
}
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
    entries.forEach((entry) => {
        if (entry.dataset.matches !== 'true') { entry.hidden = true; return; }
        entry.hidden = Math.floor(index / pageSize) !== menuPage - 1;
        index++;
    });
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
    if (['delivery', 'pickup', 'preorder', 'nationwide'].includes(params.get('nhan'))) storageSet(receiptKey, params.get('nhan'));
    updateMenu();
}
const selectedDetailReceipt = [...document.querySelectorAll('input[name="detail-receipt"]')].find((input) => input.value === (storageGet(receiptKey) || 'delivery'));
if (selectedDetailReceipt) selectedDetailReceipt.checked = true;
document.querySelectorAll('input[name="detail-receipt"]').forEach((input) => input.addEventListener('change', () => { if (input.checked) { storageSet(receiptKey, input.value); announce('Đã chọn cách nhận món'); } }));
document.querySelectorAll('[data-gallery-view]').forEach((button) => button.addEventListener('click', () => { const image = document.querySelector('[data-gallery-main]'); image.dataset.galleryView = button.dataset.galleryView; document.querySelectorAll('[data-gallery-view]').forEach((entry) => entry.setAttribute('aria-pressed', String(entry === button))); }));
document.querySelector('[data-quantity-minus]')?.addEventListener('click', () => { const output = document.querySelector('[data-quantity]'); output.textContent = Math.max(1, Number(output.textContent) - 1); });
document.querySelector('[data-quantity-plus]')?.addEventListener('click', () => { const output = document.querySelector('[data-quantity]'); output.textContent = Math.min(20, Number(output.textContent) + 1); });
document.querySelectorAll('[data-add-to-cart]').forEach((button) => {
    if (!storageKey) button.textContent = 'Đăng nhập để thêm vào giỏ';
    button.addEventListener('click', () => {
    if (!storageKey) { window.location.href = '/gio-hang'; return; }
    const { slug, name, price, image } = button.dataset;
    const variantInput = document.querySelector('input[name="variant"]:checked');
    const variant = variantInput?.value || 'standard';
    const variantName = variantInput ? variantInput.parentElement.textContent.trim().replace(/\s*\+.*$/, '') : '';
    const unitPrice = Number(price) + Number(variantInput?.dataset.adjustment || 0);
    const quantity = Number(document.querySelector('[data-quantity]')?.textContent || 1);
    const cart = readCart();
    const item = cart.find((entry) => entry.slug === slug && (entry.variant || 'standard') === variant);
    const addedQuantity = Math.min(quantity, 20 - (item?.quantity || 0));
    if (addedQuantity === 0) { announce('Mỗi món và biến thể tối đa 20 phần trong giỏ.'); return; }
    if (item) item.quantity += addedQuantity;
    else cart.push({ slug, name, price: unitPrice, image: Number(image), quantity: addedQuantity, variant, variantName });
    if (!saveCart(cart)) return;
    announce(`Đã thêm ${addedQuantity} ${name} vào giỏ${addedQuantity < quantity ? '. Đã đạt giới hạn 20 phần.' : ''}`);
    });
});
document.querySelectorAll('#checkout-form input, #checkout-form select').forEach((input) => ['input', 'change'].forEach((eventName) => input.addEventListener(eventName, () => {
    if (!input.validity.valid) return;
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    input.parentElement.querySelector('[data-field-error]')?.remove();
    if (input.form.checkValidity()) document.querySelector('[data-form-error]').hidden = true;
})));
const updateReceiptFields = () => {
    const form = document.querySelector('#checkout-form');
    if (!form || !form.querySelector('input[name="receipt"]')) return;
    const choice = form.querySelector('input[name="receipt"]:checked').value;
    storageSet(receiptKey, choice);
    form.querySelector('[data-delivery-fields]').hidden = choice !== 'delivery';
    form.querySelector('[data-pickup-fields]').hidden = choice === 'delivery';
    form.querySelector('[data-schedule-fields]').hidden = choice === 'delivery';
    form.elements.address.required = choice === 'delivery';
    form.elements.pickup_date.required = choice !== 'delivery';
    form.elements.pickup_time.required = choice !== 'delivery';
    form.elements.pickup_date.min = new Date().toLocaleDateString('en-CA');
};
document.querySelectorAll('input[name="receipt"]').forEach((input) => input.addEventListener('change', updateReceiptFields));
const storedReceipt = storageGet(receiptKey);
const checkoutChoice = [...document.querySelectorAll('#checkout-form input[name="receipt"]')].find((input) => input.value === storedReceipt);
if (checkoutChoice) checkoutChoice.checked = true;
updateReceiptFields();
document.querySelector('#checkout-form')?.addEventListener('submit', (event) => {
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
    form.hidden = true;
    document.querySelector('.checkout-summary').hidden = true;
    const success = document.querySelector('[data-checkout-success]');
    success.hidden = false;
    success.focus();
});
const checkoutDate = document.querySelector('#checkout-form input[name="pickup_date"]');
if (checkoutDate) { const earliestDate = new Date(); if (document.querySelector('[data-checkout-method]')?.dataset.checkoutMethod === 'preorder') earliestDate.setDate(earliestDate.getDate() + 1); checkoutDate.min = earliestDate.toLocaleDateString('en-CA'); }
const checkoutMethod = document.querySelector('[data-checkout-method]')?.dataset.checkoutMethod;
if (checkoutMethod) storageSet(receiptKey, checkoutMethod);
document.querySelectorAll('input[name="event_date"]').forEach((input) => { input.min = new Date().toLocaleDateString('en-CA'); });
const headerSearch = document.querySelector('#header-search-input');
headerSearch?.addEventListener('input', () => {
    const target = document.querySelector('[data-search-suggestions]');
    const query = normalize(headerSearch.value.trim());
    target.replaceChildren();
    if (!query) return;
    const matches = [...document.querySelectorAll('[data-search-product]')].filter((item) => normalize(item.dataset.searchProduct).includes(query)).slice(0, 5);
    if (!matches.length) { const message = document.createElement('p'); message.textContent = 'Không có gợi ý. Xem tất cả kết quả để tìm kiếm.'; target.append(message); return; }
    matches.forEach((item) => { const link = document.createElement('a'); link.href = item.dataset.searchUrl; link.textContent = item.dataset.searchProduct; target.append(link); });
});
// Backend connection: submit validated FormData to contact/catering/newsletter/gift APIs here.
// Until those endpoints exist, nothing is sent; keep entered values available for editing.
const validatePreviewForm = (form) => {
    form.querySelectorAll('[data-field-error]').forEach(el => el.remove());
    form.querySelectorAll('[aria-invalid]').forEach(el => { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); });
    let firstInvalid;
    [...form.elements].forEach((input, index) => {
        if (!input.willValidate) return;
        if (input.type === 'text' || input.type === 'email' || input.tagName === 'TEXTAREA') input.value = input.value.trim();
        if (input.validity.valid) return;
        firstInvalid ||= input;
        const error = document.createElement('span');
        error.dataset.fieldError = '';
        error.className = 'field-error';
        error.id = `${form.dataset.previewKind}-field-${index}`;
        error.textContent = input.validity.valueMissing ? 'Vui lòng điền thông tin này.' : input.type === 'email' ? 'Vui lòng nhập email hợp lệ, ví dụ ten@email.com.' : input.type === 'date' ? 'Vui lòng chọn ngày từ hôm nay trở đi.' : 'Thông tin chưa hợp lệ. Vui lòng kiểm tra lại.';
        input.setAttribute('aria-invalid', 'true');
        input.setAttribute('aria-describedby', error.id);
        input.closest('label').append(error);
    });
    firstInvalid?.focus();
    return !firstInvalid;
};
document.querySelectorAll('[data-preview-form]').forEach((form) => {
    form.querySelector('[data-preview-submit]').disabled = false;
    const obsoleteResult = form.closest('section').querySelector('[data-preview-success]');
    obsoleteResult?.remove();
    let feedback = form.querySelector('[data-preview-feedback]');
    if (!feedback) {
        feedback = document.createElement('p');
        feedback.className = 'form-feedback';
        feedback.dataset.previewFeedback = '';
        feedback.setAttribute('role', 'status');
        feedback.tabIndex = -1;
        feedback.hidden = true;
        form.append(feedback);
    }
    form.addEventListener('input', (event) => {
        feedback.hidden = true;
        const input = event.target;
        if (input.validity.valid) {
            input.removeAttribute('aria-invalid');
            input.removeAttribute('aria-describedby');
            input.closest('label')?.querySelector('[data-field-error]')?.remove();
        }
    });
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const error = form.querySelector('[data-preview-error]');
        if (!validatePreviewForm(form)) { error.hidden = false; feedback.hidden = true; return; }
        error.hidden = true;
        const button = form.querySelector('[type=submit]');
        const label = button.textContent;
        button.disabled = true;
        button.textContent = 'Đang kiểm tra…';
        form.setAttribute('aria-busy', 'true');
        await new Promise(resolve => requestAnimationFrame(resolve));
        feedback.textContent = form.dataset.previewKind === 'newsletter' ? 'Thông tin hợp lệ. Bản tin chưa mở đăng ký, email của bạn chưa được lưu hoặc thêm vào danh sách gửi thư.' : form.dataset.previewKind === 'gift' ? 'Bản xem trước đã sẵn sàng. Chưa có đơn đặt bánh hoặc thiệp nào được gửi đi.' : 'Thông tin hợp lệ. Kênh tiếp nhận trực tuyến chưa mở; nội dung của bạn chưa được gửi hoặc lưu. Bạn có thể tiếp tục chỉnh sửa tại đây.';
        feedback.hidden = false;
        form.removeAttribute('aria-busy');
        button.disabled = false;
        button.textContent = label;
        feedback.focus();
    });
});
const giftForm = document.querySelector('[data-preview-kind="gift"]');
giftForm?.addEventListener('input', () => {
    const product = giftForm.elements.product.selectedOptions[0];
    document.querySelector('[data-gift-preview-product]').textContent = product.value ? product.textContent : 'Chọn bánh để tặng';
    document.querySelector('[data-gift-preview-recipient]').textContent = giftForm.elements.recipient_name.value ? `Gửi đến ${giftForm.elements.recipient_name.value}` : 'Gửi đến người bạn thương';
    document.querySelector('[data-gift-preview-message]').textContent = giftForm.elements.message.value || 'Lời nhắn sẽ xuất hiện ở đây';
    document.querySelector('.gift-preview').dataset.design = giftForm.elements.design.value;
});
document.querySelector('[data-gift-preview-button]')?.addEventListener('click', () => {
    document.querySelector('.gift-preview').focus();
    document.querySelector('.gift-preview').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
document.querySelector('[data-store-region]')?.addEventListener('change', (event) => {
    let visible = 0;
    document.querySelectorAll('[data-store-card]').forEach((card) => { card.hidden = event.target.value !== 'all' && card.dataset.storeCard !== event.target.value; if (!card.hidden) visible++; });
    document.querySelector('[data-store-count]').textContent = `${visible} khu vực dự kiến`;
});
updateCartCount();
renderCart();
renderCheckout();
// Native POST forms keep the existing Fortify endpoints and server-side error responses.
document.querySelectorAll('form[method="POST"]').forEach((form) => {
    form.addEventListener('submit', () => {
        if (!form.checkValidity()) return;
        const button = form.querySelector('button[type="submit"]');
        if (!button) return;
        button.dataset.submitLabel = button.textContent;
        button.disabled = true;
        button.textContent = 'Đang xử lý…';
        form.setAttribute('aria-busy', 'true');
    });
});
window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    document.querySelectorAll('[data-submit-label]').forEach(button => {
        button.disabled = false;
        button.textContent = button.dataset.submitLabel;
        button.form?.removeAttribute('aria-busy');
    });
});
