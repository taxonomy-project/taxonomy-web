# Bài học đã kiểm chứng

## Build từng workspace của Vercel

- **Dấu hiệu** Build biên dịch xong nhưng Next.js báo thiếu TypeScript, `@types/node` hoặc `vitest` (khi app có file `*.test.ts`) do Vercel cài dependency theo từng app mà không cài `devDependencies` ở root.
- **Cách tránh lặp lại** Khai báo TypeScript, các gói kiểu cần thiết và Node.js `24.x` ở cả hai app, đồng thời tách `tsconfig.build.json` (loại `src/**/*.test.ts(x)`) qua `typescript.tsconfigPath` trong `next.config.ts` để `next build` không quét file test Vitest trong khi `npm run typecheck` ở local vẫn kiểm tra đủ. Với thay đổi liên quan đến dependency hoặc build, kiểm tra từng app sau khi cài riêng workspace với `--include-workspace-root=false`. Xem [cấu hình Web](../apps/web/package.json), [tsconfig build Web](../apps/web/tsconfig.build.json), [cấu hình Admin](../apps/admin/package.json) và [PR #1](https://github.com/taxonomy-project/taxonomy-web/pull/1).

## Cài dependency khi Next.js đang chạy trên Windows

- **Dấu hiệu** `npm ci` báo `EPERM` khi xóa file native `lightningcss.win32-x64-msvc.node` đang được tiến trình dev sử dụng.
- **Cách tránh lặp lại** Dừng dev server của dự án trước khi chạy `npm ci` trong cùng thư mục. Khởi động lại sau khi cài thành công.

## Kiểm tra lưu trạng thái đơn

- **Dấu hiệu** Trạng thái mới đã chọn trên giao diện nhưng vẫn cần xác nhận thao tác lưu.
- **Cách kiểm tra** Đối chiếu mã đăng ký, kiểm tra nhãn Thử nghiệm, bấm Lưu và tải lại danh sách để xác nhận trạng thái đã lưu. Báo riêng những bước chưa chạy, chẳng hạn kiểm tra bằng tài khoản thiếu quyền. Xem [checklist Supabase](../docs/SUPABASE.md#kiểm-thử-thủ-công).

## Đối chiếu lượt mở với đơn nhiều biến thể

- **Dấu hiệu** Sản phẩm phụ của giỏ bỏ dở có thể mất tên khi bị xóa khỏi danh mục. Một tên rỗng từ SQL từng khiến Admin không đọc được toàn bộ báo cáo.
- **Cách kiểm tra** Giữ số liệu theo mã sản phẩm, dùng tên thay thế khi giá trị là null. Đối chiếu tập mã sản phẩm duy nhất với lượt mở khi thay đổi giỏ giữa các tab. Xem [ma trận kiểm thử](../docs/COMMERCE-QA.md).
