@extends('shop.layout')
@section('title', 'Bản tin')
@section('content')
<section class="shop-container form-page"><p class="breadcrumb"><a href="{{ route('home') }}">Trang chủ</a> / Bản tin</p><div class="form-page-heading"><h1>Gửi một chút buổi sáng đến hộp thư</h1><p>Thử biểu mẫu đăng ký bản tin. Chưa có email nào được lưu hoặc gửi.</p></div><form class="checkout-form compact-form" data-demo-form data-demo-kind="newsletter" novalidate><label>Tên <input name="name" autocomplete="given-name" required></label><label>Email <input name="email" type="email" autocomplete="email" required></label><p class="form-error" data-demo-error role="alert" hidden>Vui lòng nhập tên và email hợp lệ.</p><x-shop.button type="submit">Xem xác nhận demo</x-shop.button></form><div class="checkout-success" data-demo-success hidden tabindex="-1"><h2>Đã hoàn tất bản demo</h2><p>Địa chỉ email chưa được lưu hay thêm vào danh sách gửi thư.</p></div></section>
@endsection
