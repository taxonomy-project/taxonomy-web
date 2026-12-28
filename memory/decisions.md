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

## 2026-12-25 - Cổng quản trị FUWA3E

- **Quyết định** Dùng file BACK-END riêng cho Admin, giữ shadcn/ui và giới hạn màu thương hiệu trong `.portal`. Lưu liên kết frame độc lập với cache Figma của Web.
- **Lý do** File FRONT-END WEBSITE chỉ chứa các trang khách hàng. Thiết kế Admin có thanh điều hướng xanh và nền kem.
- **Hệ quả** Cần triển khai các migration 400 đến 700 theo thứ tự trước khi kiểm tra đầy đủ. Phân quyền dựa trên phiên Supabase. Khóa quản trị không khóa đăng nhập mua hàng. Nội dung CMS và danh mục trong cơ sở dữ liệu chưa thay thế dữ liệu tĩnh trên Web.
- **Nguồn** [Danh sách frame](../docs/figma/admin-frames.json), [Cổng quản trị](../docs/admin-portal.md), [Migration](../supabase/migrations).

## 2026-12-25 - Đồng bộ nội dung đã xuất bản từ Admin sang Web

- **Quyết định** Web đọc bài viết, trang, điều hướng, banner và SEO qua RPC published_content chỉ dành cho máy chủ. Các tệp CMS thuộc bucket riêng, được kiểm tra theo phạm vi và trạng thái xuất bản trước khi phục vụ.
- **Lý do** Cho phép xuất bản trực tiếp mà không đưa bản nháp hoặc khóa máy chủ vào trình duyệt.
- **Hệ quả** Thay thế giới hạn CMS đã nêu ở mục trước. Dữ liệu tĩnh vẫn là nguồn dự phòng. Bốn migration 400–700 đã được áp dụng qua SQL Editor, không tự ghi lịch sử CLI. Kiểm tra schema trước khi dùng CLI để tránh áp dụng lại.
- **Nguồn** [CMS trên Web](../apps/web/src/lib/cms.ts), [Migration 600](../supabase/migrations/20261210000600_admin_content.sql), [Admin](../docs/admin-portal.md).

## 2026-12-26 - Danh mục Supabase và đơn COD

- **Quyết định** Web dùng sản phẩm đã xuất bản từ Supabase. Máy chủ xác thực người mua, gọi checkout_cart để kiểm tra biến thể, giá và ưu đãi rồi lưu một đơn kèm tất cả dòng hàng.
- **Lý do** Admin cần xử lý đơn theo đúng giá khi đặt và giữ được các đăng ký trước đây.
- **Hệ quả** Migration 800 đã chạy qua SQL Editor, cần đối chiếu lịch sử CLI trước khi triển khai tiếp. Giá trống hoặc bằng 0 không thể đặt. Mã FUWA10 và ưu đãi nhóm hàng được tính trong ứng dụng và kiểm tra lại trong SQL.
- **Nguồn** [Checkout](../apps/web/src/features/checkout/place-order.ts), [Migration 800](../supabase/migrations/20261210000800_checkout.sql), [Admin](../docs/admin-portal.md).

## 2026-12-26 - Đếm đơn theo sản phẩm

- **Quyết định** Báo cáo mở rộng các dòng checkout và đếm mã đơn riêng biệt theo từng sản phẩm. Đơn cũ dùng product_id. Sản phẩm đã xóa dùng tên đã lưu trong đơn.
- **Lý do** Một giỏ có thể chứa nhiều sản phẩm và nhiều biến thể của cùng một sản phẩm.
- **Hệ quả** Tổng theo ngày vẫn đếm đơn một lần. Không cộng các hàng sản phẩm để suy ra số đơn. Migration 900 đã áp dụng qua SQL Editor, cần đối chiếu trước khi chạy CLI.
- **Nguồn** [Migration 900](../supabase/migrations/20261210000900_checkout_analytics.sql), [Báo cáo Admin](../apps/admin/src/features/dashboard/report-content.tsx).

## 2026-12-26 - Đo lượt mở checkout nhiều sản phẩm

- **Quyết định** Một lần hiển thị checkout có hàng tạo một lượt mở với danh sách UUID sản phẩm duy nhất. Báo cáo ngày đếm biểu mẫu, báo cáo theo sản phẩm đếm từng sản phẩm một lần.
- **Lý do** Tránh nhân số lượt mở khi giỏ có nhiều biến thể và giữ tương thích với biểu mẫu cũ.
- **Hệ quả** Migration 1000 áp dụng qua SQL Editor. Biến ANALYTICS_ENABLED của Web Production tách khỏi Preview. Đổi biến cần triển khai lại. Giữ nguyên phạm vi dữ liệu do máy chủ chọn.
- **Nguồn** [Đo lường](../docs/ANALYTICS.md), [Migration 1000](../supabase/migrations/20261210001000_checkout_opens.sql).

## 2026-12-26 - Liên kết đơn COD với nguồn truy cập

- **Quyết định** checkout_with_attempt chỉ liên kết đơn mới với lượt mở chưa dùng, cùng khách, phiên, phạm vi và tập sản phẩm. Nguồn lấy từ sự kiện mở đã lưu.
- **Lý do** Báo cáo nguồn cần liên kết đơn với lượt mở và sự kiện gửi, đồng thời tránh đếm trùng khi thử lại.
- **Hệ quả** Áp dụng migration 1100 trước Web. Giữ checkout_cart cho luồng tắt đo lường và phiên bản cũ. Đơn thiếu lượt mở vẫn được lưu.
- **Nguồn** [Migration 1100](../supabase/migrations/20261210001100_checkout_attribution.sql), [Đo lường](../docs/ANALYTICS.md).

## 2026-12-26 - Đo chuyển đổi theo phiên

- **Quyết định** Dùng chung phiên giữa các tab, hết hạn sau 30 phút không hoạt động. Giữ mã checkout khi sửa giỏ và tạo mã khác sau thành công.
- **Lý do** Nhiều lượt xem và đơn cùng phiên không làm tăng số phiên có đơn.
- **Hệ quả** Áp dụng migration 1200 trước khi phát hành. Dữ liệu gốc giữ nguyên. Chỉ tính tử số từ những phiên và lượt mở có liên kết phù hợp trong kỳ.
- **Nguồn** [Đo lường](../docs/ANALYTICS.md), [Ma trận SQL](../supabase/tests/commerce_matrix.sql).

## 2026-12-26 - Bảng màu và điều hướng FUWA3E

- **Quyết định** Web, admin và Blueprint dùng chín màu đã duyệt. Các vai trò giao diện kế thừa token gốc. Navbar mặc định theo FRONT-END WEBSITE với logo giữa và Special Offers đứng thứ hai.
- **Lý do** File Figma đã thay đổi so với bản lưu cũ. Khách hàng yêu cầu dùng chính xác bảng biến màu đã cung cấp.
- **Hệ quả** Kiểm thử palette, thứ tự menu và các màu viết trực tiếp khi chạy Vitest. Không dùng giá hoặc ưu đãi minh họa làm dữ liệu bán hàng.
- **Nguồn** [Thiết kế](../docs/design.md), [FRONT-END WEBSITE](https://www.figma.com/design/bdIn9ex7J3xAdD9lQi9yzl/FRONT-END-WEBSITE).
