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
<section class="shop-container home-categories"><div class="section-heading"><div><h2>Hôm nay bạn muốn ăn gì?</h2><p>Đi thẳng đến nhóm món hợp với buổi sáng của bạn</p></div></div><div class="category-links"><a href="{{ route('menu', ['nhom' => 'Bữa sáng']) }}">Bữa sáng <span aria-hidden="true">↗</span></a><a href="{{ route('menu', ['nhom' => 'Bánh ngọt']) }}">Bánh ngọt <span aria-hidden="true">↗</span></a><a href="{{ route('menu', ['nhom' => 'Thức uống']) }}">Thức uống <span aria-hidden="true">↗</span></a></div></section>
<section class="fulfillment-section"><div class="shop-container"><div class="section-heading"><div><h2>Chọn cách nhận món</h2><p>Ba lựa chọn minh họa cho luồng đặt món của đồ án</p></div></div><div class="fulfillment-options"><a href="{{ route('menu', ['nhan' => 'delivery']) }}"><h3>Giao hàng</h3><p>Điền địa chỉ khi hoàn tất bản demo</p><span>Xem món ↗</span></a><a href="{{ route('menu', ['nhan' => 'pickup']) }}"><h3>Nhận tại quán</h3><p>Chọn thời gian và xem thông tin cửa hàng minh họa</p><span>Xem món ↗</span></a><a href="{{ route('menu', ['nhan' => 'preorder']) }}"><h3>Đặt trước</h3><p>Chọn ngày và khung giờ nhận món mẫu</p><span>Xem món ↗</span></a></div></div></section>
<section class="shop-container home-favorites" id="mon-duoc-yeu-thich">
    <div class="section-heading"><div><h2>Những món cho ngày mới</h2><p>Từ chiếc bánh đầu tiên đến ngụm cà phê cuối cùng</p></div><a class="text-link" href="{{ route('menu') }}">Xem tất cả <span aria-hidden="true">↗</span></a></div>
    <div class="product-grid">@foreach(array_slice($products, 0, 3) as $product)<x-shop.product-card :product="$product" />@endforeach</div>
</section>
<section class="story-section" id="cau-chuyen"><div class="shop-container story-grid"><div class="story-image" role="img" aria-label="Người làm bánh trong gian bếp minh họa của Bếp Sớm"></div><div class="story-copy"><h2>Một buổi sáng có thể bắt đầu từ điều rất nhỏ</h2><p>Bếp Sớm là góc bánh tưởng tượng cho đồ án này. Chúng mình chọn những món quen, đặt cạnh nhau như một lời nhắc: dừng lại một chút, ăn ngon một chút, rồi hãy bắt đầu ngày mới.</p><x-shop.button :href="route('story')" variant="outline">Đọc câu chuyện</x-shop.button></div></div></section>
<section class="shop-container home-last"><p>Bạn thích ngọt, thích mặn hay chỉ cần một ly cà phê?</p><h2>Buổi sáng nào cũng có món hợp ý.</h2><x-shop.button :href="route('menu')">Đi xem thực đơn</x-shop.button></section>
@endsection
