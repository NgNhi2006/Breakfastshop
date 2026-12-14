@extends('shop.layout')
@section('title', 'Bánh kèm thiệp tặng')
@section('content')
<section class="shop-container form-page">
    <p class="breadcrumb"><a href="{{ route('home') }}">Trang chủ</a> / Bánh kèm thiệp tặng</p>
    <div class="form-page-heading"><h1>Tặng bánh, gửi thêm lời thương</h1><p>Chọn món bánh và viết lời nhắn trên thiệp đi kèm. Đây là bản xem trước; món bánh và thiệp chưa được đặt hoặc gửi đi.</p></div>
    <div class="form-page-layout">
        <form class="checkout-form" data-preview-form data-preview-kind="gift" novalidate>
            <h2>Chọn bánh và thiệp</h2>
            <label>Món bánh <select name="product" required><option value="">Chọn bánh để tặng</option>@foreach(config('shop.products') as $product)@if(in_array($product['category'], ['Bánh ngọt', 'Quà tặng']))<option value="{{ $product['slug'] }}">{{ $product['name'] }}</option>@endif @endforeach</select></label>
            <fieldset class="gift-designs"><legend>Kiểu thiệp</legend><label><input type="radio" name="design" value="morning" checked> Buổi sáng ấm</label><label><input type="radio" name="design" value="cake"> Bánh ngọt</label><label><input type="radio" name="design" value="coffee"> Cà phê</label></fieldset>
            <div class="form-grid"><label>Người nhận <input name="recipient_name" required></label><label>Người gửi <input name="sender_name" required></label></div>
            <label>Lời nhắn <textarea name="message" rows="3" maxlength="180" placeholder="Một lời chúc ngắn"></textarea></label>
            <p class="form-error" data-preview-error role="alert" hidden>Vui lòng chọn bánh và điền thông tin trên thiệp.</p>
            <div class="hero-actions"><button class="shop-button shop-button--outline" type="button" data-gift-preview-button>Xem trước thiệp</button><x-shop.button type="submit" disabled data-preview-submit>Xác nhận bản xem trước</x-shop.button></div>
        </form>
        <aside class="gift-preview" aria-live="polite" tabindex="-1"><span>Bếp Sớm.</span><p>Thiệp đi cùng món bánh</p><strong data-gift-preview-product>Chọn bánh để tặng</strong><small data-gift-preview-recipient>Gửi đến người bạn thương</small><blockquote data-gift-preview-message>Lời nhắn sẽ xuất hiện ở đây</blockquote><em>Bản xem trước · chưa đặt bánh</em></aside>
    </div>
    <div class="checkout-success" data-preview-success hidden tabindex="-1"><h2>Đã hoàn tất bản xem trước</h2><p>Bạn đã xem trước bánh và lời nhắn trên thiệp. Chưa có đơn đặt bánh hoặc thiệp nào được gửi đi.</p><x-shop.button :href="route('gift-card')">Tạo bản xem trước khác</x-shop.button></div>
</section>
@endsection
