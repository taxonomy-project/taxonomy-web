---
name: refresh-ui
description: >-
  Use this skill when the user asks to "refresh UI", "refresh-ui", sync Figma screens,
  or update `docs/figma/figma-pages.json` and `docs/figma/figma-variables.json` from Figma.
  Fetches all (or selected) Figma pages compactly via read-only `use_figma` calls, updates
  the local project cache, and prints a diff summary of screen/component/token changes.
---

# Refresh UI — Đồng bộ dữ liệu Figma về `docs/figma/figma-pages.json`

Skill này giúp cập nhật lại toàn bộ cấu trúc màn hình, component và design tokens từ file Figma về cache cục bộ trong dự án với số lượt gọi MCP tối thiểu (`1 + số page` lượt `use_figma`, mặc định **4 lượt** cho 3 pages).

## Dữ liệu đích trong dự án

- **Snapshot toàn bộ các page:** `docs/figma/figma-pages.json`
- **Danh sách page, variables & styles gốc:** `docs/figma/figma-variables.json`
- **Chi tiết component/template (tùy chọn cập nhật khi có đổi lớn):** `docs/figma/details/*.json`
- **Tài liệu Design System:** `docs/design.md`

## Quy trình thực hiện

### Bước 1: Nạp điều kiện bắt buộc & xác định `fileKey`
1. **Bắt buộc:** Đọc skill `figma-use` trước khi gọi `use_figma` (không gọi `use_figma` trực tiếp khi chưa đọc `figma-use`).
2. Đọc phần `_meta` của `docs/figma/figma-pages.json` để lấy `fileKey` mặc định (`bdIn9ex7J3xAdD9lQi9yzl`). Nếu người dùng đưa URL/fileKey Figma khác, ưu tiên dùng giá trị người dùng cung cấp.
3. Tạo session `use_figma` (nếu cần theo hướng dẫn của `figma-use`). **Mọi lệnh `use_figma` trong skill này chỉ đọc (read-only), tuyệt đối không sửa canvas Figma.**

### Bước 2: Lấy danh sách Pages, Variables & Styles (1 lượt `use_figma`)
1. Đọc script mẫu [references/extract-globals.js](./references/extract-globals.js).
2. Chạy script này qua `call_mcp_tool` (`ServerName: "figma_figma"`, `ToolName: "use_figma"`) với `fileKey` ở Bước 1.
3. Ghi lại danh sách `pages` (`[{ id, name }]`) và lưu kết quả JSON (hoặc đường dẫn file output nếu tool tự lưu ra disk).

### Bước 3: Fetch từng Page song song (N lượt `use_figma`)
1. Đọc script mẫu [references/extract-page.js](./references/extract-page.js).
   - Script tự động kiểm soát dung lượng **UTF-8 <= 52.000 bytes** để không vượt trần `64KB` của `use_figma` (nhất là với text tiếng Việt có dấu).
2. Xác định các page cần fetch:
   - **Mặc định (refresh toàn bộ):** Fetch tất cả `pages` trả về từ Bước 2.
   - **Refresh cục bộ:** Nếu người dùng chỉ định rõ 1 page (ví dụ *"refresh UI trang Sản phẩm"*), chỉ chạy `use_figma` cho page đó để tiết kiệm quota.
3. Thay thế placeholder `__PAGE_ID__` bằng `page.id` tương ứng và gọi song song `use_figma` cho các page cần cập nhật.

### Bước 4: Gộp dữ liệu, cập nhật cache & in báo cáo Diff
Chạy helper script [scripts/merge_figma_pages.py](./scripts/merge_figma_pages.py) để hợp nhất kết quả vào `docs/figma/figma-pages.json` và `docs/figma/figma-variables.json`, đồng thời so sánh thay đổi so với bản cache cũ:

```bash
python3 .agents/skills/refresh-ui/scripts/merge_figma_pages.py \
  --file-key bdIn9ex7J3xAdD9lQi9yzl \
  --file-name "ANIMATION WEBSITE" \
  --globals /path/to/globals.json \
  --page page1=/path/to/page1.json \
  --page page2=/path/to/page2.json \
  --page page3=/path/to/page3.json
```

- Khi **refresh cục bộ 1 page**, chỉ cần truyền `--page page2=/path/to/page2.json` (và bỏ qua `--globals` nếu không cần); script sẽ giữ nguyên các page khác từ `docs/figma/figma-pages.json` hiện có.
- Nếu cần lấy thêm `page4`, `page5`... cho page mới tạo trên Figma, truyền thêm `--page page4=/path/to/page4.json`.
- Nếu cần kiểm tra không ghi file, thêm cờ `--dry-run`.

### Bước 5: Xác minh & đề xuất bước tiếp theo
1. Kiểm tra JSON hợp lệ và định dạng sạch (`git diff --stat docs/figma/`).
2. Báo cáo ngắn gọn cho người dùng dựa trên output diff của `merge_figma_pages.py`:
   - Thời điểm sync mới (`_meta.syncedAt`) và số lượt gọi MCP đã dùng.
   - Các màn hình (top-level frame) **thêm mới / bị xóa / thay đổi kích thước**, số lượng component thay đổi và màu/font mới xuất hiện.
3. Chỉ khi người dùng yêu cầu hoặc phát hiện thay đổi lớn về token/component/màn hình mới, mới hỏi để đào sâu chi tiết node (`docs/figma/details/*.json`) và cập nhật `docs/design.md`.

## Lưu ý xử lý lỗi
- **Lỗi vượt 64KB (`Return value exceeds the 64000-byte limit`):** Giảm ngưỡng `MAX_BYTES` trong `extract-page.js` từ `52000` xuống `45000` và chạy lại cho page đó.
- **Lỗi quyền truy cập / hết quota Figma MCP:** Dừng lại, báo rõ lỗi từ Figma MCP cho người dùng (không gọi lặp vô hạn). Kiểm tra gói/quota bằng `whoami` nếu cần.
