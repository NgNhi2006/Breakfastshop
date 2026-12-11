@extends('shop.layout')
@section('title', 'Cửa hàng')
@section('content')
<section class="shop-container info-page"><p class="breadcrumb"><a href="{{ route('home') }}">Trang chủ</a> <span aria-hidden="true">/</span> Cửa hàng</p><h1>Ghé Bếp Sớm</h1><p class="info-lead">Bếp Sớm hiện là giao diện đồ án, chưa có địa điểm kinh doanh để đến nhận món. Địa chỉ và giờ mở cửa thật sẽ được công bố nếu dự án triển khai thực tế.</p><div class="info-box"><h2>Nhận tại quán trong bản demo</h2><p>Bạn có thể chọn “Nhận tại quán” hoặc “Đặt trước” để thử luồng thanh toán. Các lựa chọn này không giữ chỗ hay tạo đơn thật.</p><a class="text-link" href="{{ route('menu', ['nhan' => 'pickup']) }}">Chọn món mẫu ↗</a></div></section>
@endsection
