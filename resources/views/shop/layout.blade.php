<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f8f1e7">
    <title>@yield('title', 'Bếp Sớm') · Bếp Sớm</title>
    <meta name="description" content="Bếp Sớm — bánh và bữa sáng cho những ngày muốn bắt đầu thật ngon.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600&family=Playfair+Display:wght@400;500;600&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="shop" @auth data-cart-user="{{ auth()->id() }}" @endauth>
    <a class="skip-link" href="#main">Bỏ qua điều hướng</a>
    <x-shop.header />
    <noscript><p class="shop-container form-availability">Cần bật JavaScript để dùng bộ lọc, giỏ hàng và kiểm tra thông tin trong các biểu mẫu. Các trang và chức năng đăng nhập vẫn có thể truy cập.</p></noscript>
    <main id="main">@yield('content')</main>
    <x-shop.footer />
    <div class="shop-toast" role="status" aria-live="polite" hidden></div>
</body>
</html>
