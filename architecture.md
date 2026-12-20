# Kiến trúc & thiết kế — Phiêu Tattoo Artist

## Kiến trúc
Website giới thiệu dạng static trên cổng Preview 3000, bằng HTML semantic, CSS thuần và JavaScript tối thiểu. Không cần ứng dụng máy chủ, cơ sở dữ liệu, xác thực hay thanh toán. Logo, ảnh chân dung và ảnh tác phẩm do người dùng cung cấp lưu trong `assets/images/`; manifest khai báo route trang chủ.

## Design

- **Design Movement:** contemporary editorial — tạp chí nghệ thuật độc lập, tiết chế và giàu khoảng thở.
- **Core Principles:** tối giản nhưng không lạnh; chữ và tác phẩm là trọng tâm; bố cục lệch trục; trải nghiệm booking ấm áp, gần gũi.
- **Color Philosophy:** nền giấy ngà và mực đen làm nền, sắc cam lấy từ logo tạo dấu nhấn có chủ đích.
- **Layout Paradigm:** hero chia đôi giữa chữ và tác phẩm; phần tiếp theo chuyển nhịp bằng gallery nhiều tỷ lệ và khoảng trắng rộng.
- **Signature Elements:** logo Phiêu nguyên bản; dấu cộng cam; nhãn biên tập nhỏ, viền mảnh.
- **Interaction Philosophy:** điều hướng rõ ràng; nhấn mạnh đây là studio cá nhân, một booking mỗi khung giờ, chỉ nhận lịch hẹn. Form mở email soạn sẵn, không tự xác nhận booking.
- **Animation:** chuyển động tiết chế, hỗ trợ `prefers-reduced-motion`.
- **Typography System:** Be Vietnam Pro cho nội dung, nhãn và điều hướng để dấu tiếng Việt rõ; Noto Serif Display cho tiêu đề lớn, tạo tương phản tinh tế. Nguồn webfont: `https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Noto+Serif+Display:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&display=swap`.
- **Brand Essence:** studio xăm cá nhân, gần gũi, nghệ thuật và chỉn chu; mỗi tác phẩm giữ một câu chuyện riêng.
- **Brand Voice:** ngôi thứ nhất số ít, thân thiện và trực tiếp, tránh ngôn ngữ quá nghi thức. Ví dụ: “Kể mình nghe ý tưởng của bạn.” và “Mỗi nét mực, một câu chuyện.” Slogan: “art on the skin, story in the heart”.
- **Wordmark & Logo:** giữ nguyên logo Phiêu do chủ studio cung cấp.
- **Signature Brand Color:** cam nhận diện lấy từ logo.
