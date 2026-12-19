# Nhật ký quyết định

Thêm quyết định mới ở cuối tệp. Ghi ngày chốt, lý do và nguồn. Khi một quyết định được thay thế, duy trì liên kết tới mục mới.

## 2026-12-10 - Tách Web và Admin trong cùng npm workspace

- **Quyết định** Dùng hai app Next.js, triển khai thành hai project Vercel. Đặt hợp đồng, schema và kiểu dùng chung trong `packages/shared`.
- **Lý do và lựa chọn** Một kho mã với package dùng chung giúp đồng bộ hợp đồng. Hai app có quyền truy cập và lịch triển khai riêng. Cách gộp thành một app sẽ ghép các điểm triển khai công khai và quản trị.
- **Hệ quả** Thay đổi Shared cần kiểm tra cả hai app. Xem [kiến trúc](../docs/ARCHITECTURE.md) và [cấu hình workspace](../package.json).

## 2026-12-10 - Dùng chung Supabase Cloud và gán scope ở máy chủ

- **Quyết định** Dùng một dự án Supabase Cloud. Máy chủ gán `data_scope`, Web lưu đăng ký qua RPC hẹp và Admin đọc, sửa theo phiên cùng quyền SQL.
- **Lý do và lựa chọn** Một dự án giảm số môi trường phải quản lý. Scope do client gửi sẽ cho phép người gọi yêu cầu ghi nhầm phạm vi.
- **Hệ quả** Các scope nằm chung cơ sở dữ liệu. Việc áp dụng migration và cấp secret phải tuân theo quy trình dự án. Xem [hướng dẫn Supabase](../docs/SUPABASE.md), [quy tắc dữ liệu](../AGENTS.md#dữ-liệu-và-bảo-mật) và [migration đăng ký](../supabase/migrations/20261210000200_orders_and_analytics.sql).

## 2026-12-12 - Khai báo công cụ build tại từng app

- **Quyết định** Khai báo Node.js `24.x`, TypeScript và các gói kiểu cần thiết trong manifest của Web và Admin.
- **Lý do và lựa chọn** Khi Vercel cài riêng workspace, chỉ khai báo công cụ ở root đã khiến bước kiểm tra TypeScript thất bại.
- **Hệ quả** Hai app có đủ dependency để build riêng với lockfile chung. Xem [PR #1](https://github.com/taxonomy-project/taxonomy-web/pull/1) và [bài học build](lessons.md#build-từng-workspace-của-vercel).

## 2026-12-17 - Tập trung Design System FUWA3E tại packages/ui

- **Quyết định** Storefront dùng tokens và component FUWA3E từ `@taxonomy/ui`. Admin dùng shadcn/ui cho trang nghiệp vụ và có Blueprint tại `/dev/blueprint`.
- **Lý do và lựa chọn** Đặt tokens và component dùng chung trong một package giúp storefront và Blueprint cùng theo đặc tả. Sao chép component hoặc token sang từng app sẽ tạo nhiều nơi phải đồng bộ.
- **Hệ quả** Khi thay đổi component dùng chung, cập nhật cả đặc tả và Blueprint. Xem [PR #2](https://github.com/taxonomy-project/taxonomy-web/pull/2), [đặc tả thiết kế](../docs/design.md) và [quy tắc UI](../AGENTS.md#giao-diện-design-tokens-và-blueprint).

## 2026-12-19 - Auth khách hàng Storefront bằng Supabase SSR với cookie riêng

- **Quyết định** Dùng Supabase Auth SSR (`@supabase/ssr`) với cookie `taxonomy-web-session` (`httpOnly`, `SameSite=Lax`), `apps/web/src/proxy.ts` và Server Actions thay vì mock auth; giữ giỏ hàng bằng `localStorage` cho cả khách chưa đăng nhập.
- **Lý do và lựa chọn** Tránh phải viết lại hợp đồng Auth khi nối backend và tách biệt hoàn toàn cookie phiên của Web khỏi `taxonomy-admin-session` của Admin khi chạy song song.
- **Hệ quả** Các route cá nhân và request có cookie phiên Web trả `Cache-Control: private, no-store`; cần cấu hình bật đăng ký công khai trên Supabase Cloud ở giai đoạn nối DB.
- **Nguồn** [supabase-auth.ts](../apps/web/src/lib/supabase-auth.ts), [proxy.ts](../apps/web/src/proxy.ts), [actions.ts](../apps/web/src/features/auth/actions.ts).

## 2026-12-19 - Khóa shell, hợp đồng route và dữ liệu dùng chung trong PR Foundation

- **Quyết định** Chốt `routes.ts` (dùng một dynamic route `[slug]` kết hợp allowlist danh mục cho `/san-pham` và `/bai-viet`), `data/types.ts`, `CartContext`, helper ảnh placeholder SVG và nâng cấp `SiteNavbar`/`SiteFooter` trong `@taxonomy/ui` ngay tại PR Foundation trước khi tách hai luồng storefront.
- **Lý do và lựa chọn** Giữ URL ngắn đúng `docs/flow.md` mà không xung đột sibling dynamic routes của Next.js App Router, đồng thời hạn chế sửa file dùng chung khi hai nhánh feature triển khai song song.
- **Hệ quả** Luồng 1 và Luồng 2 dùng chung hợp đồng từ PR Foundation; việc tải và gắn ảnh Drive tách sang PR riêng sau giai đoạn UI.
- **Nguồn** [routes.ts](../apps/web/src/lib/routes.ts), [types.ts](../apps/web/src/data/types.ts), [TASK_SPLIT.md](../docs/TASK_SPLIT.md), [design.md](../docs/design.md).

## 2026-12-19 - Tách Content Repository cho 11 mẫu trang Luồng 2

- **Quyết định** Mọi trang Home, Về FUWA3E, Eco-Enzyme, Blog 32 bài, Liên hệ và 5 trang Chính sách đều đọc dữ liệu và validate form liên hệ qua tầng `apps/web/src/data/repositories/content.ts` thay vì import trực tiếp dữ liệu tĩnh trong JSX.
- **Lý do và lựa chọn** Giữ ranh giới sạch với Luồng 1 (tạm tách 3 SP bán chạy & 2 Combo Home tại `data/home.ts`) và cho phép Track 3 đổi adapter sang bảng Supabase (`articles`, `contact_messages`) mà không phải sửa lại UI.
- **Hệ quả** Khi Luồng 1 merge, chỉ cần nối import sản phẩm/combo Home sang `data/products.ts` và `data/promotions.ts`; khi Track 3 hoàn tất, thay implementation bên trong `content.ts`.
- **Nguồn** [content.ts](../apps/web/src/data/repositories/content.ts), [TASK_SPLIT.md](../docs/TASK_SPLIT.md).
