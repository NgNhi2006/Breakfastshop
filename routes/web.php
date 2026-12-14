<?php

use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Route;
use Illuminate\View\View;

Route::get('/', function (): View {
    return view('shop.home', ['products' => config('shop.products')]);
})->name('home');

Route::get('/thuc-don', function (): View {
    return view('shop.menu', ['products' => config('shop.products'), 'categories' => config('shop.categories'), 'selectedCategory' => null]);
})->name('menu');

Route::get('/danh-muc/{slug}', function (string $slug): View {
    $category = collect(Config::array('shop.categories'))->firstWhere('slug', $slug);
    abort_if($category === null, 404);

    return view('shop.menu', ['products' => config('shop.products'), 'categories' => config('shop.categories'), 'selectedCategory' => $category]);
})->name('category.show');

Route::get('/mon/{slug}', function (string $slug): View {
    $product = collect((array) config('shop.products'))->firstWhere('slug', $slug);

    abort_if($product === null, 404);

    return view('shop.product', ['product' => $product, 'products' => config('shop.products')]);
})->name('product.show');

Route::view('/gio-hang', 'shop.cart')->middleware('auth')->name('cart');
Route::get('/thanh-toan/{method?}', function (?string $method = null): View {
    $method ??= 'delivery';
    abort_unless(in_array($method, ['delivery', 'pickup', 'preorder', 'nationwide'], true), 404);

    return view('shop.checkout-flow', ['method' => $method, 'stores' => config('shop.stores')]);
})->middleware('auth')->name('checkout');
Route::view('/cau-chuyen', 'shop.story')->name('story');
Route::get('/cua-hang', fn (): View => view('shop.location', ['stores' => config('shop.stores')]))->name('location');
Route::get('/cua-hang/{slug}', function (string $slug): View {
    $store = collect(Config::array('shop.stores'))->firstWhere('slug', $slug);
    abort_if($store === null, 404);

    return view('shop.store', ['store' => $store]);
})->name('store.show');
Route::view('/lien-he', 'shop.contact')->name('contact');
Route::get('/dat-hang/{method}', function (string $method): View {
    $fulfillmentMethod = collect(Config::array('shop.fulfillmentMethods'))->firstWhere('slug', $method);
    abort_if($fulfillmentMethod === null, 404);

    return view('shop.fulfillment', ['fulfillmentMethod' => $fulfillmentMethod, 'stores' => config('shop.stores')]);
})->name('fulfillment.show');
Route::view('/catering', 'shop.catering')->name('catering');
Route::view('/the-qua-tang', 'shop.gift-card')->name('gift-card');
Route::view('/ban-tin', 'shop.newsletter')->name('newsletter');
Route::get('/thong-tin/{slug}', function (string $slug): View {
    $page = collect(Config::array('shop.pages'))->firstWhere('slug', $slug);
    abort_if($page === null, 404);

    return view('shop.information', ['page' => $page]);
})->name('information.show');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::redirect('dashboard', '/tai-khoan')->name('dashboard');
});

require __DIR__.'/settings.php';

Route::view('/tai-khoan', 'shop.account')->middleware('auth')->name('account');
