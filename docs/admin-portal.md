# Quản trị FUWA3E

[Thiết kế BACK-END](https://www.figma.com/design/q5ubDQgARsm5VvKvNzvoFq/BACK-END?node-id=1-2) có 18 frame trong trang Admin portal. [Danh mục frame](figma/admin-frames.json) ghi nhận ID và đường dẫn tương ứng qua giao diện Figma. Một số màn dùng chung đường dẫn và chuyển trạng thái tại chỗ.

## Triển khai

Chạy `npm run dev:admin` và mở [Admin](http://localhost:3001). Người phụ trách cơ sở dữ liệu cần xem xét quyền và áp dụng các migration còn thiếu theo thứ tự trên dự án thử nghiệm trước khi triển khai thật.

| Migration | Phạm vi                                                                     |
| --------- | --------------------------------------------------------------------------- |
| 400       | Danh mục dùng chung, thuộc tính sản phẩm, giá từng biến thể, RPC lưu và xóa |
| 500       | Báo cáo theo khoảng ngày Việt Nam và phạm vi dữ liệu                        |
| 600       | Bài viết, menu, trang, SEO, banner và ảnh riêng tư                          |
| 700       | Cấp vai trò theo email Supabase đã xác nhận, khóa truy cập Admin            |
| 800       | Lưu đơn COD nhiều biến thể, tính lại giá và ưu đãi, chống gửi trùng         |
| 900       | Báo cáo số đơn theo từng sản phẩm trong giỏ                                 |

Các quyền mới có hiệu lực cho vai trò admin sau migration. Kiểm tra trực tiếp cả đường dẫn và quyền ghi bằng tài khoản thử. Danh mục sản phẩm, quyền và tài khoản dùng chung giữa test và live trên cùng một dự án Supabase. Dùng dự án tách biệt để thử ghi. Đơn, CMS và báo cáo lọc theo phạm vi do máy chủ xác định.

## Kiểm tra phân quyền

- Chỉ Quản trị viên và Chăm sóc khách hàng được xem đơn, thông tin liên hệ và xuất bảng Excel XML. Biên tập viên vào thẳng Sản phẩm. Người phân tích chỉ xem số liệu tổng hợp. Kiểm tra cả liên kết trực tiếp đến danh sách, chi tiết và xuất đơn bằng hai vai trò này.
- Migration 700 sẽ dừng nếu đã có vai trò editor, analyst hoặc support. Kiểm tra các quyền và tài khoản đã gán trước khi giải quyết trùng tên, tránh vô tình cấp quyền đọc đơn cho người khác.
- Chăm sóc khách hàng được cập nhật trạng thái. Phân tích được xem báo cáo. Biên tập viên quản lý sản phẩm và CMS. Quản trị viên có toàn bộ quyền.
- Không thể tự khóa hoặc đổi vai trò của chính mình. Hồ sơ nhiều vai trò hoặc vai trò ngoài danh sách được giữ nguyên. Màn hình tạo tài khoản cấp quyền cho người đã có tài khoản, không tạo mật khẩu hoặc gửi thư mời.
- Kiểm tra khóa bằng một phiên khác. Khóa phải ngăn truy cập cả đơn, CMS, sản phẩm nháp và báo cáo. Không thu hồi quyền mua hàng.

## Kiểm tra đơn COD

Trong phạm vi test, thêm hai biến thể có giá từ /san-pham. Kiểm tra mã FUWA10 giảm 10% sau ưu đãi 15% cho ít nhất ba đơn vị thuộc nhóm ve-sinh-hang-ngay. Đối chiếu mã FW, từng dòng và tổng thu hộ trong /orders, đổi trạng thái rồi tải lại. Khi giá thay đổi trước khi gửi, đơn phải bị từ chối và giỏ hàng được giữ nguyên.

## Giới hạn tích hợp

Web đọc bài viết, trang, menu, banner và SEO đã xuất bản qua RPC published_content theo phạm vi máy chủ. Kho ảnh riêng được kiểm tra lại theo nội dung đã xuất bản trước khi tải. Khi có menu công khai, menu đó thay cho bộ mặc định tại vị trí tương ứng. Trang có sẵn của ứng dụng được ưu tiên hơn trang CMS trùng đường dẫn. Bài viết cũ vẫn được giữ làm nguồn dự phòng. Trang /san-pham đọc sản phẩm đã xuất bản từ Supabase. Chỉ biến thể còn bán và có giá lớn hơn 0 mới đặt được. Checkout yêu cầu đăng nhập. RPC checkout_cart chỉ nhận lệnh từ máy chủ và kiểm tra giá, ưu đãi trước khi ghi đơn. Admin hiển thị cả đơn COD và đăng ký cũ. Báo cáo tính mỗi sản phẩm một lần trong mỗi đơn, kể cả khi khách chọn nhiều biến thể. Một đơn có thể xuất hiện ở nhiều sản phẩm nhưng chỉ tính một lần trong tổng theo ngày. Chưa có sự kiện đo riêng lượt hiển thị banner nên không tính CTR. Ảnh tải lên tối đa 800 KB mỗi tệp. Tìm kiếm và xuất đơn đọc lần lượt từng lô 500 dòng trên máy chủ.
