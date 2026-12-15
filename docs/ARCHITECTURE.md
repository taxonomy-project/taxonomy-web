# Kiến trúc

| Phần     | Trách nhiệm                                                                                  |
| -------- | -------------------------------------------------------------------------------------------- |
| Web      | Đọc danh mục ẩn danh, chọn phiên bản và số lượng, xác thực rồi gửi đăng ký                   |
| Admin    | Xác minh phiên Supabase, kiểm tra quyền, đọc và cập nhật đăng ký theo phạm vi                |
| Shared   | Schema Zod, kiểu dữ liệu, trạng thái, quyền và hàm chỉ số thuần                              |
| UI       | Design Tokens (`@taxonomy/ui/tokens.css`) và 23 common components FUWA3E cho Web & Blueprint |
| Supabase | PostgreSQL, RLS, Auth, Storage và dữ liệu đo lường                                           |

Mỗi app có một App Router và layout riêng. `src/app` giữ routing, `src/features` giữ nghiệp vụ, `src/components` giữ UI dùng lại cục bộ của từng app và `src/lib` giữ cấu hình kỹ thuật. Các thành phần giao diện dùng chung theo Design System đặt tại `packages/ui` (`@taxonomy/ui`) và có thể xem trước tại route ẩn `/dev/blueprint` của `apps/admin` (`http://localhost:3001/dev/blueprint`); riêng các trang quản trị Admin vẫn dùng `shadcn/ui` độc lập. Đặt phần gọi SQL ở máy chủ. Chỉ đưa tương tác biểu mẫu và theo dõi đã duyệt xuống Client Component. Hai app triển khai độc lập và chia sẻ một lockfile.

```mermaid
flowchart LR
    A[Chi tiết sản phẩm] --> B[Biểu mẫu Web]
    B --> C[Server Action kiểm tra Zod và scope]
    C --> D[RPC lưu đơn và snapshot trong một giao dịch]
    D --> E[Đăng ký trong Supabase]
    F[Phiên Auth và quyền Admin] --> G[RLS đọc hoặc RPC cập nhật]
    G --> E
```

RPC khóa theo scope và khóa gửi để các yêu cầu đồng thời nhận cùng mã nếu dữ liệu trùng. Nếu nội dung khác, máy chủ báo xung đột. RPC lấy tên từ danh mục, kiểm tra trạng thái công bố và quan hệ phiên bản, lưu snapshot và hạn chế sửa đơn qua lớp quyền SQL. Mặc định tạm thời yêu cầu họ tên, điện thoại 10 số và địa chỉ. Email và ghi chú tùy chọn. Số lượng từ 1 đến 99. Đội nghiệp vụ xác nhận trước khảo sát.

## Backlog và phân công

| Độ ưu tiên | Chủ trì          | Việc tiếp theo                                                                                               |
| ---------- | ---------------- | ------------------------------------------------------------------------------------------------------------ |
| P0         | Web              | Chốt trường form, bản Canva, thông báo quyền riêng tư và cơ chế chống tự động gửi                            |
| P0         | Admin và dữ liệu | Chạy checklist Supabase, kiểm tra phân quyền, chuẩn bị backup và quy trình hỗ trợ khảo sát                   |
| P0         | Hai người        | Đối chiếu SRS riêng, duyệt tracking, mô phỏng quy trình khảo sát, kiểm tra hai deployment                    |
| P1         | Web              | Nội dung thương hiệu, blog công khai, SEO trang sản phẩm, các liên kết được duyệt                            |
| P1         | Admin và dữ liệu | CRUD sản phẩm, danh mục, bài viết, trang, menu, banner và media                                              |
| P1         | Admin và dữ liệu | Lọc đăng ký, xuất Excel, truy vấn tám chỉ số và dashboard khảo sát                                           |
| P2         | Hai người        | Preview và xuất bản nội dung, trình soạn thảo, SEO Admin, phân quyền tùy biến, audit nâng cao và hệ thiết kế |

Hai người duyệt thay đổi hợp đồng Shared và schema cùng nhau. Mở PR ngắn từ `feature/*` hoặc `fix/*`; người còn lại kiểm tra mã, lint, kiểu, test và build app liên quan. Review riêng grants, RLS, migration và secret khi có thay đổi. Chỉ người được chỉ định chạy migration, sau đó Vercel triển khai từ `main`.
