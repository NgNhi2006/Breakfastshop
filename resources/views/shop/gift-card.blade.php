@extends('shop.layout')
@section('title', 'Thẻ quà tặng')
@section('content')
<section class="shop-container form-page">
    <p class="breadcrumb"><a href="{{ route('home') }}">Trang chủ</a> / Thẻ quà tặng</p>
    <div class="form-page-heading"><h1>Một lời chúc cho buổi sáng</h1><p>Tạo và xem trước thẻ quà tặng mẫu. Thẻ không có giá trị thanh toán, không được gửi đi và không lưu thông tin người nhận.</p></div>
    <div class="form-page-layout">
        <form class="checkout-form" data-demo-form data-demo-kind="gift" novalidate>
            <h2>Thiết kế thẻ</h2>
            <fieldset class="gift-designs"><legend>Chọn thiết kế</legend><label><input type="radio" name="design" value="morning" checked> Buổi sáng ấm</label><label><input type="radio" name="design" value="cake"> Bánh ngọt</label><label><input type="radio" name="design" value="coffee"> Cà phê</label></fieldset>
            <label>Mệnh giá mẫu <select name="amount" required><option value="">Chọn mệnh giá</option><option value="100000">100.000₫</option><option value="200000">200.000₫</option><option value="500000">500.000₫</option></select></label>
            <div class="form-grid"><label>Người nhận <input name="recipient_name" required></label><label>Người gửi <input name="sender_name" required></label></div>
            <label>Lời nhắn <textarea name="message" rows="3" maxlength="180" placeholder="Một lời chúc ngắn"></textarea></label>
            <fieldset><legend>Cách gửi mẫu</legend><label><input type="radio" name="delivery_channel" value="email" checked> Email</label><label><input type="radio" name="delivery_channel" value="sms"> SMS</label><label><input type="radio" name="delivery_channel" value="print"> Tự in</label></fieldset>
            <label data-gift-email>Email người nhận <input name="recipient_email" type="email" required></label>
            <label data-gift-phone hidden>Số điện thoại người nhận <input name="recipient_phone" type="tel" pattern="[0-9]{9,15}"></label>
            <fieldset><legend>Thời điểm gửi mẫu</legend><label><input type="radio" name="send_when" value="now" checked> Gửi ngay</label><label><input type="radio" name="send_when" value="later"> Chọn ngày</label></fieldset>
            <label data-gift-date hidden>Ngày gửi dự kiến <input name="send_date" type="date"></label>
            <p class="form-error" data-demo-error role="alert" hidden>Vui lòng kiểm tra thông tin thẻ.</p>
            <div class="hero-actions"><button class="shop-button shop-button--outline" type="button" data-gift-preview-button>Xem trước thẻ</button><x-shop.button type="submit">Xem xác nhận demo</x-shop.button></div>
        </form>
        <aside class="gift-preview" aria-live="polite" tabindex="-1"><span>Bếp Sớm.</span><p>Một buổi sáng dành cho bạn</p><strong data-gift-preview-amount>Chọn mệnh giá</strong><small data-gift-preview-recipient>Gửi đến người bạn thương</small><blockquote data-gift-preview-message>Lời nhắn sẽ xuất hiện ở đây</blockquote><em>Thẻ mẫu · không có giá trị sử dụng</em></aside>
    </div>
    <div class="checkout-success" data-demo-success hidden tabindex="-1"><h2>Đã hoàn tất bản xem trước</h2><p>Thẻ quà tặng chưa được mua, tạo mã hay gửi đi.</p><x-shop.button :href="route('gift-card')">Tạo thẻ khác</x-shop.button></div>
</section>
@endsection
