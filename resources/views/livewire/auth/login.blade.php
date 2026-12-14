@extends('shop.layout')
@section('title', 'Đăng nhập')
@section('content')
<section class="shop-container auth-page"><div class="auth-panel">
    <p class="breadcrumb"><a href="{{ route('home') }}">Trang chủ</a> / Đăng nhập</p><h1>Chào bạn trở lại</h1><p>Đăng nhập để quản lý thông tin cá nhân.</p>
    @if(session('status')) <p class="auth-status" role="status">{{ session('status') }}</p> @endif
    <form method="POST" action="{{ route('login.store') }}" class="checkout-form">@csrf
        <label>Email <input name="email" type="email" value="{{ old('email') }}" autocomplete="email" required autofocus @error('email') aria-invalid="true" @enderror></label>
        @error('email') <span class="field-error" role="alert">Email hoặc mật khẩu không đúng. Vui lòng kiểm tra và thử lại.</span> @enderror
        <label>Mật khẩu <span class="password-field"><input name="password" type="password" autocomplete="current-password" required id="login-password"><button type="button" data-password-toggle="login-password" aria-label="Hiện mật khẩu">Hiện</button></span></label>
        @error('password') <span class="field-error" role="alert">Vui lòng nhập mật khẩu.</span> @enderror
        <div class="auth-options"><label><input type="checkbox" name="remember" value="1" @checked(old('remember'))> Ghi nhớ đăng nhập</label><a href="{{ route('password.request') }}">Quên mật khẩu?</a></div>
        <x-shop.button type="submit">Đăng nhập</x-shop.button>
    </form><p>Chưa có tài khoản? <a class="text-link" href="{{ route('register') }}">Đăng ký ↗</a></p>
</div></section>
@endsection
