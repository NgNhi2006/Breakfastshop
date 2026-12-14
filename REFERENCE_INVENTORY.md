# Đối chiếu Magnolia Bakery → Bếp Sớm

Khảo sát ngày 13/12/2026. Các đường dẫn và hành vi dưới đây được quan sát trên trang chủ, menu, footer hoặc trang đích. Những bước chưa thao tác được ghi **chưa kiểm chứng**. Bảng này là danh sách hoàn thành; hiện còn nhiều mục mở.

| Chức năng | URL tham chiếu | Hành vi và trạng thái quan sát được | Vị trí Bếp Sớm | Tình trạng |
| --- | --- | --- | --- | --- |
| Header và menu nhiều cấp | https://www.magnoliabakery.com/ | Menu mở các nhóm Menu, Catering, Franchise, Locations, Goldbelly; menu sản phẩm có các danh mục con. | Header: Thực đơn, Đặt hàng, Khám phá | Có điều hướng, chưa đủ toàn bộ nhóm tham chiếu |
| Tìm kiếm | https://www.magnoliabakery.com/ | Menu mở trường tìm kiếm; kết quả và trạng thái trống chưa kiểm chứng trực tiếp. | Tìm món trên header và thực đơn | Có tìm trong danh mục cấu hình |
| Trang chủ | https://www.magnoliabakery.com/ | Hero mùa vụ → ba lựa chọn đặt hàng → danh mục món → câu chuyện → bản tin → footer. CTA Order Now chuyển sang dịch vụ đặt hàng. | `/` | Có hero, nhóm món, sản phẩm, câu chuyện và quà; thứ tự đã ưu tiên món; chưa tái dựng đầy đủ nhịp nội dung |
| Danh mục và lọc/sắp xếp | https://www.magnoliabakery.com/collections | Trang danh mục; bộ lọc loại và cách giao, sắp xếp được thấy trên trang danh mục. Kết quả sau từng bộ lọc chưa kiểm chứng. | `/thuc-don`, `/danh-muc/{slug}` | Có lọc, sắp xếp, phân trang dữ liệu cục bộ |
| Chi tiết, biến thể, giỏ | https://www.magnoliabakery.com/collections/banana-pudding | Trang cảnh báo không thể trộn món giao toàn quốc với món giao địa phương; giới hạn đặt trước và tuỳ chọn món được thấy trong nội dung trang. Thêm/xóa/đổi số lượng chưa kiểm chứng trực tiếp. | `/mon/{slug}`, `/gio-hang` | Có biến thể, số lượng và giỏ trong trình duyệt; chưa có điều kiện giao hàng theo sản phẩm |
| Giao ngay/nhận tại quán | https://magnoliabakery.order.online/online-ordering/business-group/10014197 | CTA mở dịch vụ đặt hàng bên ngoài. Chọn cửa hàng, giờ và thanh toán chưa kiểm chứng. | `/dat-hang/delivery`, `/dat-hang/pickup`, `/thanh-toan/{method}` | Chỉ có giao diện nhập thông tin; chưa có dịch vụ xử lý đơn |
| Đặt trước | https://order.magnoliabakery.com/guest | CTA Advanced Pick Up mở dịch vụ ngoài. Luồng sau đó chưa kiểm chứng. | `/dat-hang/preorder`, `/thanh-toan/preorder` | Có trường ngày/giờ; chưa có khả năng xác nhận lịch thật |
| Giao xa | https://www.magnoliabakery.com/pages/pick-up-or-delivery | Trang giới thiệu giao toàn quốc và dẫn tới nhóm sản phẩm. Chi phí và checkout chưa kiểm chứng. | `/dat-hang/nationwide`, `/thanh-toan/nationwide` | Có trường địa chỉ; chưa có hãng vận chuyển/API và điều kiện sản phẩm |
| Catering và sự kiện | https://www.magnoliabakery.com/pages/gifting-events | Form có loại sự kiện, địa điểm, liên hệ, số khách, ngân sách và loại bánh. Catering Delivery dẫn tới ezCater. | `/catering`, `/thong-tin/su-kien` | Form chỉ xác nhận trên trình duyệt; chưa gửi yêu cầu |
| Thẻ quà tặng và quà doanh nghiệp | https://magnoliabakery.digitalgiftcardmanager.com/landingpage và https://www.magnoliabakery.com/pages/gifting-events | Thẻ quà tặng mở dịch vụ ngoài; quà doanh nghiệp có form. Giao dịch/phát hành thẻ chưa kiểm chứng. | `/the-qua-tang`, `/thong-tin/qua-tang-doanh-nghiep` | Xem trước thẻ, chưa phát hành hoặc thanh toán; quà doanh nghiệp chưa có form riêng |
| Cửa hàng | https://www.magnoliabakery.com/pages/store-location | Liệt kê theo vùng, link tới trang chi tiết từng cửa hàng. | `/cua-hang`, `/cua-hang/{slug}` | Dữ liệu địa điểm Bếp Sớm chưa xác minh hoạt động; không được dùng làm điểm nhận thật |
| Câu chuyện và thông tin | https://www.magnoliabakery.com/pages/our-story | CTA trang chủ mở câu chuyện; footer dẫn tới nghề nghiệp, báo chí, bán sỉ, đóng góp, chính sách, trợ năng. | `/cau-chuyen`, `/thong-tin/{slug}` | Có trang thông tin, nhiều trang chỉ là nội dung ngắn/chưa có chương trình thật |
| Liên hệ và bản tin | https://www.magnoliabakery.com/pages/contact-us và https://www.magnoliabakery.com/ | Liên hệ chọn chủ đề; bản tin có tên, họ, email và nút đăng ký. Kết quả gửi chưa kiểm chứng. | `/lien-he`, `/ban-tin` | Chỉ xác nhận trong trình duyệt, chưa gửi/lưu |
| Tài khoản và lịch sử đơn | https://www.magnoliabakery.com/ | Lối vào tài khoản và lịch sử đơn có qua nền tảng cửa hàng; luồng đăng nhập chưa kiểm chứng. | `/login`, `/register`, `/tai-khoan` | Fortify và settings có thật; chưa có lịch sử đơn vì backend chưa lưu đơn |

## Điều kiện còn thiếu để hoàn thành

- Xác minh sản phẩm, giá, cửa hàng, lịch và phí giao thực tế của Bếp Sớm.
- Backend lưu đơn, xử lý thanh toán và dịch vụ giao/nhận; chỉ sau đó mới được hiển thị xác nhận đặt hàng và lịch sử đơn.
- Kênh tiếp nhận có thật cho liên hệ, catering, quà doanh nghiệp và bản tin; dịch vụ phát hành thẻ quà tặng.
- Khảo sát tương tác desktop/mobile đầy đủ trên trang tham chiếu và kiểm tra trực tiếp mọi trạng thái sau khi các tích hợp trên sẵn sàng.
