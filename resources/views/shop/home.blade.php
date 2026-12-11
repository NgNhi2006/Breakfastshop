@extends('shop.layout')
@section('title', 'Bánh ngon cho buổi sáng')
@section('content')
<section class="home-hero">
    <div class="hero-copy">
        <h1>Hôm nay, mình ăn sáng thật ngon</h1>
        <p>Bánh thơm vừa ra lò, một ly cà phê mát và vài phút dành riêng cho bạn.</p>
        <div class="hero-actions"><x-shop.button :href="route('menu')">Xem thực đơn</x-shop.button><a href="#mon-duoc-yeu-thich" class="text-link">Khám phá món yêu thích <span aria-hidden="true">↓</span></a></div>
    </div>
</section>
<section class="fulfillment-section"><div class="shop-container"><div class="section-heading"><div><h2>Chọn cách nhận món</h2><p>Mỗi cách đặt có những bước riêng trong bản demo</p></div></div><div class="fulfillment-options">@foreach(config('shop.fulfillmentMethods') as $method)<a href="{{ $method['slug'] === 'catering' ? route('catering') : ($method['slug'] === 'gifting' ? route('gift-card') : route('fulfillment.show', $method['slug'])) }}"><h3>{{ $method['name'] }}</h3><p>{{ $method['description'] }}</p><span>Khám phá ↗</span></a>@endforeach</div></div></section>
<section class="shop-container home-categories"><div class="section-heading"><div><h2>Hôm nay bạn muốn ăn gì?</h2><p>Đi thẳng đến nhóm món hợp với buổi sáng của bạn</p></div><a class="text-link" href="{{ route('menu') }}">Tất cả danh mục ↗</a></div><div class="category-links category-links--photo">@foreach(config('shop.categories') as $category)<a href="{{ route('category.show', $category['slug']) }}"><span class="category-photo product-image product-image--{{ $category['image'] }}" aria-hidden="true"></span><strong>{{ $category['name'] }}</strong><span aria-hidden="true">↗</span></a>@endforeach</div></section>
<section class="shop-container home-favorites" id="mon-duoc-yeu-thich">
    <div class="section-heading"><div><h2>Những món cho ngày mới</h2><p>Từ chiếc bánh đầu tiên đến ngụm cà phê cuối cùng</p></div><a class="text-link" href="{{ route('menu') }}">Xem tất cả <span aria-hidden="true">↗</span></a></div>
    <div class="carousel-controls" role="group" aria-label="Duyệt món nổi bật"><button type="button" data-carousel-prev aria-label="Món trước">←</button><button type="button" data-carousel-next aria-label="Món tiếp">→</button></div><div class="product-grid" data-product-carousel tabindex="0" aria-label="Món nổi bật">@foreach(array_slice($products, 0, 6) as $product)<x-shop.product-card :product="$product" />@endforeach</div>
</section>
<section class="story-section" id="cau-chuyen"><div class="shop-container story-grid"><div class="story-image" role="img" aria-label="Người làm bánh trong gian bếp minh họa của Bếp Sớm"></div><div class="story-copy"><h2>Một buổi sáng có thể bắt đầu từ điều rất nhỏ</h2><p>Bếp Sớm là góc bánh tưởng tượng cho đồ án này. Chúng mình chọn những món quen, đặt cạnh nhau như một lời nhắc: dừng lại một chút, ăn ngon một chút, rồi hãy bắt đầu ngày mới.</p><x-shop.button :href="route('story')" variant="outline">Đọc câu chuyện</x-shop.button></div></div></section>
<section class="shop-container home-favorites"><div class="section-heading"><div><h2>Một món để gửi tặng</h2><p>Thêm lời nhắn vào một thẻ quà tặng minh họa</p></div></div><div class="gift-campaign"><div class="gift-campaign-image product-image product-image--4" role="img" aria-label="Toast dâu minh họa"></div><div><h3>Chọn một lời chúc thật vừa</h3><p>Thiết kế thẻ, chọn mệnh giá và xem trước lời nhắn. Không có thẻ thật được phát hành.</p><x-shop.button :href="route('gift-card')">Tạo thẻ quà tặng</x-shop.button></div></div></section>
<section class="shop-container home-last"><p>Bạn thích ngọt, thích mặn hay chỉ cần một ly cà phê?</p><h2>Buổi sáng nào cũng có món hợp ý.</h2><x-shop.button :href="route('menu')">Đi xem thực đơn</x-shop.button></section>
@endsection
