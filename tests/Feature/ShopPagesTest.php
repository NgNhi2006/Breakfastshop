<?php

use App\Models\User;

it('renders the public shop pages with demo content', function (string $route, string $text) {
    $this->get(route($route))
        ->assertOk()
        ->assertSeeText($text);
})->with([
    ['home', 'Hôm nay, mình ăn sáng thật ngon'],
    ['menu', 'Chọn món cho buổi sáng'],
    ['story', 'Một góc bếp cho những buổi sáng thong thả'],
    ['location', 'Ghé Bếp Sớm'],
    ['contact', 'Liên hệ Bếp Sớm'],
]);

it('renders a product from the sample catalog', function () {
    $this->get(route('product.show', 'croissant-bo'))
        ->assertOk()
        ->assertSeeText('Croissant bơ')
        ->assertSeeText('42.000₫')
        ->assertSeeText('Thành phần:')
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

it('pairs a cake with a message card instead of selling a standalone card', function () {
    $this->get(route('gift-card'))
        ->assertOk()
        ->assertSee('name="product"', false)
        ->assertSeeText('Toast mứt dâu')
        ->assertSeeText('Lời nhắn')
        ->assertDontSee('name="amount"', false)
        ->assertDontSee('name="delivery_channel"', false);
});

it('renders every observed storefront page type', function (string $url, string $text) {
    if (str_starts_with($url, '/thanh-toan')) {
        $this->actingAs(User::factory()->create());
    }

    $this->get($url)->assertOk()->assertSeeText($text);
})->with([
    ['/danh-muc/banh-ngot', 'Bánh ngọt'],
    ['/dat-hang/delivery', 'Giao trong ngày'],
    ['/dat-hang/pickup', 'Nhận tại quán'],
    ['/dat-hang/preorder', 'Đặt trước'],
    ['/dat-hang/nationwide', 'Giao xa'],
    ['/catering', 'Yêu cầu tiệc và sự kiện'],
    ['/the-qua-tang', 'Chọn bánh và thiệp'],
    ['/ban-tin', 'Gửi một chút buổi sáng'],
    ['/cua-hang/bep-som-trung-tam', 'Bếp Sớm Trung tâm'],
    ['/thong-tin/cau-hoi-thuong-gap', 'Câu hỏi thường gặp'],
    ['/thanh-toan/pickup', 'Điểm nhận'],
    ['/thanh-toan/nationwide', 'Mã bưu chính'],
    ['/thanh-toan/delivery', 'Khung giờ giao'],
    ['/thanh-toan/preorder', 'Ngày nhận'],
]);

it('rejects unknown catalog and content slugs', function () {
    $this->get('/danh-muc/khong-co')->assertNotFound();
    $this->get('/cua-hang/khong-co')->assertNotFound();
    $this->get('/thong-tin/khong-co')->assertNotFound();
    $this->get('/dat-hang/khong-co')->assertNotFound();
    $this->actingAs(User::factory()->create())->get('/thanh-toan/khong-co')->assertNotFound();
});

it('requires login for the cart and checkout', function () {
    $this->get(route('cart'))->assertRedirect(route('login'));
    $this->get(route('checkout'))->assertRedirect(route('login'));
    $this->get(route('home'))->assertSee('data-cart-link')->assertDontSee('data-cart-user=');

    $user = User::factory()->create();
    $this->actingAs($user);
    $this->get(route('cart'))->assertOk()->assertSeeText('Giỏ hàng của bạn');
    $this->get(route('checkout'))->assertOk()->assertSeeText('Thông tin nhận món');
    $this->get(route('home'))->assertSee('data-cart-link')->assertSee('data-cart-user="'.$user->id.'"', false);
});

it('describes checkout as an information check until orders can be saved', function () {
    $this->actingAs(User::factory()->create());

    $this->get(route('checkout'))
        ->assertOk()
        ->assertSeeText('Kiểm tra thông tin')
        ->assertSeeText('Đơn hàng chưa được tạo hoặc gửi đi.')
        ->assertDontSee('Chuyển khoản sau khi xác nhận');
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
