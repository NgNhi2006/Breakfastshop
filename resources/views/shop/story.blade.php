@extends('shop.layout')
@section('title', 'Câu chuyện')
@section('content')
<section class="shop-container info-page"><p class="breadcrumb"><a href="{{ route('home') }}">Trang chủ</a> <span aria-hidden="true">/</span> Câu chuyện</p><div class="info-split"><div><h1>Một góc bếp cho những buổi sáng thong thả</h1><p>Bếp Sớm là tiệm ăn sáng tưởng tượng được dựng cho đồ án này. Thực đơn mẫu đặt bánh, món mặn và cà phê cạnh nhau để người xem có thể chọn một khởi đầu hợp ý.</p><p>Những hình ảnh và mức giá trên website chỉ minh họa cho trải nghiệm khám phá và đặt món. Câu chuyện này chưa đại diện cho một cửa hàng đang hoạt động.</p><x-shop.button :href="route('menu')">Khám phá thực đơn</x-shop.button></div><div class="info-image" role="img" aria-label="Người làm bánh trong gian bếp minh họa"></div></div></section>
@endsection
