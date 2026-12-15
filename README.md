# Taxonomy Web

Website giới thiệu sản phẩm và tiếp nhận đăng ký để đội ngũ xử lý thủ công. Cổng quản trị đăng nhập riêng và cập nhật trạng thái đăng ký. Cả hai dùng một dự án Supabase Cloud.

- `apps/web` — Next.js App Router, Tailwind CSS, React Hook Form, sử dụng Design System từ `@taxonomy/ui`.
- `apps/admin` — Next.js App Router, Tailwind CSS, shadcn/ui, Supabase SSR (kèm route ẩn `/dev/blueprint` để xem trước UI).
- `packages/shared` — TypeScript strict, Zod, kiểu dữ liệu SQL và chỉ số khảo sát.
- `packages/ui` — Design Tokens (`@taxonomy/ui/tokens.css`) và 23 common components FUWA3E theo `docs/design.md`.
- `supabase` — SQL migrations và dữ liệu mẫu chạy theo hướng dẫn.
- `docs` — kiến trúc, thiết lập Cloud, Design System, đo lường và bàn giao.

## Chạy cục bộ

Cài Node.js 24 LTS và npm 11. Chạy tại thư mục gốc bằng PowerShell.

```powershell
npm ci
Copy-Item apps/web/.env.example apps/web/.env.local
Copy-Item apps/admin/.env.example apps/admin/.env.local
npm run dev
```

Điền tệp `.env.local` bằng thông tin dự án được duyệt. Xem [thiết lập Supabase](docs/SUPABASE.md) để nạp schema, tạo tài khoản Admin và thử luồng. Giữ `APP_DATA_SCOPE=test` cho máy cá nhân và Preview. Tệp thực tế được Git bỏ qua. Với Bash, dùng `cp` thay cho `Copy-Item`.

| Ứng dụng           | Cổng / Đường dẫn                                                    | Chạy riêng          | Build riêng           |
| ------------------ | ------------------------------------------------------------------- | ------------------- | --------------------- |
| Web                | [localhost:3000](http://localhost:3000)                             | `npm run dev:web`   | `npm run build:web`   |
| Admin              | [localhost:3001](http://localhost:3001)                             | `npm run dev:admin` | `npm run build:admin` |
| UI Blueprint (dev) | [localhost:3001/dev/blueprint](http://localhost:3001/dev/blueprint) | `npm run dev:admin` | `npm run build:admin` |

## Design System & UI Blueprint

- **Xem trước trực quan (Blueprint):** chạy `npm run dev` hoặc `npm run dev:admin`, sau đó mở [localhost:3001/dev/blueprint](http://localhost:3001/dev/blueprint) (`apps/admin/src/app/dev/blueprint/page.tsx`). Đây là route ẩn (`noindex, nofollow`) trình diễn đầy đủ Design Tokens và 23 common components trong `packages/ui`; trên production route yêu cầu đăng nhập Admin có quyền `readOrders`.
- **Quy tắc dùng Token & Component:**
  - `packages/ui/src/tokens.css` (`@taxonomy/ui/tokens.css`) là nguồn chuẩn duy nhất cho màu sắc, typography, spacing, radius và shadow của giao diện FUWA3E; không hardcode mã hex/radius/shadow rời rạc trong component.
  - `apps/web` tái sử dụng component từ `@taxonomy/ui` (`FuwaButton`, `FuwaCheckbox`, `ProductCard`, ...) và bọc giao diện bằng `.fuwa-scope`; `apps/admin` tiếp tục dùng `shadcn/ui` (`apps/admin/src/components/ui`) cho các trang quản trị.
  - Xem đầy đủ đặc tả, cách nạp Tailwind v4 và quy tắc mở rộng tại [Design System & Quy tắc UI](docs/design.md).

```powershell
npm test
npm run lint
npm run typecheck
npm run format:check
npm run build
```

Dùng `npm run format` để định dạng và `npm run check` để chạy toàn bộ kiểm tra. Có thể build với tệp môi trường trống. Danh mục và đăng nhập cần kết nối Cloud khi chạy.

## Triển khai

Import cùng kho GitHub hai lần trên Vercel. Đặt Root Directory lần lượt là `apps/web` cho `taxonomy-web` và `apps/admin` cho `taxonomy-admin`. Chọn Next.js, Node.js 24 và nhánh Production `main`. Bật **Include source files outside of the Root Directory in the Build Step** để Vercel đọc workspace và lockfile gốc. Dùng cài đặt và build mặc định theo Next.js. Cấu hình biến môi trường riêng cho từng app và từng môi trường. Production yêu cầu chọn rõ `test` hoặc `live`. Chỉ bật `live` sau khi chủ dự án duyệt dữ liệu và các phép thử. Giới hạn quyền deploy Preview có secret hoặc bỏ secret khỏi Preview để tắt đường ghi Web. Xác minh cả hai deployment riêng sau khi thiết lập. Kiểm tra điều kiện gói Hobby và giới hạn miễn phí trước khi chọn gói. [Vercel Monorepos FAQ](https://vercel.com/docs/monorepos/monorepo-faq) · [Vercel Hobby](https://vercel.com/docs/plans/hobby)

Đã có danh mục, chi tiết sản phẩm, lưu đăng ký, phân quyền Admin, hệ Design Tokens + 23 common components (`@taxonomy/ui`) và hợp đồng đo lường. Công việc ưu tiên tiếp theo nằm trong [kiến trúc và backlog](docs/ARCHITECTURE.md). Xem thêm [Design System & Blueprint](docs/design.md), [đo lường](docs/ANALYTICS.md), [bàn giao](docs/HANDOVER.md) và [kết quả kiểm tra](PROGRESS.md).
