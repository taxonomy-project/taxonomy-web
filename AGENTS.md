# Taxonomy Web

Kho npm Workspaces cho hai ứng dụng Next.js App Router dùng chung cơ sở dữ liệu Supabase Cloud. Web phục vụ người xem sản phẩm và gửi đăng ký. Admin tiếp nhận và xử lý đăng ký bằng tài khoản đã được cấp quyền.

## Cấu trúc và quy ước

- `apps/web` và `apps/admin` chạy, build và triển khai độc lập. Không import qua lại giữa hai ứng dụng.
- Đặt route và layout tại `src/app`, phần giao diện dùng lại tại `src/components`, logic nghiệp vụ tại `src/features`, hạ tầng kỹ thuật tại `src/lib`.
- `packages/shared` giữ kiểu dữ liệu, schema Zod, quyền và hợp đồng analytics. Export chính dùng được trong trình duyệt.
- `packages/ui` (`@taxonomy/ui`) giữ bộ Design Tokens (`@taxonomy/ui/tokens.css`) và 23 common components FUWA3E theo `docs/design.md`.
- Next.js, React, TypeScript strict, Tailwind và Vitest là mặc định. Web dùng component Tailwind từ `@taxonomy/ui` (và component đặc thù tự viết khi cần), Admin dùng shadcn/ui. Dùng Server Component mặc định.
- Dùng tên kỹ thuật tiếng Anh, SQL snake_case, UI và tài liệu tiếng Việt. Giữ mã đơn giản, hạn chế dependency.
- Kiểm tra dữ liệu ngoài ở biên máy chủ và tái sử dụng schema chung. Giữ nguyên thay đổi của người khác và giới hạn phạm vi sửa.
- Nếu có `.codegraph/`, tra cứu CodeGraph trước grep hoặc đọc mã. Nếu chưa có, không tự tạo index.

## Giao diện, Design Tokens và Blueprint

- **UI Blueprint (xem trước toàn bộ tokens & 23 components):** route ẩn `/dev/blueprint` trên `apps/admin` — mở cục bộ tại `http://localhost:3001/dev/blueprint` khi chạy `npm run dev` hoặc `npm run dev:admin`. Mã nguồn tại `apps/admin/src/app/dev/blueprint/page.tsx` và `apps/admin/src/features/blueprint/blueprint-showcase.tsx`; đặc tả chi tiết tại `docs/design.md`. Không gắn link `/dev/blueprint` vào menu chính Admin; trên production route này yêu cầu quyền `readOrders` và đặt `robots: noindex, nofollow`.
- **Quy tắc sử dụng Design Tokens:** `packages/ui/src/tokens.css` là nguồn chuẩn duy nhất (Single Source of Truth). Khi dựng UI FUWA3E, import `@taxonomy/ui/tokens.css` và thêm `@source '../../../../packages/ui/src';` trong `globals.css` của app, cấu hình `transpilePackages: ['@taxonomy/shared', '@taxonomy/ui']` trong `next.config.ts`, và bọc gốc giao diện bằng `.fuwa-scope`. Dùng CSS variables qua Tailwind arbitrary values (vd: `bg-[var(--color-brand-yellow)]`, `rounded-[var(--radius-pill)]`, `shadow-[var(--shadow-card)]`) thay vì hardcode mã hex, radius, shadow hay spacing tùy tiện. Không sao chép các mã màu lệch từ Figma (`#000000`, `#43733B`, `#502F30`, `#FFF9DB`, `#FFCF33`) — luôn theo chuẩn đã gộp ở `docs/design.md §2 & §6`.
- **Quy tắc sử dụng Component:**
  - `apps/web`: Ưu tiên tái sử dụng component từ `@taxonomy/ui` (`FuwaButton`, `FuwaCheckbox`, `SiteNavbar`, `ProductCard`, `ProductFilterOverlay`, ...); không tự viết lại component đã có trong gói dùng chung.
  - `apps/admin`: Các trang nghiệp vụ (`(dashboard)`, `login`) chỉ dùng `shadcn/ui` tại `apps/admin/src/components/ui` và token trung tính của Admin trong `apps/admin/src/app/globals.css`; không trộn component/token FUWA3E ngoài route `/dev/blueprint`.
  - Component thuộc Design System hoặc dùng lại nhiều màn hình đặt trong `packages/ui/src/components/{layout,controls,cards,widgets}`, giữ thuần trình bày (nhận dữ liệu qua props/callback, không gọi Supabase/API, không import từ `apps/*`), export qua `packages/ui/src/index.ts`, đồng bộ `docs/design.md` và bổ sung mẫu vào `/dev/blueprint`. Component đặc thù cho một route/nghiệp vụ đặt trong `src/features` hoặc `src/components` của app tương ứng.

## Dữ liệu và bảo mật

- Dùng Supabase SSR với cookie theo request. Kiểm tra danh tính và quyền trên máy chủ cho thao tác Admin. RLS và SQL kiểm tra quyền độc lập với giao diện.
- Web dùng publishable key cho danh mục. Secret Web chỉ dùng trong module `server-only` để gọi RPC hẹp. Admin dùng client theo phiên.
- Bật RLS trên bảng API. Hạn chế grants, đặt `search_path` rõ cho SECURITY DEFINER, kiểm tra quyền gọi và dùng tên bảng có schema.
- Mọi thay đổi cơ sở dữ liệu đi qua migration versioned. Chỉ một người áp dụng trên Cloud mỗi lần, sau khi xác nhận đúng dự án và được phép.
- Máy chủ đặt `data_scope`. Máy cá nhân và Preview dùng `test`. Vercel Production chỉ dùng `live` khi cấu hình rõ và được duyệt.
- Giữ seed thủ công, giới hạn cleanup theo ID và scope, bảo vệ dữ liệu khảo sát. Không chạy reset hoặc tự áp dụng migration lúc build.
- Analytics dùng event và thuộc tính trong allowlist. Không ghi PII hoặc URL đầy đủ. Chỉ ghi success sau lưu đơn.
- Không commit secret, cookie, file môi trường thật, bản sao dữ liệu, tài liệu SRS mật hoặc nội dung khách hàng chưa duyệt.

## Bộ nhớ dự án

- Khi bắt đầu nhiệm vụ, đọc [memory/README.md](memory/README.md) rồi mở các tệp memory liên quan. Với thay đổi kiến trúc, dữ liệu, thiết kế hoặc deploy, xem quyết định gần nhất về chủ đề đó.
- Đối chiếu nội dung memory với tài liệu dự án, mã nguồn hiện hành và bằng chứng đã kiểm chứng. Phạm vi, quyền truy cập và hành vi ứng dụng lấy từ yêu cầu đã duyệt và nguồn tương ứng trong repo.
- Trước khi kết thúc nhiệm vụ hoặc mở PR, rà soát thông tin cần giữ lại. Khi có thay đổi lâu dài, cập nhật đúng mục trong `memory/` cùng thay đổi hiện tại. Ghi quyết định đã chốt vào cuối `decisions.md` theo mẫu, bài học đã kiểm chứng vào `lessons.md`, quy ước lâu dài vào `preferences.md`, mục tiêu hoặc phân công đã xác nhận vào `user.md` hoặc `people.md`. Giữ lịch sử khi thay thế một quyết định.
- Viết ngắn, dùng tiếng Việt, dẫn nguồn. Chỉ lưu thông tin phù hợp với repo công khai. Không chép secret, dữ liệu khách hàng hoặc nhật ký tiến độ từng việc.

## Kiểm tra và bàn giao

- `npm ci`, `npm run dev`, `npm run dev:web`, `npm run dev:admin`.
- `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test`.
- `npm run build:web`, `npm run build:admin`, `npm run check`.
- Trước PR về `main`, chạy các kiểm tra liên quan, review RLS và secret nếu có thay đổi, cập nhật tài liệu và báo cáo những gì đã xác minh.
- Dùng nhánh ngắn `feature/*` hoặc `fix/*`. Vercel Git Integration chịu trách nhiệm triển khai. Phép thử Cloud cần phê duyệt.
- Không thêm Docker, Supabase local, pnpm, Yarn, Turborepo, Nx, GitHub Actions, Playwright, Cypress, ORM, backend riêng hoặc hạ tầng trả phí.
