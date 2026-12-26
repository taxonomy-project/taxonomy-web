# Đo lường khảo sát

Supabase là nguồn chính. Checkout ghi một lượt mở khi giỏ tải xong. Báo cáo theo sản phẩm tính một lượt cho từng sản phẩm khác nhau trong giỏ. Tổng ngày đếm một lượt cho cả biểu mẫu. Thay đổi số lượng, nhập voucher và render lại không tạo thêm lượt mở. Tải lại trang là lượt mở mới. Sự kiện bắt đầu nhập chỉ ghi nhận lần đầu nhập thông tin giao hàng có nội dung, không lưu giá trị trường.

Khi lưu đơn COD, máy chủ đối chiếu lượt mở với khách, phiên và tập sản phẩm trong cùng phạm vi. Nguồn chuyển đổi lấy từ sự kiện mở đã lưu. Đơn gắn với lượt mở qua `form_attempt_id`. Gửi lại cùng yêu cầu không tạo thêm sự kiện. Nếu lượt mở bị thiếu hoặc không khớp, đơn vẫn lưu nhưng không được gán nguồn. Không suy đoán nguồn cho đơn cũ.

Chỉ bật `ANALYTICS_ENABLED=true` sau khi duyệt thông báo quyền riêng tư, phạm vi thu thập và thời hạn lưu. Gắn điều kiện đồng ý của người tham gia trước khi render `PageTracking`, truyền cờ vào biểu mẫu và cho endpoint máy chủ chấp nhận sự kiện nếu quy trình yêu cầu xác nhận từng người. Bản hiện tại có công tắc theo môi trường.

| Event                  | Thời điểm                                                 | Thuộc tính bổ sung                       |
| ---------------------- | --------------------------------------------------------- | ---------------------------------------- |
| `page_viewed`          | Khi trang chủ, danh sách hoặc chi tiết được mở            | Mã trang cố định                         |
| `product_viewed`       | Khi mở trang chi tiết hợp lệ                              | UUID sản phẩm                            |
| `cta_clicked`          | Khi nhấn CTA đến danh mục trên trang chủ                  | `home-products`                          |
| `order_form_opened`    | Khi mở vùng liên hệ hoặc checkout có sản phẩm đã chọn     | UUID sản phẩm và lượt mở                 |
| `order_form_started`   | Khi nhập giá trị liên hệ hoặc ghi chú có nội dung lần đầu | UUID sản phẩm và lượt mở                 |
| `order_form_submitted` | Chỉ khi tạo đơn mới thành công                            | UUID sản phẩm và lượt mở nếu đã liên kết |

Sự kiện nhận UUID event, visitor, session và mã nguồn truy cập. Máy chủ đặt thời điểm và scope. Mỗi lần vào trang chi tiết hợp lệ được tính, gồm cả lượt quay lại. Rerender không tạo lượt mới. UUID trình duyệt lưu trong localStorage và sessionStorage theo tab. Thiết bị, tab hoặc lưu trữ bị xóa có thể ảnh hưởng phép đo. Không lưu định danh khách hàng, query thô, referrer thô hoặc dữ liệu form.

Mã `utm_campaign=survey` nhận diện link khảo sát với ưu tiên cao nhất. Tiếp theo là referrer thuộc mạng xã hội, giới thiệu từ host ngoài, truy cập trực tiếp và nguồn khác. Referrer nội bộ hoặc vắng referrer được xem là trực tiếp khi không có campaign khác. Lưu nguồn theo phiên, chỉ giữ mã phân loại.

| Chỉ số               | Cách tính trong scope và khoảng thời gian được chọn                              |
| -------------------- | -------------------------------------------------------------------------------- |
| Total Users          | Số visitor UUID khác nhau trong sự kiện hợp lệ                                   |
| Product Page Views   | Số `product_viewed` hợp lệ                                                       |
| CTA Clicks           | Số `cta_clicked` có mã banner nhận diện                                          |
| Form Starts          | Số lượt mở khác nhau, cách hiểu tạm cần xác nhận. Lần nhập đầu là tín hiệu riêng |
| Form Submissions     | Số đơn hợp lệ đã lưu. Bỏ lỗi và retry trùng                                      |
| Conversion Rate      | Form Submissions / Product Page Views × 100                                      |
| Form Completion Rate | Form Submissions / Form Starts × 100                                             |
| Traffic Sources      | Số session khác nhau theo nguồn phiên                                            |

Hai tỷ lệ dùng mẫu số bằng 0 trả `null`. Lượt mở và lượt gửi có thể rơi vào các kỳ khác nhau, nên tỷ lệ có thể vượt 100%. Lưu giờ UTC, dùng mốc `Asia/Ho_Chi_Minh` và khoảng nửa mở khi tổng hợp ngày khảo sát. Báo cáo khảo sát mặc định lọc `data_scope='live'`.

`opened_at → submitted_at` và `started_at → submitted_at` đo thời gian trôi qua. Bỏ lượt thiếu mốc hoặc có thứ tự bất hợp lệ. Mất kết nối analytics có thể khiến đơn vẫn được lưu mà thiếu đối chiếu lượt mở.

PostHog là tùy chọn phía server. Bật `POSTHOG_ENABLED=true` với project key và HTTPS ingestion host của khu vực được duyệt. Chỉ gửi ở Vercel Production scope `live` khi tracking chính bật. Chỉ chuyển sự kiện tùy chỉnh sau khi Supabase xác nhận và tắt person profile. Cấu hình này dùng Node SDK với danh sách thuộc tính cố định. Dashboard, truy vấn tổng hợp và kiểm tra độ đầy đủ của dữ liệu sẽ được xây trong giai đoạn tính năng.
