# Product

<!-- impeccable:product-schema 1 -->

## Platform

Web responsive; Laravel 13, Blade, Tailwind CSS 4, JavaScript thuần. Đây là giai đoạn frontend của Bếp Sớm. Backend nghiệp vụ đặt món sẽ được thực hiện sau.

## Users

Người muốn chọn bánh, món ăn sáng và cà phê bằng tiếng Việt; chọn nhận/giao món, chuẩn bị bữa ăn cho một buổi gặp gỡ hoặc gửi bánh kèm thiệp.

## Product Purpose

Giúp khách khám phá thực đơn và chuẩn bị thông tin đặt món trong một trải nghiệm nhất quán từ trang chủ đến trang đích. Mọi phản hồi phải đúng với việc dữ liệu đã thực sự được lưu hoặc gửi hay chưa.

## Capabilities and Constraints

- Trang chủ có năm khu chính: hero, ba cách đặt/nhận món, carousel danh mục, câu chuyện chia đôi và form bản tin tên/họ/email.
- Header có thông báo chuyển tay, mega menu có ảnh, tìm kiếm, tài khoản và giỏ. Menu nhỏ có khóa cuộn, bàn phím, Escape và quản lý focus.
- Thực đơn có tìm kiếm không dấu, lọc danh mục/giá, sắp xếp, phân trang và trạng thái không tìm thấy. Các danh mục có đường dẫn riêng.
- Chi tiết món có ảnh phóng gần, biến thể, số lượng, cách nhận và thông tin thành phần/dị ứng chưa được xác minh.
- Giỏ và checkout yêu cầu đăng nhập theo luồng sẵn có. Giỏ lưu theo tài khoản trong trình duyệt, có xử lý lỗi lưu trữ. Checkout kiểm tra thông tin, giữ giỏ; chưa tạo đơn, thu tiền, gửi email/SMS hoặc đặt lịch giao/nhận.
- Liên hệ, catering, bản tin và bánh kèm thiệp kiểm tra dữ liệu tại trình duyệt. Có lỗi từng trường, trạng thái xử lý và phản hồi “chưa gửi/lưu”; người dùng vẫn sửa tiếp được. Không gửi thông tin cá nhân đến máy chủ.
- Fortify và settings hiện có tiếp tục xử lý tài khoản thực trong database. Gửi email khôi phục phụ thuộc cấu hình mail; không giả định email đã tới người nhận.
- Chưa có dữ liệu lịch sử đơn, địa chỉ cửa hàng mở cửa, lịch nhận khả dụng hoặc tồn kho. Khu vực cửa hàng ghi rõ dự kiến, không có liên kết chỉ đường tới địa chỉ giả.
- Giá, món và thành phần trong config cần được xác minh trước khi vận hành. Giá trong localStorage không được dùng làm giá thanh toán tin cậy.

## Brand Commitments

Tên và logo Bếp Sớm được giữ nguyên. Nội dung tiếng Việt riêng; không dùng lịch sử, claim, ảnh, logo hoặc mã nguồn Magnolia Bakery. Ảnh hero, ba cách mua và quá trình làm bánh được tạo riêng bằng ImageGen; ảnh gian bếp không đại diện địa điểm thật. Bộ ảnh món kế thừa cần thay bằng ảnh sản phẩm đã xác minh khi vận hành.

## Visual System

Nền kem `#fffdf8`, xanh lá đậm `#123c30`, nền phụ `#f6f1e8`, đào `#eac7b7`, xanh nhạt `#dfe8d7`. Playfair Display cho tiêu đề và logo hiện có, Be Vietnam Pro cho nội dung. CTA khối rõ, viền trường nhập mảnh, ảnh món lớn, khoảng cách khu rộng, họa tiết chấm nhẹ ở bản tin. Mọi trang dùng chung header/footer, nút và màu focus. Trang tác vụ ưu tiên đọc và nhập liệu; trang chủ ưu tiên ảnh.

Hero desktop dành khoảng 44% cho chữ và hai CTA dọc, ảnh món làm trọng tâm phần còn lại. Mobile xếp chữ/CTA trước ảnh. Ba cách mua là ảnh lớn với CTA, không dùng sáu thẻ chữ. Danh mục cuộn ngang thủ công, có nút và bàn phím; không tự chạy. Câu chuyện có chữ trái, ảnh phải; mobile xếp theo thứ tự đọc. Motion chỉ ở entrance hero, mở menu và phản hồi thao tác; tôn trọng reduced motion.

## Backend Integration Points

Dữ liệu danh mục/món/giá/điểm nhận ở `config/shop.php`. Giỏ, tổng tiền dự kiến, kiểm tra checkout và form ở `resources/js/shop.js`, với ghi chú `Backend connection:`. Form dùng `data-preview-kind` để phân biệt newsletter/contact/catering/gift. Khi nối API: validate và authorize trên server, tính lại giá/phí/tồn kho/lịch trống, thêm lỗi mạng/thử lại, chỉ công bố thành công sau khi lưu/gửi thật. Chưa có endpoint nghiệp vụ được giả lập để báo thành công.

## Product Principles

- Món ăn dẫn dắt thị giác, CTA dẫn tới luồng rõ ràng.
- Cùng một hệ thống giao diện trên mọi trang đích.
- Có trạng thái trống, nhập lỗi, xử lý, disabled và phản hồi phù hợp.
- Dùng được trên desktop, tablet, mobile, bàn phím và chạm.
- Không giả mạo đơn hàng, thanh toán, email, địa điểm hoặc dữ liệu đã lưu.
