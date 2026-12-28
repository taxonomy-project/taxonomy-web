# Đối chiếu demo FUWA3E trước PR

Ngày 26/12/2026 · Nhánh fix/brand-figma-audit · Chưa đủ căn cứ xác nhận từng câu chữ.

## Nguồn và cách kiểm

- [FRONT-END WEBSITE](https://www.figma.com/design/bdIn9ex7J3xAdD9lQi9yzl/FRONT-END-WEBSITE) mở trực tiếp trên Chrome. Link ANIMATION-WEBSITE cũ chuyển đến cùng file. Canvas hiện hành được ưu tiên khi khác [bản điều hướng lưu trước đây](figma/details/navigation-and-interactions.json).
- [BACK-END](https://www.figma.com/design/q5ubDQgARsm5VvKvNzvoFq/BACK-END?node-id=1-2) đã kiểm tra canvas sidebar, danh sách frame và [18 màn hình đã lập danh mục](figma/admin-frames.json). Trang đăng nhập đã mở trên local. Các màn sau đăng nhập chưa kiểm tra bằng session quản trị trong lượt này.
- Bảng màu do khách hàng cung cấp được ưu tiên hơn các màu rời trên canvas, bao gồm icon đen và giá đỏ. Chín mã ở [design.md](design.md) và [tokens.css](../packages/ui/src/tokens.css). Gradient, độ trong suốt và bóng vẫn tạo màu trung gian. Ảnh, logo, nội dung CMS và màu của trình duyệt nằm ngoài phép quét mã nguồn.
- Đã quét chuỗi txt trong ba bản lưu chi tiết theo NFC và rút gọn khoảng trắng, so với mã web và UI. Đây là danh sách cần duyệt thủ công. Nội dung dựng lúc chạy, tên sản phẩm, ngày, giá, số lượng và chữ bị cắt trong file thiết kế có thể không có trong mã. Tìm thấy một chuỗi trong mã cũng chưa chứng minh nó hiển thị đúng chỗ.

## Đối chiếu theo khu vực

| Khu vực                    | Đã kiểm tra hoặc sửa                                                                                                                       | Phần còn mở                                                                                                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Thanh điều hướng           | Logo giữa, Special Offers thứ hai, thêm tìm sản phẩm, kiểm tra thứ tự 5 mục và 4 dropdown. Thanh thông báo 44 px, menu 88 px trên desktop. | Menu CMS có thể thay thế menu mặc định. Cần duyệt menu và ảnh của bản demo thực.                                                                                                    |
| Thông báo                  | Giữ cảnh báo thanh toán khi nhận hàng và ưu đãi đang được hệ thống hỗ trợ.                                                                 | Figma hiển thị miễn phí vận chuyển với đơn 1,500,000đ và voucher 5% đơn đầu. Chưa xác nhận logic tương ứng nên chưa quảng bá. Chữ trắng trên vàng theo Figma có độ tương phản thấp. |
| Thương hiệu                | Sửa thứ tự nhóm Chứng nhận & Giải thưởng và Sức mạnh của enzymes.                                                                          | Hai mục mới trỏ tới phần hiện có của trang tầm nhìn và khởi nguồn. Figma có hai frame riêng Trách nhiệm và Phân hủy. Cần đối chiếu đầy đủ nội dung, hình và thiết kế hai trang này. |
| Home, footer, liên hệ      | Sửa một số tiêu đề trang chủ và tên Chính sách mua hàng. Giữ URL cũ.                                                                       | Chưa xác nhận đủ từng đoạn văn, số liệu, cam kết, hình minh họa và footer.                                                                                                          |
| Danh mục, chi tiết, ưu đãi | Dùng dữ liệu danh mục, tìm kiếm bỏ dấu, lọc giá. Thẻ nước rửa chén cần đủ ba nhóm, ảnh và giá.                                             | Còn thiếu thẻ ảnh trong menu thương hiệu và bài viết. Thứ tự sản phẩm thực, các bộ lọc chức năng, banner và giá phải duyệt bằng dữ liệu QA phù hợp.                                 |
| Bài viết                   | Đưa Tất cả bài viết và Tin tức - Sự kiện vào cột đầu, thử các link bộ lọc.                                                                 | Các bản lưu có tiêu đề và nội dung bài bị cắt. Cần so CMS với frame đầy đủ.                                                                                                         |
| Tài khoản, giỏ, đặt hàng   | Đã thử chuyển trang khi chưa đăng nhập, giỏ trống, checkout yêu cầu đăng nhập. Đổi nhãn ghi chú và sử dụng mã giảm giá.                    | Form thực dùng email và link Supabase. Bản lưu có tên đăng nhập, ghi nhớ, quên mật khẩu và mã email. Không tự thay đổi cơ chế xác thực. Chưa đặt đơn mới.                           |
| Admin                      | 9 mục sidebar và Đăng xuất khớp thứ tự và chính tả canvas. Sửa tiêu đề Tổng quan website.                                                  | Cần kiểm tra bằng tài khoản QA đủ quyền, bao gồm trạng thái mở popup, báo cáo và phân quyền.                                                                                        |

## Kiểm tra trình duyệt

Chrome local, APP_DATA_SCOPE=test, ANALYTICS_ENABLED=false. Đã mở 40 URL lấy từ trang chủ và các menu ở 320 px. Kiểm tra phần main, lỗi trang, tràn chiều ngang và anchor. Đã sửa cảnh báo bị cắt ở 320 px. Đo lại trang chủ ở 320, 375, 390, 430, 768, 1024, 1120, 1135, 1200, 1366, 1440 và 1920 px. Kiểm tra tìm kiếm có kết quả, không có kết quả, xóa từ khóa, accordion và dialog. Các kiểm tra này không thay thế việc so từng pixel.

## Dữ liệu QA

Preview và local đã chặn scope live trong [resolveScope](../packages/shared/src/environment.ts). Web live lọc sản phẩm is_sample. Trình tạo sản phẩm admin khởi tạo is_sample=false. Khi dùng chung Supabase, sản phẩm được xuất bản có thể xuất hiện trên web thật nếu thiếu cờ này.

Khuyến nghị dùng một project Supabase riêng cho cả hai Preview, khóa và URL riêng, Auth và Storage riêng, migrations cùng phiên bản, chỉ seed dữ liệu giả. Tách đích analytics và email. Xác minh mã dự án trước khi seed, không cấp khóa Production cho Preview. Chỉ chạy kiểm tra đọc trên Production. Chưa tạo hạ tầng hoặc đổi cấu hình cloud trong đợt rà soát này.
