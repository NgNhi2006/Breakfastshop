# Bếp Sớm — frontend cửa hàng bánh và bữa sáng

Giao diện tiếng Việt bằng Laravel 13.46, Blade, Tailwind CSS 4 và JavaScript thuần. Giai đoạn này hoàn thiện frontend, responsive và tương tác trình duyệt. **Chưa triển khai backend nghiệp vụ đặt hàng.** Fortify và trang cài đặt tài khoản có sẵn được giữ lại.

## Chạy dự án

```powershell
composer install
Copy-Item .env.example .env
php artisan key:generate
npm ci
php artisan migrate
php artisan serve --host=127.0.0.1 --port=8080
npm run dev
```

Thiết lập database trong `.env` trước khi migrate. Có thể thay `npm run dev` bằng `npm run build`. Đăng nhập và cài đặt tài khoản cần database; email khôi phục mật khẩu cần cấu hình mail hoạt động.

## Các trang đã đồng bộ giao diện

- `/`: thông báo chuyển tay, mega menu có ảnh, hero, ba cách đặt món, carousel danh mục, câu chuyện và bản tin.
- `/thuc-don`, `/danh-muc/{slug}`, `/mon/{slug}`: tìm kiếm không dấu, lọc nhóm/giá, sắp xếp, phân trang, phóng ảnh, chọn biến thể và số lượng.
- `/dat-hang/{method}`, `/catering`, `/the-qua-tang`: cách nhận món, yêu cầu sự kiện và xem trước bánh kèm thiệp.
- `/gio-hang`, `/thanh-toan/{method?}`: giỏ trống/có món, sửa số lượng, xóa món, tổng tiền dự kiến, kiểm tra thông tin giao/nhận/đặt trước/giao xa. Yêu cầu đăng nhập theo luồng sẵn có.
- `/cua-hang`, `/cua-hang/{slug}`, `/cau-chuyen`, `/lien-he`, `/ban-tin`, `/thong-tin/{slug}`.
- `/login`, `/register`, `/forgot-password`, `/tai-khoan` và settings: dùng shell Bếp Sớm và xác thực hiện có.

## Tương tác đã hoạt động

Menu desktop dùng hover, click hoặc bàn phím. Menu nhỏ hỗ trợ chạm, khóa cuộn nền, Tab và Escape; Escape trả focus về nút mở. Tìm kiếm header có gợi ý. Carousel dùng nút, cuộn/chạm và phím trái/phải/Home/End, không tự chạy; nút đầu/cuối được vô hiệu hóa đúng trạng thái. Có focus ring và hỗ trợ reduced motion.

Giỏ lưu theo tài khoản trong `localStorage`, tối đa 20 mỗi dòng; có thông báo khi trình duyệt không cho lưu. Dữ liệu giỏ là dữ liệu phía khách, không phải nguồn giá đáng tin cậy cho backend.

Form bản tin gồm tên, họ và email. Bản tin, liên hệ, catering và thiệp kiểm tra dữ liệu, hiển thị lỗi từng trường, trạng thái đang kiểm tra và phản hồi rõ ràng; giữ nội dung để sửa tiếp. Không gửi request nghiệp vụ, không lưu thông tin cá nhân, không báo đã đăng ký/đã gửi. Checkout không tạo đơn, không thu tiền và không xóa giỏ sau khi kiểm tra.

## Các điểm chờ backend

- Thay danh mục, món, giá, biến thể, thành phần/dị ứng và khu vực dự kiến trong `config/shop.php` bằng dữ liệu được xác minh.
- Thay lưu giỏ trình duyệt bằng API giỏ theo tài khoản; backend tính lại giá, phí, tồn kho, khả năng giao/nhận và lịch trống.
- Nối checkout với API tạo đơn có validation/authorization; chỉ hiển thị mã đơn sau khi lưu thành công. Tích hợp thanh toán, email/SMS và lịch sử đơn ở giai đoạn sau.
- Nối các form qua endpoint riêng có kiểm tra server, CSRF, giới hạn tần suất và phản hồi lỗi mạng. Chỉ chuyển sang thông báo thành công sau khi dịch vụ thực sự nhận/lưu.
- Công bố cửa hàng, địa chỉ, giờ mở cửa và kênh liên hệ thực. Các khu vực hiện tại được ghi rõ là dự kiến; không có chỉ đường tới địa điểm chưa mở.

Các vị trí kết nối được ghi `Backend connection:` trong `resources/js/shop.js` và `config/shop.php`. Các form chưa nối dùng `data-preview-form`/`data-preview-kind`.

## Hình ảnh và hướng thiết kế

Bố cục tham khảo [Magnolia Bakery](https://www.magnoliabakery.com/); không sử dụng ảnh, logo, nội dung hay mã nguồn của họ. Không có năm ảnh đính kèm trong phiên làm việc này, nên việc đối chiếu dùng website đang hoạt động và mô tả năm khu của yêu cầu; chưa thể xác nhận khớp từng pixel với năm ảnh đó.

Ba ảnh mới được tạo bằng công cụ ImageGen tích hợp, giữ bản PNG gốc và dùng JPEG chất lượng 88 để tải nhanh hơn:

| Tệp trong `resources/images/shop` | Prompt tạo ảnh |
| --- | --- |
| `morning-hero.png` / `.jpg` | Ảnh đồ ăn biên tập riêng: croissant bơ lớn, bánh mì trứng và cà phê sữa đá trên nền đào; đồ ăn ở 60% bên phải, vùng trống bên trái cho chữ; ánh sáng buổi sáng, không chữ/logo/bao bì thương hiệu. |
| `purchase-options.png` / `.jpg` | Bộ ba ảnh trên nền kem: đĩa bánh mì trứng và croissant; khay bánh cho nhóm; hộp bánh mang đi; ba ô bằng nhau, ánh sáng studio, không chữ/logo. |
| `morning-baker.png` / `.jpg` | Ảnh dọc cận tay người làm bánh cuộn croissant trên bàn bột, tạp dề kem và tay áo xanh rêu, khay bánh cùng ánh sáng cửa sổ; không mặt, địa danh, biển hiệu, chữ hoặc logo. |

Ảnh gian bếp là hình sáng tạo, không phải cửa hàng thật. Bộ `products.webp` kế thừa từ dự án; cần thay bằng ảnh từng món đã xác minh trước khi vận hành thương mại. JPEG mới tổng khoảng 771 KB, thay vì khoảng 6,8 MB PNG gốc. Không thêm thư viện.

## Kiểm tra

```powershell
php artisan test --compact
node --check resources/js/shop.js
vendor/bin/pint --dirty --format agent
npm run build
```

Đã chạy 70 tests / 218 assertions đạt; sau các sửa cuối, 42 tests liên quan / 154 assertions cũng đạt. Lighthouse trang chủ: Accessibility, Best Practices, SEO và Agentic Browsing đều 100, 53 mục đạt / 0 lỗi. Đã kiểm tra render và thao tác bằng Chrome DevTools ở desktop 1440, 1024, tablet 768 và mobile 390, thêm rà tràn ngang ở 320. Kiểm tra liên kết trang chủ, menu, tìm kiếm, carousel, form, trạng thái trống và bộ lọc; đã sửa lỗi phân trang khi lọc danh mục. Các trang cần đăng nhập được kiểm tra qua feature tests trên database cô lập; không tạo tài khoản hoặc đơn hàng thật để kiểm tra.

Ảnh kiểm tra cuối: [desktop](storage/app/frontend-review/desktop.png), [tablet](storage/app/frontend-review/tablet.png), [mobile](storage/app/frontend-review/mobile.jpg). Các file này nằm trong storage, không được đưa ra public.

## Skill đã áp dụng

- Impeccable: context, phân cấp, nhịp bố cục, craft floor và rà thiết kế; theo bố cục được người dùng chỉ định, không tạo vòng duyệt mockup.
- taste-skill: hướng ảnh món ăn, mép nội dung, tỷ lệ hero, chữ và phản hồi hover; yêu cầu carousel/họa tiết của người dùng được ưu tiên so với mặc định của skill.
- Unslop: tiết chế màu, khoảng cách, nội dung riêng và trạng thái tương tác. Tham khảo phương pháp của [Damir Sokolovsky / @heydamir](https://x.com/heydamir), CC BY 4.0.
- Ponytail: tận dụng routes, Blade và xác thực hiện có; không thêm dependency hoặc backend nghiệp vụ.
- ImageGen: tạo ba bộ ảnh riêng nêu trên.
- Chrome DevTools và a11y-debugging: render, responsive, thao tác bàn phím, lỗi console và audit trợ năng.
- Laravel best practices, Tailwind CSS development và testing best practices: cấu trúc Blade, CSS hiện có, kiểm thử và formatter.
- Fortify development, Livewire development và Flux UI development: rà phần tài khoản/cài đặt đang có để giữ tương thích với phiên bản đã cài.

Hallmark không được dùng vì đây là thiết kế lại giao diện có sẵn và người dùng không gọi Hallmark riêng. Không dùng Sites vì yêu cầu giữ dự án Laravel Blade tại máy.
