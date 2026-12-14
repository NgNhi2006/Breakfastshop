<footer class="shop-footer">
    <div class="shop-container footer-grid">
        <div><a class="footer-logo" href="{{ route('home') }}">Bếp Sớm<span>.</span></a><p>Bánh ngon, cà phê thơm.<br>Một chút thảnh thơi cho ngày mới.</p><a href="{{ route('newsletter') }}">Chuyện từ góc bếp ↗</a></div>
        <div><h2>Khám phá Bếp Sớm</h2><a href="{{ route('menu') }}">Thực đơn</a><a href="{{ route('story') }}">Câu chuyện</a><a href="{{ route('location') }}">Cửa hàng</a><a href="{{ route('gift-card') }}">Bánh kèm thiệp tặng</a><a href="{{ route('contact') }}">Liên hệ</a></div>
        <div><h2>Đặt món cùng bạn</h2><a href="{{ route('fulfillment.show', 'delivery') }}">Giao trong ngày</a><a href="{{ route('fulfillment.show', 'pickup') }}">Nhận tại quán</a><a href="{{ route('fulfillment.show', 'preorder') }}">Đặt trước theo lịch</a><a href="{{ route('catering') }}">Tiệc và sự kiện</a><a href="{{ route('information.show', 'cau-hoi-thuong-gap') }}">Câu hỏi thường gặp</a></div>
    </div>
    <div class="shop-container footer-bottom"><span>© {{ date('Y') }} Bếp Sớm · Bánh và bữa sáng</span><span><a href="{{ route('information.show', 'quyen-rieng-tu') }}">Quyền riêng tư</a> · <a href="{{ route('information.show', 'dieu-khoan') }}">Điều khoản</a> · <a href="{{ route('information.show', 'tro-nang-tiep-can') }}">Trợ năng</a></span></div>
</footer>
