# Kế hoạch triển khai

1. Tạo npm Workspaces cho Web, Admin và thư viện chung. Tiêu chí là một lockfile và hai bản build độc lập.
2. Định nghĩa schema, RLS, dữ liệu mẫu, cấu hình môi trường và hợp đồng dùng chung. Tiêu chí là đường ghi có thẩm quyền và phạm vi do máy chủ đặt.
3. Nối danh mục, biểu mẫu, lưu giao dịch và xử lý đơn qua Admin. Tiêu chí là gửi lại cùng khóa chỉ tạo một đơn.
4. Đo hành trình bằng Supabase và tích hợp PostHog tùy chọn. Tiêu chí là hợp đồng giới hạn dữ liệu và kiểm thử công thức.
5. Chạy kiểm tra cục bộ, ghi kết quả, hướng dẫn Cloud, Vercel và bàn giao. Kiểm chứng Cloud cần dự án được phê duyệt.
