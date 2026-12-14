@extends('shop.layout')
@section('title', 'Câu chuyện')
@section('content')
<section class="shop-container info-page"><p class="breadcrumb"><a href="{{ route('home') }}">Trang chủ</a> <span aria-hidden="true">/</span> Câu chuyện</p><div class="info-split"><div><h1>Một góc bếp cho những buổi sáng thong thả</h1><p>Bếp Sớm dành chỗ cho những buổi sáng thong thả. Thực đơn đặt bánh, món mặn và cà phê cạnh nhau để người xem có thể chọn một khởi đầu hợp ý.</p><p>Một chiếc bánh ấm, một ly cà phê và vài phút ngồi lại có thể làm ngày mới dịu dàng hơn.</p><x-shop.button :href="route('menu')">Khám phá thực đơn</x-shop.button></div><div class="info-image" role="img" aria-label="Hình sáng tạo về người làm bánh, không phải gian bếp thực tế của Bếp Sớm"></div></div></section>
@endsection
