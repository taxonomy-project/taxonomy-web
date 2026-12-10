# Tiến độ

- Kho ban đầu chỉ có Git, nhánh main chưa có commit. Không tìm thấy SRS riêng, AGENTS.md, manifest, lockfile hoặc tệp môi trường.
- Dùng brief ngày 10/12/2026 làm nguồn yêu cầu. Đã kiểm tra Node 24.11.1 và npm 11.0.0. Supabase CLI chưa có.
- Chưa có dự án Supabase Cloud được phép sử dụng.

## Đã triển khai

- Một npm workspace với Web, Admin, Shared và một lockfile. Hai app có cấu hình Vercel và mẫu biến môi trường riêng.
- Web đọc sản phẩm đã công bố, nhận đăng ký theo phiên bản và số lượng. RPC lưu snapshot và xử lý gửi trùng. Admin dùng phiên Supabase SSR, phân quyền và giới hạn danh sách đăng ký theo scope.
- Ba migration SQL tạo catalog, RBAC, đăng ký, analytics và Storage. Có seed minh họa chạy thủ công và kiểu TypeScript viết theo migration.
- Analytics mặc định tắt. Shared định nghĩa tám chỉ số, hai công thức tỷ lệ và thời lượng, có công tắc PostHog tùy chọn.

## Kết quả cục bộ

- `npm ci` cài đặt từ lockfile. `npm audit` báo 0 lỗ hổng tại thời điểm kiểm tra.
- `npm run check` chạy Prettier, ESLint, TypeScript, 18 bài kiểm thử Vitest và hai production build mà không cần bí mật.
- `npm run dev` khởi động đồng thời Web ở 3000 và Admin ở 3001. Smoke test HTTP bằng Node xác nhận trang chủ và trang đăng nhập trả 200, Admin chuyển về login khi chưa có phiên, slug sai trả 404, danh mục hiển thị lỗi cấu hình và endpoint analytics tắt trả 204.
- Không có trình duyệt nhúng khả dụng trong phiên. Chưa xác minh dựng giao diện, Cloud SQL, Auth, RLS, Storage, PostHog, deployment hoặc luồng đăng ký đầu cuối. Xem checklist trong `docs/SUPABASE.md`.
