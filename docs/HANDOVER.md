# Bàn giao

1. **Kiểm kê.** Xác nhận người nhận có quyền quản trị đúng tổ chức GitHub, Supabase và Vercel. Nếu PostHog đã dùng, thêm người nhận vào tổ chức tương ứng. Kiểm tra lựa chọn miễn phí và giới hạn hiện hành với chủ dự án.
2. **Sao lưu.** Ghi lại phiên bản migration, cài đặt Auth, quyền dự án, danh sách bucket và số lượng đối tượng. Sao lưu schema và dữ liệu theo quyền đã duyệt, gồm dữ liệu Auth cần phục hồi. SQL dump có thể thiếu tệp Storage, thiết lập Auth và cấu hình bên ngoài. Xuất riêng object Storage, analytics cần bàn giao và cấu hình tích hợp. Mã hóa bản sao có PII, xác nhận thời hạn lưu và thử khôi phục ở dự án được phép.
3. **Chuyển quyền.** Chuyển hoặc xác nhận ownership của GitHub Organization và Supabase Organization. Khi có PostHog, chuyển quyền quản trị và kiểm tra project. Chuyển hai Vercel project hoặc nhập lại dưới tổ chức nhận, giữ cấu hình Git, tên miền và từng môi trường. Giữ deployment hiện hành đến khi xác minh deployment mới.
4. **Xác minh.** Người nhận kiểm tra quyền truy cập, hai bản build, schema, domain, đăng nhập Admin, scope, bucket và luồng thử. Kiểm tra dữ liệu khảo sát qua quyền đọc đã duyệt. Ghi lại người chịu trách nhiệm vận hành.
5. **Xoay và thu hồi.** Cấp secret mới qua kênh bí mật, cập nhật từng deployment, kiểm tra luồng lại, sau đó thu hồi khóa và quyền người bàn giao. Thu hồi quyền cá nhân, token Git hoặc deploy, và quyền của tài khoản quản trị tạm. Đối chiếu quyền khôi phục và cảnh báo hóa đơn sau khi kết thúc.

| Nơi sử dụng        | Biến và cấu hình cần bàn giao                                                        |
| ------------------ | ------------------------------------------------------------------------------------ |
| Web và Admin       | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `APP_DATA_SCOPE` |
| Web                | `SUPABASE_SECRET_KEY`, `ANALYTICS_ENABLED`                                           |
| Web khi có PostHog | `POSTHOG_ENABLED`, `POSTHOG_PROJECT_KEY`, `POSTHOG_HOST`                             |
| Vercel             | Root Directory từng app, Node 24, nhánh chính, domain, cấu hình Preview/Production   |
| Supabase           | Dự án Cloud, migration history, cấu hình đăng nhập, Auth roles và bucket             |

Giữ inventory giá trị thật trong kho bí mật của tổ chức. Trạng thái thử khôi phục cần được ghi lại khi thực hiện.
