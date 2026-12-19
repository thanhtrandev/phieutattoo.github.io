# Kiến trúc & thiết kế — Phiêu Tattoo Artist

## Kiến trúc
Website giới thiệu dạng static, phục vụ từ thư mục dự án trên cổng Preview 3000. HTML semantic, CSS thuần và JavaScript tối thiểu; không cần server ứng dụng, database, authentication hay build tool. Logo do chủ studio cung cấp và ảnh portfolio lưu cục bộ trong `assets/images/`; route manifest khai báo các trang hiện có. Tương thích điện thoại, tablet và desktop.

## Design

- **Design Movement:** Contemporary editorial — giao thoa giữa tạp chí nghệ thuật độc lập và sổ phác thảo tattoo.
- **Core Principles:** hình xăm là nhân vật chính; nhịp điệu phi đối xứng; thông tin có thứ bậc rõ ràng; đặt lịch nhẹ nhàng, không gây áp lực.
- **Color Philosophy:** nền giấy ngà tạo cảm giác thủ công; mực đen là màu nền tảng; sắc cam lấy cảm hứng trực tiếp từ logo Phiêu tạo điểm nhấn giàu năng lượng.
- **Layout Paradigm:** hero lệch trục với chữ cực lớn và ảnh dọc; các mục nội dung chuyển nhịp giữa dải chữ hẹp và gallery nhiều tỷ lệ; không dùng các card đồng đều kiểu dashboard.
- **Signature Elements:** logo chính thức Phiêu; dấu cộng màu cam; nhãn số thứ tự nhỏ như chú thích biên tập; khung ảnh có viền hairline.
- **Interaction Philosophy:** menu neo tới từng mục; CTA đặt lịch luôn dễ thấy; hover chỉ thêm nét nhấn chứ không che nội dung; biểu mẫu mở ứng dụng email với thông tin đã điền sẵn.
- **Animation:** xuất hiện nhẹ theo opacity/translate, chuyển trạng thái 180–240ms; hỗ trợ `prefers-reduced-motion`; tránh chuyển động trang trí liên tục.
- **Typography System:** serif tương phản cao cho tiêu đề nghệ thuật, sans gọn cho điều hướng và nội dung, mono cho số mục/nhãn nhỏ; phân cấp bằng kích thước và khoảng trắng.
- **Brand Essence:** tattoo studio Phiêu dành cho người xem tattoo như một hình thức tự biểu đạt; tự do, nghệ thuật, tận tâm.
- **Brand Voice:** ấm áp, trực diện, tôn trọng quyết định của khách. Ví dụ: “Một ý tưởng riêng. Một nét mực ở lại.” / “Kể tụi mình nghe điều bạn muốn mang theo.”
- **Wordmark & Logo:** sử dụng logo Phiêu Tattoo Artist do chủ studio cung cấp, giữ nguyên artwork gốc.
- **Signature Brand Color:** cam nhận diện lấy từ logo; dùng cho dấu nhấn, liên kết và khối CTA.
