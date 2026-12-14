@props(['product', 'headingLevel' => 'h3'])
<article class="product-card">
    <a class="product-card-image product-image product-image--{{ $product['image'] }}" href="{{ route('product.show', $product['slug']) }}" aria-label="Xem chi tiết {{ $product['name'] }}"></a>
    <div class="product-card-info">
        <div><p class="product-category">{{ $product['category'] }}</p>@if($headingLevel === 'h2')<h2><a href="{{ route('product.show', $product['slug']) }}">{{ $product['name'] }}</a></h2>@else<h3><a href="{{ route('product.show', $product['slug']) }}">{{ $product['name'] }}</a></h3>@endif</div>
        <span class="product-price">{{ number_format($product['price'], 0, ',', '.') }}₫</span>
    </div>
    @auth
        <button class="product-card-add" type="button" data-add-to-cart data-slug="{{ $product['slug'] }}" data-name="{{ $product['name'] }}" data-price="{{ $product['price'] }}" data-image="{{ $product['image'] }}" aria-label="Thêm vào giỏ: {{ $product['name'] }}">Thêm vào giỏ <span aria-hidden="true">+</span></button>
    @else
        <a class="product-card-add" href="{{ route('cart') }}" aria-label="Đăng nhập để thêm {{ $product['name'] }} vào giỏ">Đăng nhập để thêm vào giỏ <span aria-hidden="true">↗</span></a>
    @endauth
</article>
