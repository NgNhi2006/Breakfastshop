@extends('shop.layout')
@section('title', 'Liên hệ')
@section('content')
<section class="shop-container info-page"><p class="breadcrumb"><a href="{{ route('home') }}">Trang chủ</a> <span aria-hidden="true">/</span> Liên hệ</p><h1>Liên hệ Bếp Sớm</h1><p class="info-lead">Đây là website đồ án, chưa có số điện thoại, email hoặc bộ phận chăm sóc khách hàng thật. Nếu cần trao đổi về bản demo, vui lòng liên hệ người thực hiện đồ án qua kênh đã được cung cấp riêng.</p><div class="info-box"><h2>Bạn đang tìm món?</h2><p>Thực đơn mẫu có thể tìm theo tên, lọc theo nhóm và xem thông tin từng món.</p><a class="text-link" href="{{ route('menu') }}">Đến thực đơn ↗</a></div></section>
@endsection
