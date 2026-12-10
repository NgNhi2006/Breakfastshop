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
]);

it('renders a product from the sample catalog', function () {
    $this->get(route('product.show', 'croissant-bo'))
        ->assertOk()
        ->assertSeeText('Croissant bơ')
        ->assertSeeText('42.000₫');
});

it('returns 404 for a product outside the sample catalog', function () {
    $this->get(route('product.show', 'khong-co-mon-nay'))->assertNotFound();
});
