<?php

it('renders the public shop pages with demo content', function (string $route, string $text) {
    $this->get(route($route))
        ->assertOk()
        ->assertSeeText($text);
})->with([
    ['home', 'Hôm nay, mình ăn sáng thật ngon'],
    ['menu', 'Chọn món cho buổi sáng'],
    ['cart', 'Giỏ hàng của bạn'],
    ['checkout', 'Thông tin nhận món'],
    ['story', 'Một góc bếp cho những buổi sáng thong thả'],
    ['location', 'Ghé Bếp Sớm'],
    ['contact', 'Liên hệ Bếp Sớm'],
]);

it('renders a product from the sample catalog', function () {
    $this->get(route('product.show', 'croissant-bo'))
        ->assertOk()
        ->assertSeeText('Croissant bơ')
        ->assertSeeText('42.000₫')
        ->assertSeeText('Thành phần minh họa:')
        ->assertSeeText('Dị ứng: Chưa được xác minh.');
});

it('links the sample catalog and receipt choices from the home page', function () {
    $this->get(route('home'))
        ->assertOk()
        ->assertSee(route('fulfillment.show', 'delivery'))
        ->assertSee(route('fulfillment.show', 'pickup'))
        ->assertSee(route('fulfillment.show', 'preorder'))
        ->assertSee(route('gift-card'));
});

it('renders every observed storefront page type', function (string $url, string $text) {
    $this->get($url)->assertOk()->assertSeeText($text);
})->with([
    ['/danh-muc/banh-ngot', 'Bánh ngọt'],
    ['/dat-hang/delivery', 'Giao trong ngày'],
    ['/dat-hang/pickup', 'Nhận tại quán'],
    ['/dat-hang/preorder', 'Đặt trước'],
    ['/dat-hang/nationwide', 'Giao xa'],
    ['/catering', 'Yêu cầu catering mẫu'],
    ['/the-qua-tang', 'Thiết kế thẻ'],
    ['/ban-tin', 'Gửi một chút buổi sáng'],
    ['/cua-hang/bep-som-trung-tam', 'Bếp Sớm Trung tâm'],
    ['/thong-tin/cau-hoi-thuong-gap', 'Câu hỏi thường gặp'],
    ['/thanh-toan/pickup', 'Điểm nhận mẫu'],
    ['/thanh-toan/nationwide', 'Mã bưu chính'],
    ['/thanh-toan/delivery', 'Khung giờ giao trong ngày'],
    ['/thanh-toan/preorder', 'Đặt trước cho ngày sau hôm nay'],
]);

it('rejects unknown catalog and content slugs', function () {
    $this->get('/danh-muc/khong-co')->assertNotFound();
    $this->get('/cua-hang/khong-co')->assertNotFound();
    $this->get('/thong-tin/khong-co')->assertNotFound();
    $this->get('/dat-hang/khong-co')->assertNotFound();
    $this->get('/thanh-toan/khong-co')->assertNotFound();
});

it('keeps every configured storefront destination reachable', function () {
    foreach (config('shop.categories') as $category) {
        $this->get(route('category.show', $category['slug']))->assertOk();
    }

    foreach (config('shop.stores') as $store) {
        $this->get(route('store.show', $store['slug']))->assertOk();
    }

    foreach (config('shop.fulfillmentMethods') as $method) {
        $this->get(route('fulfillment.show', $method['slug']))->assertOk();
    }

    foreach (config('shop.pages') as $page) {
        $this->get(route('information.show', $page['slug']))->assertOk();
    }
});

it('returns 404 for a product outside the sample catalog', function () {
    $this->get(route('product.show', 'khong-co-mon-nay'))->assertNotFound();
});
