# Phân Công Công Việc — FUWA3E Storefront (Phạm Vi Thuần Figma)

- **Thành viên:** Khang & Arthur (2 người chạy song song)
- **Phạm vi tạm thời:** Dựng toàn bộ giao diện Web khách hàng (`taxonomy-web/apps/web`) **bám thuần theo 3 Page Figma hiện có** (90 màn hình ~1920px → 18 mẫu trang chuẩn) bằng 23 common components có sẵn trong `@taxonomy/ui` (`packages/ui/src/`).
- **Chưa phụ thuộc Drive / Copy ngoài:** Tạm dùng dữ liệu mẫu chuẩn hóa theo Figma và ảnh placeholder sạch (`next/image` hoặc helper ảnh có fallback), tách riêng trong `src/data/*.ts` để sau này nhận đủ ảnh Drive/copy thật chỉ việc thay data mà không sửa UI.
- **Responsive do team Dev tự đảm nhiệm 100%:** Figma chỉ có bản Desktop `1920px`; mọi màn hình trong cả 2 luồng bắt buộc tự responsive đầy đủ cho **Mobile (`375px+`) / Tablet (`768px+`) / Desktop (`1280px–1440px+`)** đúng theo chiến lược Mục 1.2 của `docs/design.md` (không khóa cứng `width: 1920px`, không `position: absolute` theo artboard).
- **Tài liệu tham chiếu duy nhất cần đọc:**
  - Luồng & route chuẩn: `docs/flow.md`
  - Design System & Audit Notes: `docs/design.md`
  - Cache Figma offline: `docs/figma/figma-pages.json`, `docs/figma/details/navigation-and-interactions.json`
  - UI Blueprint sẵn có: `packages/ui/src/index.ts` (xem trực quan tại `http://localhost:3001/dev/blueprint`)

---

## Tổng quan 3 giai đoạn

```
[PR #0: Foundation — gọn nhẹ, merge main trước]
        │
        ├──────────────────────────────┐
        ▼                              ▼
[Nhánh 1: feat/commerce-flow]   [Nhánh 2: feat/home-brand-blog]
  • Người phụ trách A             • Người phụ trách B
  • 7 mẫu màn hình Figma          • 11 mẫu màn hình Figma
  • (Page 2 + Checkout Page 1)    • (Page 1 Home/About/Support + Page 3)
        │                              │
        └──────────────┬───────────────┘
                       ▼
       [PR #3: Integration, QA & npm run check]
```

_(Khang và Arthur tự chọn nhận **Luồng 1** hoặc **Luồng 2** — khối lượng & độ phức tạp hai bên đã cân bằng ngang nhau.)_

---

## Giai đoạn 0 — Foundation PR (`feat/web-foundation`, làm trước & merge `main`)

> **Mục tiêu:** Chốt khung dùng chung trong `apps/web` để 2 người tách nhánh song song **không conflict file** (chưa cần tải ảnh Drive).

- [ ] **Design Tokens:** Cập nhật `apps/web/src/app/globals.css` import `@taxonomy/ui/tokens.css` + `@source '../../../../packages/ui/src'`.
- [ ] **Root Layout (`apps/web/src/app/layout.tsx`):**
  - Nạp font `Montserrat` (`--font-fuwa-sans`) và `Be Vietnam Pro` (`--font-fuwa-nav`).
  - Bọc `.fuwa-scope`, gắn `AppProviders` (`AuthProvider` + `CartProvider`), `AnnouncementBar` (3 thông điệp slider), `SiteNavbar` (đúng 4 Mega Menu từ `300:439` trên Desktop + **Mobile Drawer Menu** trên Mobile/Tablet + badge Giỏ hàng + icon Tài khoản) và `SiteFooter` (responsive 1→2→4 cột).
- [ ] **Hợp đồng dùng chung (Shared Contracts):**
  - `apps/web/src/lib/routes.ts`: Hằng số toàn bộ 18 đường dẫn chuẩn theo `docs/flow.md`.
  - `apps/web/src/data/types.ts`: Interface cho `Product`, `ProductVariant`, `ComboDeal`, `PromoBanner`, `Article`, `CartItem`, `OrderPayload`, `UserSession`.
  - `apps/web/src/features/cart/cart-context.tsx`: `addItem`, `updateQty`, `toggleSelect`, `removeItem`, `clearSelected` (lưu `localStorage`).
  - `apps/web/src/features/auth/auth-context.tsx`: `user`, `login`, `register`, `logout` + helper guard `?redirect=/dat-hang`.

---

## Luồng 1 — Commerce & Conversion (`feat/commerce-flow`)

> **Phạm vi Figma:** Toàn bộ **Page 2 (`Sản phẩm`)** + cụm **Special Offers / Giỏ hàng / Đặt hàng / Tài khoản** của **Page 1**.

### File ownership (chỉ tạo/sửa trong phạm vi này)

- `apps/web/src/data/products.ts`, `apps/web/src/data/promotions.ts`, `apps/web/src/data/repositories/commerce.ts`
- `apps/web/src/features/{catalog,checkout,account}/**`
- `apps/web/src/app/san-pham/**`
- `apps/web/src/app/special-offers/**`
- `apps/web/src/app/gio-hang/**`
- `apps/web/src/app/dat-hang/**`
- `apps/web/src/app/tai-khoan/**`

### Danh sách màn hình Figma phụ trách (7 mẫu màn hình / 35 frames)

|  #  | Route                                       | Frame Figma tham chiếu (Node ID)                                                                                                                       | Components `@taxonomy/ui`                                                                                                        | Yêu cầu chính (DoD)                                                                                                                                                                             |
| :-: | :------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  1  | `/san-pham`                                 | `SẢN PHẨM` (`103:1772`)                                                                                                                                | `SectionHeading`, `NeedPosterCard`, `ProductCard`, `FuwaButton`                                                                  | Banner, Deal Hot (scroll anchor), 3 poster nhu cầu hover, SP bán chạy, Eco-enzymes                                                                                                              |
|  2  | `/san-pham/tat-ca` & `/san-pham/[category]` | `TẤT CẢ SẢN PHẨM` (`112:1851`), 3 danh mục (`112:2051`, `611:2220`, `1046:2953`), 11 màn hình `Kết quả · ...` (`983:*`), `Bộ lọc Overlay` (`983:1299`) | `SubNavBar`, `ProductFilterOverlay`, `ProductCard` (horizontal)                                                                  | 4 tab danh mục, mở Overlay lọc 7 công dụng (`FNC-01..07`) × 4 khoảng giá (`PRC-01..04`), sync URL query, chip `×` reset, trạng thái 0 kết quả                                                   |
|  3  | `/san-pham/[slug]`                          | 14 frames chi tiết SP trên Page 2 (`121:2314`, `769:*`, `584:1053`, `611:*`, `656:1788`, `674:*`, `814:3082`)                                          | `SubNavBar`, `VariantChip`, `QuantityStepper`, `PriceDisplay`, `RatingStars`, `UspBadgeCard`, `ProductInfoTabBar`, `ProductCard` | Đủ data 14 SP; chọn Dung tích/Mùi hương cập nhật giá động; `Thêm vào giỏ` cập nhật badge Header; `Mua ngay` check auth; 5 tab thông tin                                                         |
|  4  | `/special-offers`                           | `SPECIAL OFFERS` (`1319:7856`) _(bỏ qua frame nhầm `557:1123`)_                                                                                        | `CountdownTimer`, `ComboDealCard`, `PromoCouponBanner`, `FuwaButton`                                                             | Banner slider, đồng hồ đếm ngược, 2 combo chọn lựa chọn & mua ngay, 3 banner khuyến mãi                                                                                                         |
|  5  | `/gio-hang`                                 | `GIỎ HÀNG` (`807:1663`)                                                                                                                                | `SectionHeading`, `CartItemRow`, `QuantityStepper`, `FuwaCheckbox`, `FuwaButton`                                                 | Checkbox chọn tất cả/từng SP, đổi SL, xóa, thanh tổng tiền sticky bottom, giỏ trống, bấm `MUA HÀNG` check auth                                                                                  |
|  6  | `/tai-khoan`                                | `TÀI KHOẢN` (`807:1045`)                                                                                                                               | `SectionHeading`, `PillInput`, `FuwaCheckbox`, `FuwaButton`                                                                      | 2 cột `ĐĂNG NHẬP` & `ĐĂNG KÝ` _(sửa nút submit thành `ĐĂNG KÝ`, không để `LIÊN HỆ`)_, redirect `?redirect=/dat-hang` sau khi đăng nhập, có view cơ bản khi đã đăng nhập (thông tin + Đăng xuất) |
|  7  | `/dat-hang`                                 | `ĐẶT HÀNG` (`807:1236`) & `ĐẶT HÀNG THÀNH CÔNG` (`807:1469`)                                                                                           | `SectionHeading`, `PillInput`, `PillTextarea`, `CartItemRow`, `OrderSuccessModal`, `FuwaButton`                                  | **AuthGuard bắt buộc đăng nhập**, form nhận hàng + mã giảm giá, tóm tắt đơn, submit xóa item đã mua & mở `OrderSuccessModal`                                                                    |

---

## Luồng 2 — Home, Brand Story, Blog & Support (`feat/home-brand-blog`)

> **Phạm vi Figma:** **Home + 7 trang Về FUWA3E + 5 trang Liên hệ/Chính sách** trên **Page 1** + toàn bộ **Page 3 (`Bài viết`)**.

### File ownership (chỉ tạo/sửa trong phạm vi này)

- `apps/web/src/data/home.ts`, `apps/web/src/data/about.ts`, `apps/web/src/data/articles.ts`, `apps/web/src/data/support.ts`, `apps/web/src/data/repositories/content.ts`
- `apps/web/src/features/{home,about,blog,support}/**`
- `apps/web/src/app/page.tsx`
- `apps/web/src/app/ve-fuwa3e/**`
- `apps/web/src/app/eco-enzyme/**`
- `apps/web/src/app/bai-viet/**`
- `apps/web/src/app/lien-he/**`
- `apps/web/src/app/chinh-sach/**`

### Danh sách màn hình Figma phụ trách (11 mẫu màn hình / 54 frames)

|  #  | Route                                | Frame Figma tham chiếu (Node ID)                                                                                                                                                          | Components `@taxonomy/ui`                                                                                                             | Yêu cầu chính (DoD)                                                                                                                        |
| :-: | :----------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------- |
|  1  | `/`                                  | `Home` (`252:260`)                                                                                                                                                                        | `FuwaButton`, `SectionHeading`, `ProductCard`, `ReviewCarousel`, `CountdownTimer`, `ComboDealCard`, `ArticleCard`, `PressQuoteSlider` | Đủ 13 section theo `docs/design.md`; hover Danh mục 3 hàng; sửa giá Review Card #1 thành `98.000đ` (sale đỏ) / `118.000đ` (gốc gạch ngang) |
|  2  | `/ve-fuwa3e/cau-chuyen`              | `Về FUWA3E - Story` (`76:897`)                                                                                                                                                            | `SubNavBar`, `SectionHeading`                                                                                                         | `SubNavBar` 3 tab Thương hiệu, Hero + thông điệp GĐ + hành trình vỏ dứa                                                                    |
|  3  | `/ve-fuwa3e/tam-nhin`                | `Về FUWA3E - Mission` (`76:1010`)                                                                                                                                                         | `SubNavBar`, `SectionHeading`                                                                                                         | Hero `FRUIT WARRIOR` + 3 khối Tầm nhìn / Sứ mệnh / Giá trị cốt lõi                                                                         |
|  4  | `/ve-fuwa3e/lich-su`                 | `Về FUWA3E - History` (`76:1036`)                                                                                                                                                         | `SubNavBar`, `SectionHeading`                                                                                                         | Timeline lịch sử phát triển theo mốc năm `2019 → 2026`                                                                                     |
|  5  | `/ve-fuwa3e/chung-nhan`              | `Về FUWA3E - Chứng nhận` (`421:73743`)                                                                                                                                                    | `SubNavBar`, `SectionHeading`, `FuwaButton`                                                                                           | Anchor `SubNavBar` vàng nhạt cuộn mượt tới 5 chứng nhận (HVNCLC, Vegan, OCOP, HACCP, ISO 9001)                                             |
|  6  | `/ve-fuwa3e/giai-thuong`             | `Về FUWA3E - Giải thưởng` (`421:87170`)                                                                                                                                                   | `SubNavBar`, `SectionHeading`                                                                                                         | Anchor bar + 9 section giải thưởng (`2020 → 2024`)                                                                                         |
|  7  | `/eco-enzyme/khoi-nguon`             | `Về FUWA3E_Enzyme_Khởi nguồn` (`421:120798`)                                                                                                                                              | `SubNavBar`, `SectionHeading`, `ProductCard`                                                                                          | Cơ chế Eco-enzyme + phân loại enzyme + SP bán chạy                                                                                         |
|  8  | `/eco-enzyme/quy-trinh`              | `Về FUWA3E_Enzyme_Quy trình` (`421:107612`)                                                                                                                                               | `SubNavBar`, `FermentationTimeline`, `ProductCard`                                                                                    | Widget `FermentationTimeline` bấm chuyển 4 mốc `01/30/60/90 Ngày`                                                                          |
|  9  | `/bai-viet` & `/bai-viet/[category]` | `BÀI VIẾT` (`421:135992`), `TẤT CẢ BÀI VIẾT_01..04` (`421:136456`, `1110:1157`, `1110:1326`, `1208:2432`), `CẨM NANG` (`477:2415`), `MẸO VẶT` (`748:368`), `TIN TỨC SỰ KIỆN` (`826:1579`) | `BlogCategoryCard`, `SubNavBar`, `SearchInput`, `ArticleCard`, `Pagination`                                                           | Hub (bài nổi bật + 4 danh mục) & Listing (4 tab `SubNavBar`, tìm kiếm live, phân trang 4 trang `?page=1..4` cho 32 bài)                    |
| 10  | `/bai-viet/[slug]`                   | `BÀI VIẾT CHI TIẾT` (`421:136595`) + 32 bài chi tiết trên Page 3                                                                                                                          | `Breadcrumb`, `ArticleTableOfContents`, `ArticleCard`                                                                                 | Breadcrumb về chuyên mục, Mục lục sticky cuộn mượt tới từng heading, bài liên quan                                                         |
| 11  | `/lien-he` & `/chinh-sach/[slug]`    | `LIÊN HỆ` (`366:839`), `Hỏi đáp` (`366:953`), `Hướng dẫn mua hàng` (`366:1068`), `Chính sách bán hàng` (`367:1176`), `Giải quyết khiếu nại` (`371:1284`)                                  | `SubNavBar`, `SectionHeading`, `PillInput`, `PillTextarea`, `FuwaButton`                                                              | Form liên hệ có validate & phản hồi gửi thành công; 4 trang chính sách/hướng dẫn đúng `SubNavBar` 5 tab                                    |

---

## Quy tắc phối hợp để merge không conflict

1. **Khóa phạm vi `packages/ui`:** Không sửa `packages/ui/` trực tiếp trên nhánh feature. Nếu cần thêm prop cho component chung, mở 1 PR nhỏ riêng (`fix/ui-...`), merge vào `main` ngay để người kia pull về.
2. **Tách dữ liệu chéo:** Trang Home (`/`) ở Luồng 2 tạm đọc 3 SP bán chạy + 2 Combo từ `src/data/home.ts` (đúng interface `Product` / `ComboDeal` ở PR #0). Khi Luồng 1 merge xong thì nối sang `src/data/products.ts` & `promotions.ts` trong 1 dòng import.
3. **Kiểm tra trước khi mở PR:** Chạy xanh toàn bộ workspace tại `taxonomy-web/`:
   ```bash
   npm run check
   ```

---

## Prompt mẫu copy-paste cho AI (thuần Figma)

### Prompt cho Luồng 1 (Commerce & Conversion)

> Đọc kỹ `docs/flow.md`, `docs/design.md`, `docs/TASK_SPLIT.md` (mục Luồng 1), `docs/figma/figma-pages.json` và `packages/ui/src/index.ts`.
> Tạo nhánh `feat/commerce-flow` từ `main` (sau khi PR #0 đã merge).
> Triển khai toàn bộ **Luồng 1 (Commerce & Conversion)** bám thuần theo Figma: `src/data/{products,promotions}.ts` và các routes `/san-pham`, `/san-pham/tat-ca`, `/san-pham/[category]`, `/san-pham/[slug]`, `/special-offers`, `/gio-hang`, `/tai-khoan`, `/dat-hang`.
> Quy tắc bắt buộc:
>
> - Chỉ tạo/sửa file trong phạm vi File Ownership của Luồng 1, không đụng `packages/ui` và không đụng file của Luồng 2.
> - Tái sử dụng 100% component từ `@taxonomy/ui` và token từ `tokens.css` (không hardcode màu lệch); dùng ảnh placeholder sạch trong `data/*.ts` để dễ thay ảnh Drive sau.
> - Responsive đầy đủ Mobile (375px+) / Tablet (768px+) / Desktop (1280px+) theo Mục 1.2 của `docs/design.md` (`SubNavBar` cuộn ngang trên mobile, `ProductFilterOverlay` thành bottom sheet trên mobile, grid sản phẩm & form checkout co giãn sạch).
> - Áp dụng AuthGuard bắt buộc đăng nhập trước khi vào `/dat-hang` (chuyển sang `/tai-khoan?redirect=/dat-hang`).
> - Sửa lỗi Figma: bỏ qua frame nhầm `557:1123` (dùng `1319:7856`), nút submit form Đăng ký ghi `ĐĂNG KÝ` (không ghi `LIÊN HỆ`), thống nhất tên `Vệ sinh hàng ngày`.
> - Chạy `npm run check` xanh hoàn toàn trước khi báo xong.

### Prompt cho Luồng 2 (Home, Brand Story, Blog & Support)

> Đọc kỹ `docs/flow.md`, `docs/design.md`, `docs/TASK_SPLIT.md` (mục Luồng 2), `docs/figma/figma-pages.json` và `packages/ui/src/index.ts`.
> Tạo nhánh `feat/home-brand-blog` từ `main` (sau khi PR #0 đã merge).
> Triển khai toàn bộ **Luồng 2 (Home, Brand Story, Blog & Support)** bám thuần theo Figma: `src/data/{home,about,articles,support}.ts` và các routes `/`, `/ve-fuwa3e/*`, `/eco-enzyme/*`, `/bai-viet`, `/bai-viet/[category]`, `/bai-viet/[slug]`, `/lien-he`, `/chinh-sach/[slug]`.
> Quy tắc bắt buộc:
>
> - Chỉ tạo/sửa file trong phạm vi File Ownership của Luồng 2, không đụng `packages/ui` và không đụng file của Luồng 1.
> - Tái sử dụng 100% component từ `@taxonomy/ui` và token từ `tokens.css` (không hardcode màu lệch); dùng ảnh placeholder sạch trong `data/*.ts` để dễ thay ảnh Drive sau.
> - Responsive đầy đủ Mobile (375px+) / Tablet (768px+) / Desktop (1280px+) theo Mục 1.2 của `docs/design.md` (Home 13 sections, Timeline lịch sử/lên men, grid bài viết 1→2→3 cột, `ArticleTableOfContents` gập gọn đầu bài trên mobile).
> - Sửa lỗi Figma: Review Card #1 trên Home dùng giá sale `98.000đ` và giá gốc gạch ngang `118.000đ`; chỉ đưa đúng 7 trang Về FUWA3E khớp Mega Menu `300:439`.
> - Chạy `npm run check` xanh hoàn toàn trước khi báo xong.
