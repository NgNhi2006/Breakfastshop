@extends('shop.layout')
@section('title', 'Đăng ký')
@section('content')
<section class="shop-container auth-page"><div class="auth-panel">
    <p class="breadcrumb"><a href="{{ route('home') }}">Trang chủ</a> / Đăng ký</p><h1>Tạo tài khoản</h1><p>Chỉ cần vài thông tin để bắt đầu cùng Bếp Sớm.</p>
    <form method="POST" action="{{ route('register.store') }}" class="checkout-form">@csrf
        <label>Họ tên <input name="name" type="text" value="{{ old('name') }}" autocomplete="name" required autofocus @error('name') aria-invalid="true" @enderror></label>
        @error('name') <span class="field-error" role="alert">Vui lòng nhập họ tên hợp lệ.</span> @enderror
        <label>Email <input name="email" type="email" value="{{ old('email') }}" autocomplete="email" required @error('email') aria-invalid="true" @enderror></label>
        @error('email') <span class="field-error" role="alert">Vui lòng nhập email hợp lệ và chưa được sử dụng.</span> @enderror
        <label>Mật khẩu <span class="password-field"><input name="password" type="password" autocomplete="new-password" minlength="8" required id="register-password"><button type="button" data-password-toggle="register-password" aria-label="Hiện mật khẩu">Hiện</button></span></label>
        @error('password') <span class="field-error" role="alert">Mật khẩu cần có ít nhất 8 ký tự và khớp với phần xác nhận.</span> @enderror
        <label>Xác nhận mật khẩu <span class="password-field"><input name="password_confirmation" type="password" autocomplete="new-password" minlength="8" required id="register-confirmation"><button type="button" data-password-toggle="register-confirmation" aria-label="Hiện mật khẩu">Hiện</button></span></label>
        @error('password_confirmation') <span class="field-error" role="alert">{{ $message }}</span> @enderror
        <x-shop.button type="submit">Đăng ký</x-shop.button>
    </form><p>Đã có tài khoản? <a class="text-link" href="{{ route('login') }}">Đăng nhập ↗</a></p>
</div></section>
@endsection
