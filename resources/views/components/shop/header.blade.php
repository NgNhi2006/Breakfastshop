<div class="shop-announcement"><button type="button" data-announcement-prev aria-label="Thông báo trước">‹</button><a href="{{ route('fulfillment.show', 'delivery') }}" data-announcement>Chọn cách nhận món cho hôm nay ↗</a><a href="{{ route('gift-card') }}" data-announcement hidden>Thử tạo thẻ quà tặng mẫu ↗</a><button type="button" data-announcement-next aria-label="Thông báo tiếp">›</button><span class="announcement-demo">Đơn hàng trên trang chỉ là bản demo</span></div>
<header class="shop-header">
    <div class="shop-header-inner">
        <button class="menu-toggle icon-button" type="button" aria-label="Mở menu" aria-controls="shop-navigation" aria-expanded="false" data-menu-toggle>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
        <a class="shop-logo" href="{{ route('home') }}"><span>Bếp</span><span>Sớm<span class="logo-dot">.</span></span></a>
        <nav class="shop-nav" id="shop-navigation" aria-label="Điều hướng chính">
            <a href="{{ route('home') }}" @if(request()->routeIs('home')) aria-current="page" @endif>Trang chủ</a>
            <details class="nav-categories"><summary>Thực đơn <span aria-hidden="true">⌄</span></summary><div class="nav-categories-panel"><a href="{{ route('menu') }}">Tất cả món</a>@foreach(config('shop.categories') as $category)<a href="{{ route('category.show', $category['slug']) }}">{{ $category['name'] }}</a>@endforeach</div></details>
            <details class="nav-categories"><summary>Đặt hàng <span aria-hidden="true">⌄</span></summary><div class="nav-categories-panel"><a href="{{ route('fulfillment.show', 'delivery') }}">Giao trong ngày</a><a href="{{ route('fulfillment.show', 'pickup') }}">Nhận tại quán</a><a href="{{ route('fulfillment.show', 'preorder') }}">Đặt trước</a><a href="{{ route('fulfillment.show', 'nationwide') }}">Giao xa</a><a href="{{ route('catering') }}">Catering và sự kiện</a><a href="{{ route('gift-card') }}">Thẻ quà tặng</a></div></details>
            <details class="nav-categories"><summary>Khám phá <span aria-hidden="true">⌄</span></summary><div class="nav-categories-panel"><a href="{{ route('story') }}">Câu chuyện</a><a href="{{ route('location') }}">Cửa hàng</a><a href="{{ route('information.show', 'cau-hoi-thuong-gap') }}">Câu hỏi thường gặp</a><a href="{{ route('information.show', 'hop-tac') }}">Hợp tác</a><a href="{{ route('contact') }}">Liên hệ</a></div></details>
        </nav>
        <div class="shop-header-actions">
            <button class="icon-button search-toggle" type="button" aria-label="Mở tìm kiếm" aria-controls="shop-search" aria-expanded="false" data-search-toggle><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg></button>
            <a class="header-order" href="{{ route('fulfillment.show', 'delivery') }}">Đặt món demo <span aria-hidden="true">↗</span></a>
            <a class="cart-link icon-button" href="{{ route('cart') }}" aria-label="Giỏ hàng, 0 món" data-cart-link>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 5h2l2 11h11l2-8H6M9 21h.01M17 21h.01" stroke-linecap="round" stroke-linejoin="round"/></svg>
                <span class="cart-count" data-cart-count hidden>0</span>
            </a>
        </div>
    </div>
    <form id="shop-search" class="header-search shop-container" action="{{ route('menu') }}" hidden><label for="header-search-input">Tìm món trong thực đơn mẫu</label><div><input id="header-search-input" name="q" type="search" placeholder="Tên món hoặc nhóm món" autocomplete="off"><button type="submit">Tìm món</button></div><div class="search-suggestions" data-search-suggestions aria-live="polite"></div>@foreach(config('shop.products') as $product)<span hidden data-search-product="{{ $product['name'] }}" data-search-url="{{ route('product.show', $product['slug']) }}"></span>@endforeach</form>
</header>
