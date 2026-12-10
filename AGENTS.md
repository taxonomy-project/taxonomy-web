# Taxonomy Web

Kho npm Workspaces cho hai ứng dụng Next.js App Router dùng chung cơ sở dữ liệu Supabase Cloud. Web phục vụ người xem sản phẩm và gửi đăng ký. Admin tiếp nhận và xử lý đăng ký bằng tài khoản đã được cấp quyền.

## Cấu trúc và quy ước

- `apps/web` và `apps/admin` chạy, build và triển khai độc lập. Không import qua lại giữa hai ứng dụng.
- Đặt route và layout tại `src/app`, phần giao diện dùng lại tại `src/components`, logic nghiệp vụ tại `src/features`, hạ tầng kỹ thuật tại `src/lib`.
- `packages/shared` giữ kiểu dữ liệu, schema Zod, quyền và hợp đồng analytics. Export chính dùng được trong trình duyệt.
- Next.js, React, TypeScript strict, Tailwind và Vitest là mặc định. Web dùng component Tailwind tự viết, Admin dùng shadcn/ui. Dùng Server Component mặc định.
- Dùng tên kỹ thuật tiếng Anh, SQL snake_case, UI và tài liệu tiếng Việt. Giữ mã đơn giản, hạn chế dependency.
- Kiểm tra dữ liệu ngoài ở biên máy chủ và tái sử dụng schema chung. Giữ nguyên thay đổi của người khác và giới hạn phạm vi sửa.
- Nếu có `.codegraph/`, tra cứu CodeGraph trước grep hoặc đọc mã. Nếu chưa có, không tự tạo index.

## Dữ liệu và bảo mật

- Dùng Supabase SSR với cookie theo request. Kiểm tra danh tính và quyền trên máy chủ cho thao tác Admin. RLS và SQL kiểm tra quyền độc lập với giao diện.
- Web dùng publishable key cho danh mục. Secret Web chỉ dùng trong module `server-only` để gọi RPC hẹp. Admin dùng client theo phiên.
- Bật RLS trên bảng API. Hạn chế grants, đặt `search_path` rõ cho SECURITY DEFINER, kiểm tra quyền gọi và dùng tên bảng có schema.
- Mọi thay đổi cơ sở dữ liệu đi qua migration versioned. Chỉ một người áp dụng trên Cloud mỗi lần, sau khi xác nhận đúng dự án và được phép.
- Máy chủ đặt `data_scope`. Máy cá nhân và Preview dùng `test`. Vercel Production chỉ dùng `live` khi cấu hình rõ và được duyệt.
- Giữ seed thủ công, giới hạn cleanup theo ID và scope, bảo vệ dữ liệu khảo sát. Không chạy reset hoặc tự áp dụng migration lúc build.
- Analytics dùng event và thuộc tính trong allowlist. Không ghi PII hoặc URL đầy đủ. Chỉ ghi success sau lưu đơn.
- Không commit secret, cookie, file môi trường thật, bản sao dữ liệu, tài liệu SRS mật hoặc nội dung khách hàng chưa duyệt.

## Kiểm tra và bàn giao

- `npm ci`, `npm run dev`, `npm run dev:web`, `npm run dev:admin`.
- `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test`.
- `npm run build:web`, `npm run build:admin`, `npm run check`.
- Trước PR về `main`, chạy các kiểm tra liên quan, review RLS và secret nếu có thay đổi, cập nhật tài liệu và báo cáo những gì đã xác minh.
- Dùng nhánh ngắn `feature/*` hoặc `fix/*`. Vercel Git Integration chịu trách nhiệm triển khai. Phép thử Cloud cần phê duyệt.
- Không thêm Docker, Supabase local, pnpm, Yarn, Turborepo, Nx, GitHub Actions, Playwright, Cypress, ORM, backend riêng hoặc hạ tầng trả phí.
