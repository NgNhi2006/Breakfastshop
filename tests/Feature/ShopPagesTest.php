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
        ->assertSee(route('menu', ['nhan' => 'delivery']))
        ->assertSee(route('menu', ['nhan' => 'pickup']))
        ->assertSee(route('menu', ['nhan' => 'preorder']));
});

it('returns 404 for a product outside the sample catalog', function () {
    $this->get(route('product.show', 'khong-co-mon-nay'))->assertNotFound();
});
