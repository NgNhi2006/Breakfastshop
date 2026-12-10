# Bếp Sớm

Bếp Sớm là website bán đồ ăn nhẹ và bữa sáng được xây dựng cho đồ án bằng Laravel Blade. Giao diện có trang chủ, thực đơn, trang chi tiết món, giỏ hàng và thanh toán demo. Nội dung, giá và hình ảnh món ăn hiện là dữ liệu mẫu.

Giỏ hàng được lưu tạm trong `localStorage` của trình duyệt. Bước thanh toán chỉ hiển thị xác nhận minh họa; ứng dụng không tạo đơn hàng hoặc thực hiện giao dịch thật.

## Công nghệ

- PHP 8.3 trở lên, Laravel 13, Blade
- Tailwind CSS 4, CSS và JavaScript
- Vite Plus để chạy và build tài nguyên frontend

## Yêu cầu cài đặt

Cần có PHP, Composer, Node.js và npm. Các lệnh dưới đây dùng PowerShell và chạy tại thư mục gốc của dự án.

## Cài đặt

```powershell
composer install
Copy-Item .env.example .env
php artisan key:generate
npm ci
```

Để chạy riêng phần cửa hàng mà không cần database, mở `.env` và đặt:

```dotenv
SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync
```

Không cần chạy migration cho các trang cửa hàng demo. Lệnh `composer run setup` của Laravel starter kit có bước migration, nên không dùng lệnh đó nếu chỉ muốn xem frontend.

## Chạy trong môi trường phát triển

Mở hai cửa sổ terminal tại thư mục dự án:

```powershell
# Terminal 1: Laravel
php artisan serve --host=127.0.0.1 --port=8000
```

```powershell
# Terminal 2: Vite
npm run dev
```

Sau đó mở `http://127.0.0.1:8000` trong trình duyệt. Nhấn **Ctrl+C** trong từng terminal để dừng.

Nếu chỉ muốn dùng tài nguyên đã build, chạy `npm run build` thay cho `npm run dev`. Nếu CSS hoặc JavaScript không tải sau khi tắt Vite, xóa tệp `public/hot` còn sót rồi tải lại trang.

## Các trang

| Đường dẫn | Nội dung |
| --- | --- |
| `/` | Trang chủ |
| `/thuc-don` | Thực đơn và bộ lọc món |
| `/mon/croissant-bo` | Ví dụ trang chi tiết món |
| `/gio-hang` | Giỏ hàng demo |
| `/thanh-toan` | Biểu mẫu thanh toán demo |

Dữ liệu món mẫu nằm trong `config/shop.php`. Giao diện Blade nằm trong `resources/views/shop`, các component dùng chung nằm trong `resources/views/components/shop`, còn tương tác giỏ hàng nằm trong `resources/js/shop.js`.

## Kiểm tra

```powershell
php artisan test --compact tests/Feature/ShopPagesTest.php
npm run build
```

Phần đăng nhập và dashboard có sẵn từ Laravel starter kit vẫn thuộc dự án, nhưng không nằm trong luồng cửa hàng demo. Nếu muốn dùng chúng, cần cấu hình database và migration riêng.
