@extends('shop.layout')
@section('title', 'Xác nhận đặt món')
@section('content')
@php($methodNames = ['delivery' => 'Giao trong ngày', 'pickup' => 'Nhận tại quán', 'preorder' => 'Đặt trước', 'nationwide' => 'Giao xa'])
<section class="shop-container checkout-page" data-checkout-method="{{ $method }}">
    <p class="breadcrumb"><a href="{{ route('home') }}">Trang chủ</a> / <a href="{{ route('cart') }}">Giỏ hàng</a> / {{ $methodNames[$method] }}</p>
    <h1>Thông tin nhận món</h1><p class="page-subtitle">{{ $methodNames[$method] }} · Kiểm tra thông tin trước khi hoàn tất.</p>
    <nav class="checkout-method-nav" aria-label="Chọn cách nhận món">@foreach($methodNames as $slug => $name)<a href="{{ route('checkout', $slug) }}" @if($method === $slug) aria-current="page" @endif>{{ $name }}</a>@endforeach</nav>
    <div class="checkout-success" data-checkout-empty hidden><h2>Giỏ hàng đang trống</h2><p>Hãy chọn món trước khi đi tiếp.</p><x-shop.button :href="route('menu')">Đi chọn món</x-shop.button></div>
    <div class="checkout-layout"><form id="checkout-form" class="checkout-form" novalidate>
        <h2>Liên hệ</h2><div class="form-grid"><label>Họ và tên <input name="name" type="text" autocomplete="name" required></label><label>Số điện thoại <input name="phone" type="tel" inputmode="tel" autocomplete="tel" required pattern="[0-9]{9,15}"></label></div>
        <h2>{{ $methodNames[$method] }}</h2>
        @if($method === 'delivery' || $method === 'nationwide')
            <label>Địa chỉ nhận món <input name="address" type="text" autocomplete="street-address" required></label>
            @if($method === 'delivery')<label>Khung giờ giao <select name="delivery_time" required><option value="">Chọn khung giờ</option><option value="07:00-10:00">07:00–10:00</option><option value="10:00-13:00">10:00–13:00</option><option value="13:00-17:00">13:00–17:00</option></select></label>@endif
            @if($method === 'nationwide')<div class="form-grid"><label>Tỉnh hoặc thành phố <input name="province" required></label><label>Mã bưu chính <input name="postal_code" inputmode="numeric" required></label></div>@endif
        @else
            <label>Điểm nhận <select name="store" required><option value="">Chọn điểm nhận</option>@foreach($stores as $store)<option value="{{ $store['slug'] }}">{{ $store['name'] }} · {{ $store['region'] }}</option>@endforeach</select></label>
            <div class="form-grid"><label>Ngày nhận <input name="pickup_date" type="date" required></label><label>Khung giờ <select name="pickup_time" required><option value="">Chọn giờ</option><option value="07:00-09:00">07:00–09:00</option><option value="09:00-11:00">09:00–11:00</option><option value="11:00-13:00">11:00–13:00</option></select></label></div>
        @endif
        <label>Ghi chú <textarea name="note" rows="3"></textarea></label>
        <p>Chưa có thanh toán trực tuyến hoặc đơn hàng được gửi đi.</p>
        <p class="form-error" data-form-error role="alert" hidden>Vui lòng kiểm tra các thông tin bắt buộc.</p><x-shop.button type="submit" disabled>Kiểm tra thông tin</x-shop.button>
    </form><aside class="order-summary checkout-summary"><h2>Món bạn đã chọn</h2><div data-checkout-items></div><div class="summary-row"><span>Phí dự kiến</span><strong data-checkout-fee>0₫</strong></div><div class="summary-total"><span>Tổng tạm tính</span><strong data-checkout-total>0₫</strong></div><a class="text-link" href="{{ route('cart') }}">Sửa giỏ hàng ↗</a></aside></div>
    <div class="checkout-success" data-checkout-success hidden tabindex="-1"><h2>Thông tin đã được kiểm tra</h2><p>Đơn hàng chưa được tạo hoặc gửi đi. Món vẫn ở trong giỏ để bạn xem lại.</p><p data-payment-status>Chưa thu tiền.</p><x-shop.button :href="route('cart')">Quay lại giỏ hàng</x-shop.button></div>
</section>
@endsection
