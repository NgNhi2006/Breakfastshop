@extends('shop.layout')
@section('title', 'Bánh ngon cho buổi sáng')
@section('content')
<section class="home-hero" aria-labelledby="hero-heading">
    <div class="hero-copy">
        <h1 id="hero-heading">Hôm nay, mình<br> ăn sáng thật ngon</h1>
        <p>Một chiếc bánh giòn thơm, một ngụm cà phê đậm vị.<br class="desktop-break"> Chọn chút ngon lành cho ngày mới của bạn.</p>
        <div class="hero-actions"><x-shop.button :href="route('fulfillment.show', 'delivery')">Đặt hàng ngay</x-shop.button><x-shop.button :href="route('menu')" variant="outline">Xem thực đơn</x-shop.button></div>
    </div>
</section>
<section class="purchase-section shop-container" aria-label="Chọn cách đặt món">
    <article class="purchase-option"><a class="purchase-image purchase-image--0" href="{{ route('fulfillment.show', 'delivery') }}" aria-label="Giao món và nhận tại quán"></a><x-shop.button :href="route('fulfillment.show', 'delivery')">Giao món & nhận tại quán</x-shop.button><a class="purchase-secondary" href="{{ route('fulfillment.show', 'pickup') }}">Chọn nhận tại quán</a></article>
    <article class="purchase-option"><a class="purchase-image purchase-image--1" href="{{ route('catering') }}" aria-label="Bánh cho tiệc và sự kiện"></a><x-shop.button :href="route('catering')">Tiệc & sự kiện</x-shop.button><span class="purchase-secondary">Món ngon cho những buổi gặp gỡ</span></article>
    <article class="purchase-option"><a class="purchase-image purchase-image--2" href="{{ route('fulfillment.show', 'preorder') }}" aria-label="Đặt trước theo lịch"></a><x-shop.button :href="route('fulfillment.show', 'preorder')">Đặt trước theo lịch</x-shop.button><span class="purchase-secondary">Chuẩn bị cho một ngày bạn mong đợi</span></article>
</section>
<section class="home-menu" aria-labelledby="home-menu-heading"><div class="shop-container">
    <div class="center-heading"><h2 id="home-menu-heading">Thực đơn Bếp Sớm</h2><p>Bánh ngọt, bữa sáng và cà phê. Những món quen thuộc,<br class="desktop-break"> để mỗi người tìm thấy một khởi đầu hợp ý.</p><a class="text-link" href="{{ route('menu') }}">Xem thêm</a></div>
    <div class="carousel-controls" role="group" aria-label="Điều khiển danh mục"><button type="button" class="round-button" data-carousel-prev aria-label="Danh mục trước" aria-controls="category-carousel" disabled>←</button><button type="button" class="round-button" data-carousel-next aria-label="Danh mục tiếp" aria-controls="category-carousel">→</button></div>
    <div class="category-carousel" id="category-carousel" role="region" aria-roledescription="carousel" aria-label="Danh mục thực đơn" tabindex="0" data-category-carousel>
        @foreach(config('shop.categories') as $category)
        <a class="category-slide" href="{{ route('category.show', $category['slug']) }}"><span class="category-slide-image product-image product-image--{{ $category['image'] }}" aria-hidden="true"></span><h3>{{ $category['name'] }}</h3><span class="category-slide-link">Khám phá <span aria-hidden="true">↗</span></span></a>
        @endforeach
    </div><p class="visually-hidden" data-carousel-status aria-live="polite"></p>
</div></section>
<section class="home-story" aria-labelledby="story-heading">
    <div class="home-story-copy"><div><h2 id="story-heading">Một góc bếp.<br>Một ngày mới.</h2><p>Có những niềm vui bắt đầu rất nhỏ: bẻ một góc bánh, nhấp một ngụm cà phê, ngồi lại thêm vài phút.</p><p>Bếp Sớm dành chỗ cho những điều ấy. Từ bánh ngọt đến món mặn, chúng mình muốn buổi sáng là một khoảng thời gian bạn mong đợi.</p><x-shop.button :href="route('story')">Câu chuyện Bếp Sớm</x-shop.button></div></div>
    <div class="home-story-photo" role="img" aria-label="Hình sáng tạo về quá trình làm bánh, không phải địa điểm thực tế của Bếp Sớm"></div>
</section>
@include('shop.newsletter-form', ['standalone' => false])
@endsection
