<section class="newsletter-section" aria-labelledby="newsletter-heading">
    <div class="newsletter-inner">
        @if($standalone)<h1 id="newsletter-heading">Gửi một chút buổi sáng<br>đến hộp thư</h1>@else<h2 id="newsletter-heading">Gửi một chút buổi sáng<br>đến hộp thư</h2>@endif
        <p>Chuyện từ góc bếp, món bánh bạn có thể thích<br class="desktop-break"> và những điều mới của Bếp Sớm.</p>
        <form class="newsletter-form" data-preview-form data-preview-kind="newsletter" novalidate>
            <div class="newsletter-names"><label>Tên<input name="first_name" autocomplete="given-name" placeholder="Tên của bạn" required maxlength="80"></label><label>Họ<input name="last_name" autocomplete="family-name" placeholder="Họ của bạn" required maxlength="80"></label></div>
            <label>Email<input name="email" type="email" autocomplete="email" placeholder="Địa chỉ email" required maxlength="254"></label>
            <p class="form-error" data-preview-error role="alert" hidden>Vui lòng nhập họ, tên và email hợp lệ.</p>
            <x-shop.button type="submit" disabled data-preview-submit>Đăng ký bản tin</x-shop.button>
            <p class="form-availability">Bản tin chưa mở đăng ký. Bạn có thể kiểm tra thông tin tại đây; dữ liệu chưa được gửi hoặc lưu.</p>
            <p class="form-feedback" data-preview-feedback role="status" tabindex="-1" hidden></p>
        </form>
    </div>
</section>
