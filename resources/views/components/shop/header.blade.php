<div class="shop-announcement"><span>Một chút ngon lành cho mỗi buổi sáng</span><span class="announcement-demo">Đơn hàng trên trang chỉ là bản demo</span></div>
<header class="shop-header">
    <div class="shop-header-inner">
        <button class="menu-toggle icon-button" type="button" aria-label="Mở menu" aria-controls="shop-navigation" aria-expanded="false" data-menu-toggle>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
        <a class="shop-logo" href="{{ route('home') }}"><span>Bếp</span><span>Sớm<span class="logo-dot">.</span></span></a>
        <nav class="shop-nav" id="shop-navigation" aria-label="Điều hướng chính">
            <a href="{{ route('home') }}" @if(request()->routeIs('home')) aria-current="page" @endif>Trang chủ</a>
            <a href="{{ route('menu') }}" @if(request()->routeIs('menu') || request()->routeIs('product.show')) aria-current="page" @endif>Thực đơn</a>
            <a href="{{ route('home') }}#cau-chuyen">Bếp của chúng mình</a>
        </nav>
        <div class="shop-header-actions">
            <a class="header-order" href="{{ route('menu') }}">Chọn món <span aria-hidden="true">↗</span></a>
            <a class="cart-link icon-button" href="{{ route('cart') }}" aria-label="Giỏ hàng, 0 món" data-cart-link>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 5h2l2 11h11l2-8H6M9 21h.01M17 21h.01" stroke-linecap="round" stroke-linejoin="round"/></svg>
                <span class="cart-count" data-cart-count hidden>0</span>
            </a>
        </div>
    </div>
</header>
