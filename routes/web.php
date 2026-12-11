<?php

use Illuminate\Support\Facades\Route;
use Illuminate\View\View;

Route::get('/', function (): View {
    return view('shop.home', ['products' => config('shop.products')]);
})->name('home');

Route::get('/thuc-don', function (): View {
    return view('shop.menu', ['products' => config('shop.products')]);
})->name('menu');

Route::get('/mon/{slug}', function (string $slug): View {
    $product = collect((array) config('shop.products'))->firstWhere('slug', $slug);

    abort_if($product === null, 404);

    return view('shop.product', ['product' => $product, 'products' => config('shop.products')]);
})->name('product.show');

Route::view('/gio-hang', 'shop.cart')->name('cart');
Route::view('/thanh-toan', 'shop.checkout')->name('checkout');
Route::view('/cau-chuyen', 'shop.story')->name('story');
Route::view('/cua-hang', 'shop.location')->name('location');
Route::view('/lien-he', 'shop.contact')->name('contact');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::view('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
