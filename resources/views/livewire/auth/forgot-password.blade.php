@extends('shop.layout')
@section('title', 'Quên mật khẩu')
@section('content')
<section class="shop-container auth-page"><div class="auth-panel"><p class="breadcrumb"><a href="{{ route('login') }}">Đăng nhập</a> / Quên mật khẩu</p><h1>Quên mật khẩu?</h1><p>Nhập email để nhận liên kết đặt lại mật khẩu.</p>@if(session('status'))<p class="auth-status" role="status">{{ session('status') }}</p>@endif<form method="POST" action="{{ route('password.email') }}" class="checkout-form">@csrf<label>Email <input name="email" type="email" value="{{ old('email') }}" autocomplete="email" required autofocus></label>@error('email')<span class="field-error" role="alert">Vui lòng kiểm tra địa chỉ email.</span>@enderror<x-shop.button type="submit">Gửi liên kết đặt lại</x-shop.button></form><p><a class="text-link" href="{{ route('login') }}">Quay lại đăng nhập ↗</a></p></div></section>
@endsection
