# FUWA3E Website — Design System & UI Specification (`design.md`)

> **Nguồn thiết kế:** Figma `ANIMATION WEBSITE` (`fileKey: bdIn9ex7J3xAdD9lQi9yzl`)  
> **Phạm vi:** Toàn bộ 3 Pages Figma (`Home - Về Fuwa3e - Khuyến mãi`, `Sản phẩm`, `Bài viết`) — tổng hợp từ 160+ frames/components về **18 mẫu màn hình chuẩn** và hệ thống **Design Tokens + Common Components** thống nhất.  
> **Mã nguồn triển khai:** `packages/ui` (`@taxonomy/ui`) · Tokens: `packages/ui/src/tokens.css` (`@taxonomy/ui/tokens.css`)  
> **UI Blueprint (Live Preview):** `http://localhost:3001/dev/blueprint` (chạy `npm run dev` hoặc `npm run dev:admin`, mã nguồn tại `apps/admin/src/app/dev/blueprint/page.tsx`)  
> **Mục đích:** Tài liệu chuẩn duy nhất (Single Source of Truth) cho Frontend, Design System và AI Agent khi triển khai code UI. Xem quy tắc tích hợp tại [Mục 7](#7-hướng-dẫn-tích-hợp-ui-blueprint--quy-tắc-sử-dụng).

---

## 1. Brand Direction & Layout Principles

### 1.1. Bản sắc thị giác

- **Thương hiệu:** **FUWA3E** (Công ty TNHH Fuwa Biotech) — Chế phẩm tẩy rửa sinh học Eco-Enzyme lên men từ vỏ dứa.
- **Cảm giác chủ đạo:** Ấm áp, sạch sẽ, tự nhiên, tin cậy và giàu sức sống nông sản Việt.
- **Trục màu thương hiệu:** Vàng vỏ dứa (`#F9CC26`) + Xanh sinh học (`#4E7A33`) + Nâu đất ấm (`#552C2D`) trên nền trắng sạch (`#FDFEFD`) và kem ấm (`#FFF8DB`).

### 1.2. Chiến lược Responsive (Quan trọng)

Toàn bộ thiết kế Figma được dựng trên artboard Desktop **`1920px`** (không có bản thiết kế riêng cho Tablet/Mobile). Nhiều phần tử trên artboard 1920px có kích thước lớn (ví dụ input `106px`, nút `62–94px`, body `20–24px`). Khi triển khai lên trình duyệt thực tế (`1280px–1440px` phổ biến):

| Breakpoint             | Viewport          | Container Max-Width | Horizontal Padding | Scale đề xuất so với Figma 1920px      |
| :--------------------- | :---------------- | :------------------ | :----------------- | :------------------------------------- |
| `mobile` (`< sm`)      | `< 640px`         | `100%`              | `16px`             | Stack 1 cột, chữ/nút dùng Web Scale    |
| `tablet` (`md`)        | `768px – 1023px`  | `100%`              | `24px – 32px`      | Grid 2 cột, drawer menu & filter sheet |
| `laptop` (`lg` / `xl`) | `1024px – 1439px` | `1280px`            | `40px – 64px`      | `~0.75×` kích thước artboard 1920px    |
| `desktop` (`2xl`)      | `≥ 1440px`        | `1440px – 1600px`   | `64px – 100px`     | `0.85× – 1.0×` artboard 1920px         |

> **Nguyên tắc:** Không giữ cứng `width: 1920px`, `height: 900px` hay `position: absolute` từ Figma. Chuyển toàn bộ sang Flexbox / CSS Grid + `padding-block` theo spacing scale bên dưới.

---

## 2. Design Tokens

### 2.1. Color Tokens (Đã chuẩn hóa từ Figma `Color pallete` & toàn bộ 3 trang)

#### Brand & Accent Colors

| Token CSS                    | Hex       | Tên gốc Figma     | Vai trò sử dụng                                                                                                      |
| :--------------------------- | :-------- | :---------------- | :------------------------------------------------------------------------------------------------------------------- |
| `--color-brand-yellow`       | `#F9CC26` | `Vàng chính`      | Primary CTA (`MUA NGAY`), Announcement Bar, tab active trên Navbar, sao đánh giá, giá nổi bật (PDP/Cart), Footer     |
| `--color-brand-yellow-hover` | `#E5B81A` | _(Đề xuất)_       | Trạng thái hover/active cho nút hoặc nền vàng đậm                                                                    |
| `--color-brand-yellow-soft`  | `#FFF8DB` | `Vàng nhạt chính` | Nền section xen kẽ (Cam kết, Eco-Enzymes, Báo chí), nền thẻ Combo, thẻ Câu chuyện, nút mềm `Thêm vào giỏ hàng`       |
| `--color-brand-green`        | `#4E7A33` | `Xanh chính`      | Secondary CTA (`[CTA] NÚT XANH`), Submit button (Form/Filter), Active tab/filter, Countdown box, tiêu đề Eco/Success |
| `--color-brand-green-hover`  | `#3F6528` | _(Đề xuất)_       | Hover cho nút nền xanh `#4E7A33`                                                                                     |
| `--color-brand-green-light`  | `#A9CB87` | `Color`           | Viền 4 ô USP trên PDP (`2px`), nút phụ trên modal Thành công                                                         |
| `--color-brand-green-tint`   | `#F5FAF0` | _(Filter UI)_     | Nền nút đóng (`×`) bộ lọc, nền hover nhẹ của item chọn                                                               |
| `--color-brand-brown`        | `#552C2D` | `Nâu chính`       | Màu tiêu đề chính (H1–H3), text menu Navbar, viền input form                                                         |

#### Neutral, Surface & Border Colors

| Token CSS                | Hex       | Vai trò sử dụng                                                                                    |
| :----------------------- | :-------- | :------------------------------------------------------------------------------------------------- |
| `--color-bg-page`        | `#FDFEFD` | Nền chính toàn trang (`Trắng chính`), nền form, nền Header                                         |
| `--color-bg-surface`     | `#FFFFFF` | Nền card nổi (Review card, Cart row, Filter Overlay, Success Modal)                                |
| `--color-bg-subtle`      | `#F5F5F5` | Nền Product Card, khung ảnh sản phẩm Home, SubNav bar, PDP Tab Bar (`Bar thông tin`), Article card |
| `--color-bg-muted`       | `#EDEDED` | Thanh sub-bar ở các trang Liên hệ / Chính sách / Tài khoản / Giỏ hàng                              |
| `--color-text-strong`    | `#1F2E1A` | Text đậm trên UI tối/bộ lọc & nội dung bài viết (dùng thay cho `#000000` thuần)                    |
| `--color-text-body`      | `#635E5E` | Nội dung mô tả chính (`Nội dung 1`), placeholder input, tab không active                           |
| `--color-text-secondary` | `#5C6659` | Nhãn phụ nhóm bộ lọc, ghi chú chú thích                                                            |
| `--color-text-muted`     | `#9D9D9D` | Giá gốc gạch ngang, số lượng đánh giá `[293]`, text mờ                                             |
| `--color-border-subtle`  | `#D6E0D1` | Divider & viền ngoài Bộ lọc (`1px`), đường kẻ phân cách nhẹ                                        |
| `--color-border-default` | `#D9D9D9` | Đường kẻ trung tính / placeholder nền ảnh                                                          |
| `--color-border-strong`  | `#552C2D` | Viền input pill (`2px–3px`), viền chip chọn dung tích (`1px`)                                      |

#### Semantic & Feedback Colors

| Token CSS              | Giá trị                                            | Vai trò sử dụng                                          |
| :--------------------- | :------------------------------------------------- | :------------------------------------------------------- |
| `--color-sale`         | `#FF383C`                                          | Giá giảm nổi bật (Home Best-seller, Review card)         |
| `--color-success`      | `#4E7A33`                                          | Icon & tiêu đề `ĐẶT HÀNG THÀNH CÔNG`, checkbox đã chọn   |
| `--color-warning`      | `#F9CC26`                                          | Nhãn cảnh báo / ưu đãi nổi bật                           |
| `--color-overlay`      | `rgba(99, 94, 94, 0.65)`                           | Backdrop mờ phía sau Modal / Filter Drawer               |
| `--gradient-cta-promo` | `linear-gradient(90deg, #4E7A33 0%, #A9CB87 100%)` | Nút banner lớn `ĐẶT HÀNG`, `MUA HÀNG`, `KHÁM PHÁ ƯU ĐÃI` |

---

### 2.2. Typography Tokens

#### Font Families

- **Primary (`--font-sans`):** `'Montserrat', system-ui, -apple-system, sans-serif` — Dùng cho toàn bộ heading, body, nút, giá, card, form và bài viết.
- **Navigation (`--font-nav`):** `'Be Vietnam Pro', 'Montserrat', sans-serif` — Dùng cho Announcement Bar & Navbar _(nâng từ `Be Vietnam` trong Figma sang `Be Vietnam Pro` để hỗ trợ tiếng Việt sắc nét và đủ weight trên Google Fonts)_.

#### Type Scale

| Token          | Font & Weight                  | Figma 1920px | Web Responsive (Khuyên dùng) | Line Height | Ứng dụng điển hình                                                                       |
| :------------- | :----------------------------- | :----------- | :--------------------------- | :---------- | :--------------------------------------------------------------------------------------- |
| `display-hero` | Montserrat Bold (700)          | `140px`      | `clamp(48px, 7.2vw, 120px)`  | `1.15`      | Brand mark `FUWA3E` trên Hero                                                            |
| `display-stat` | Montserrat Bold/Reg            | `90–180px`   | `clamp(48px, 6vw, 120px)`    | `1.1`       | Số `%` khuyến mãi (`39%`, `15%`), số ngày `01/30/60/90`, tiêu đề Modal thành công        |
| `h1`           | Montserrat Bold (700)          | `60–64px`    | `clamp(32px, 3.4vw, 56px)`   | `1.25`      | Slogan Hero, tiêu đề Story (`Hành trình tái sinh...`)                                    |
| `h2`           | Montserrat Bold (700)          | `48px`       | `clamp(26px, 2.5vw, 42px)`   | `1.26`      | Tiêu đề Section toàn site (`Sản phẩm bán chạy`, `Deal HOT!!!`, `GIỎ HÀNG`, `LIÊN HỆ`)    |
| `h2-detail`    | Montserrat Bold (700)          | `40–45px`    | `clamp(24px, 2.2vw, 38px)`   | `1.26`      | Tên sản phẩm PDP, tiêu đề H1 Bài viết chi tiết                                           |
| `h3`           | Montserrat Bold (700)          | `28–32px`    | `clamp(20px, 1.6vw, 28px)`   | `1.3`       | Tên sản phẩm trên Card, tiêu đề Combo, tiêu đề Bài viết Card, Press Quote                |
| `h4`           | Montserrat Bold/SemiBold       | `22–24px`    | `clamp(18px, 1.25vw, 22px)`  | `1.3`       | Tiêu đề cột Footer, Sub-nav item, Review title, TOC heading, Filter title                |
| `nav-item`     | Be Vietnam Pro ExtraBold (800) | `20–24px`    | `16px – 18px`                | `1.26`      | Liên kết menu chính Navbar                                                               |
| `body-lg`      | Montserrat Reg/Med (400/500)   | `20–24px`    | `16px – 18px`                | `1.5`       | Lead subtitle, mô tả Hero/Eco-enzyme, nội dung chính bài viết, text input                |
| `body-md`      | Montserrat Reg/Med (400/500)   | `16–18px`    | `14px – 16px`                | `1.5`       | Mô tả card, footer links, meta bài viết, label nút bộ lọc                                |
| `label-sm`     | Montserrat Reg/SemiBold        | `13–15px`    | `13px – 14px`                | `1.3`       | Tag danh mục, `Best seller`, chip dung tích, sub-header bộ lọc, đơn vị đồng hồ đếm ngược |
| `caption-xs`   | Montserrat Med/ExtraBold       | `10–12px`    | `12px`                       | `1.3`       | Ghi chú bộ lọc, rating stars (`letter-spacing: 0.35em`)                                  |

---

### 2.3. Spacing, Border Radius & Elevation Tokens

#### Spacing Scale (Hệ số 4px / 8px)

| Token        | Giá trị | Sử dụng                                                  |
| :----------- | :------ | :------------------------------------------------------- |
| `--space-1`  | `4px`   | Khoảng cách giữa các dòng checkbox, icon-label nhỏ       |
| `--space-2`  | `8px`   | Gap tag/badge, padding dọc chip nhỏ                      |
| `--space-3`  | `12px`  | Gap nhóm lọc, gap 2 nút hành động bộ lọc, gap cụm inline |
| `--space-4`  | `16px`  | Padding nội bộ card nhỏ, gap cột grid mobile             |
| `--space-6`  | `24px`  | Padding Filter Overlay (`24px`), gap card grid (`24px`)  |
| `--space-8`  | `32px`  | Padding Card lớn (Combo/Review), gap giữa các khối form  |
| `--space-12` | `48px`  | Khoảng cách tiêu đề section tới nội dung                 |
| `--space-16` | `64px`  | Padding dọc section trung bình (`py-16`)                 |
| `--space-20` | `80px`  | Padding dọc section lớn (`py-20`)                        |

#### Border Radius Scale (Gộp từ 20 giá trị rời rạc về 6 bậc chuẩn)

| Token           | Giá trị  | Gộp từ Figma             | Sử dụng                                                                                                 |
| :-------------- | :------- | :----------------------- | :------------------------------------------------------------------------------------------------------ |
| `--radius-xs`   | `4px`    | `4px`                    | Checkbox vuông                                                                                          |
| `--radius-sm`   | `10px`   | `7px, 8px, 9px, 10px`    | Product Card ngang, Tag danh mục, Chip dung tích, Nút `Thêm vào giỏ`, Countdown box, USP box, Blog Card |
| `--radius-md`   | `12px`   | `12px, 15px, 16px`       | Nút `Bộ lọc` / `Áp dụng bộ lọc` / `Xóa tất cả`, Pagination dot                                          |
| `--radius-lg`   | `20px`   | `20px, 22px, 24px, 25px` | Khung ảnh Best-seller, Thumbnail bài viết, Filter Overlay (`22px→20px`), Nút `MUA NGAY` trong Combo     |
| `--radius-xl`   | `32px`   | `28px, 30px, 32px`       | Review Card, Combo Card, Poster Card danh mục, Order Success Modal, Story Card                          |
| `--radius-pill` | `9999px` | `40px, 45px, 60px, 99px` | Toàn bộ nút CTA Pill, Input Pill (Liên hệ/Auth/Checkout), Banner Pill khuyến mãi                        |

#### Elevation / Shadow Scale

| Token                    | Giá trị CSS                                                                  | Nguồn Figma & Ứng dụng                          |
| :----------------------- | :--------------------------------------------------------------------------- | :---------------------------------------------- |
| `--shadow-nav`           | `0 4px 12px rgba(0, 0, 0, 0.08)` _(Figma gốc: `0 4px 4px rgba(0,0,0,0.25)`)_ | Sticky Navbar (`Điều hướng`)                    |
| `--shadow-card`          | `8px 8px 15px 4px rgba(0, 0, 0, 0.10)`                                       | Review Card trên nền vàng                       |
| `--shadow-popover`       | `0 12px 32px rgba(31, 46, 26, 0.14)`                                         | `Bộ lọc sản phẩm · Overlay`, Mega-menu dropdown |
| `--shadow-sticky-bottom` | `0 -4px 12px rgba(0, 0, 0, 0.12)`                                            | Thanh tổng tiền sticky dưới trang Giỏ hàng      |

---

### 2.4. CSS Custom Properties (`packages/ui/src/tokens.css`)

> Nguồn chuẩn trong mã nguồn nằm tại `packages/ui/src/tokens.css` (import qua `@taxonomy/ui/tokens.css`), kèm class `.fuwa-scope` cho font, `:focus-visible` và `prefers-reduced-motion`. Không tự copy lại khối `:root` này sang app khác.

```css
:root {
  /* Brand Colors */
  --color-brand-yellow: #f9cc26;
  --color-brand-yellow-hover: #e5b81a;
  --color-brand-yellow-soft: #fff8db;
  --color-brand-green: #4e7a33;
  --color-brand-green-hover: #3f6528;
  --color-brand-green-light: #a9cb87;
  --color-brand-green-tint: #f5faf0;
  --color-brand-brown: #552c2d;

  /* Neutral & Surfaces */
  --color-bg-page: #fdfefd;
  --color-bg-surface: #ffffff;
  --color-bg-subtle: #f5f5f5;
  --color-bg-muted: #ededed;
  --color-text-strong: #1f2e1a;
  --color-text-body: #635e5e;
  --color-text-secondary: #5c6659;
  --color-text-muted: #9d9d9d;
  --color-border-subtle: #d6e0d1;
  --color-border-default: #d9d9d9;
  --color-border-strong: #552c2d;

  /* Semantic */
  --color-sale: #ff383c;
  --color-success: #4e7a33;
  --color-warning: #f9cc26;
  --color-overlay: rgba(99, 94, 94, 0.65);
  --gradient-cta-promo: linear-gradient(90deg, #4e7a33 0%, #a9cb87 100%);

  /* Typography */
  --font-sans:
    var(--font-fuwa-sans, 'Montserrat'), 'Montserrat', system-ui, -apple-system,
    sans-serif;
  --font-nav:
    var(--font-fuwa-nav, 'Be Vietnam Pro'), 'Be Vietnam Pro', 'Montserrat',
    sans-serif;

  /* Spacing Scale */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;

  /* Radii */
  --radius-xs: 4px;
  --radius-sm: 10px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-xl: 32px;
  --radius-pill: 9999px;

  /* Shadows */
  --shadow-nav: 0 4px 12px rgba(0, 0, 0, 0.08);
  --shadow-card: 8px 8px 15px 4px rgba(0, 0, 0, 0.1);
  --shadow-popover: 0 12px 32px rgba(31, 46, 26, 0.14);
  --shadow-sticky-bottom: 0 -4px 12px rgba(0, 0, 0, 0.12);

  /* Layout */
  --header-announcement-h: 40px;
  --header-navbar-h: 76px;
  --container-max: 1440px;
  --container-pad: clamp(16px, 4.5vw, 80px);

  /* Motion */
  --ease-standard: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 150ms;
  --duration-base: 260ms;
  --duration-slow: 450ms;
}
```

---

## 3. Common Components Catalog

### 3.1. Layout & Navigation Components

#### 1. `AnnouncementBar`

- **Cấu trúc:** Thanh thông báo toàn chiều rộng (`h: 40–44px`, `bg: --color-brand-yellow`), text căn giữa (`Be Vietnam Pro ExtraBold 14–18px`, `#FFFFFF`), hai nút mũi tên `<` `>` ở hai bên để chuyển thông điệp ưu đãi (vd: _"Miễn phí vận chuyển với đơn hàng 1,500,000đ"_).
- **Props:** `messages: string[]`, `autoPlayMs?: number`.

#### 2. `SiteNavbar` (từ Component Set `Điều hướng` `300:439` — 10 variants)

- **Cấu trúc:** Sticky top (`h: 76–88px`, `bg: --color-bg-page`, `shadow: --shadow-nav`), mặc định `layout="left-logo"` khớp Figma `300:439` (hỗ trợ tùy chọn `layout="centered-logo"`):
  - **Trái:** Logo FUWA3E
  - **Giữa:** 5 mục điều hướng đúng thứ tự Figma: `Sản phẩm` · `Về FUWA3E` · `Special Offers` · `Bài viết` · `Liên hệ`
  - **Phải:** Icon tiện ích `Tài khoản` (hỗ trợ `userLabel` + menu Thông tin / Đăng xuất khi đã đăng nhập), `Giỏ hàng` (badge số lượng), và tùy chọn `showSearch`.
- **Active State:** Mục đang chọn có nền hộp vàng `--color-brand-yellow`, chữ trắng `#FDFEFD` (`Danh mục đang chọn`).
- **Mega-Menu Dropdown nhiều cột (`columns: NavColumn[]`):** Mở khi hover vào `Sản phẩm` (3 cột × 14 sản phẩm + link chân menu), `Về FUWA3E` (3 cột × 7 trang khớp 100% Figma), `Bài viết` (3 cột chuyên mục) hoặc `Liên hệ` (1 cột × 5 trang hỗ trợ).
- **Mobile:** Nút Hamburger trái (mở drawer có accordion từng nhóm + lối tắt Tài khoản), Logo, icon Tài khoản + Giỏ hàng phải.

#### 3. `SubNavBar` (Thanh điều hướng phụ)

- **Vai trò:** Tái sử dụng thống nhất cho 5 khu vực:
  - _Về FUWA3E:_ `Câu chuyện thương hiệu` | `Tầm nhìn - Sứ mệnh - Giá trị cốt lõi` | `Lịch sử phát triển` (`bg: #F5F5F5`)
  - _Chứng nhận / Giải thưởng:_ Thanh anchor nhảy tới từng chứng nhận/giải thưởng (`bg: #FFF8DB`)
  - _Sản phẩm:_ `Tất cả sản phẩm` | `Vệ sinh nhà cửa` | `Vệ sinh nhà bếp` | `Vệ sinh hàng ngày` (`bg: transparent` + divider dưới)
  - _Bài viết:_ `Tất cả bài viết` | `Cẩm nang` | `Mẹo vặt` | `Tin tức & Sự kiện`
  - _Liên hệ & Hỗ trợ:_ `Hỏi đáp` | `Hướng dẫn mua hàng` | `Chính sách mua hàng` | `Chính sách giải quyết khiếu nại` | `Liên hệ với chúng tôi` (`bg: #EDEDED`)
- **States:** `default` (`#635E5E` Bold), `active` (`#4E7A33` Bold + underline tùy chọn), `hover` (`#4E7A33`). Horizontal scroll trên mobile.

#### 4. `SiteFooter` (từ Component `13 • Footer`)

- **Cấu trúc:** Nền `--color-brand-yellow` (chuẩn hóa 1 màu duy nhất trên toàn site), text trắng `#FFFFFF`:
  - **Hàng 1 (4 cột):** `Văn phòng Fuwa BIOTECH` (Nhà máy, VP Thanh Hóa, VP Hà Nội, VP Đà Nẵng, VP TP.HCM, VP Đức) | `SHOP` | `VỀ FUWA3E` | `ĐẶT HÀNG & HỖ TRỢ`.
  - **Hàng 2:** `HOTLINE (0326.891.257)` | `KẾT NỐI VỚI FUWA` (icon MXH) | `WEBSITE LIÊN KẾT` (logo sàn TMĐT/đối tác).
  - **Đường kẻ ngang** + **Hàng 3:** Bản quyền `2019 - 2026 © CÔNG TY TNHH FUWA BIOTECH`, GPĐKKD và `THÔNG BÁO PHÁP LÝ`.

#### 5. `Breadcrumb` & `Pagination`

- **`Breadcrumb`:** `Cẩm nang sản phẩm tẩy rửa > Đánh giá an toàn` — `Montserrat SemiBold 15–18px`, link màu `--color-brand-green`, separator `>`.
- **`Pagination`:** Hàng nút vuông/tròn (`44–52px`, Figma gốc `65px`) gồm First/Prev, số trang (`1, 2, 3, 4`), Next/Last. Active: chữ đậm rõ (`opacity: 1`, viền/nền xanh hoặc vàng); Inactive: `opacity: 0.35`.

---

### 3.2. Buttons & Interactive Controls

#### 6. `Button` (Chuẩn hóa toàn bộ 6 biến thể CTA trong Figma)

| Variant         | Nguồn Figma                           | Default                                                             | Hover (từ Variant2 trong Figma)                                             | Radius                                          |
| :-------------- | :------------------------------------ | :------------------------------------------------------------------ | :-------------------------------------------------------------------------- | :---------------------------------------------- |
| `primary`       | `[CTA] MUA NGAY`                      | `bg: #F9CC26`, `text: #FDFEFD`, ExtraBold uppercase                 | `bg: #FDFEFD`, `text: #4E7A33` (có thể kèm border `#4E7A33` trên nền trắng) | `--radius-pill`                                 |
| `outline-light` | `[CTA] TÌM HIỂU ECO_ENZYME`           | `bg: transparent`, `border: 2–3px #F9CC26`, `text: #FDFEFD`         | `bg: #F9CC26`, `text: #FDFEFD`                                              | `--radius-pill`                                 |
| `outline-green` | `[CTA] NÚT XANH`                      | `bg: transparent/#FDFEFD`, `border: 2–3px #4E7A33`, `text: #4E7A33` | `bg: #4E7A33`, `text: #FDFEFD`                                              | `--radius-pill`                                 |
| `solid-green`   | Submit Form / Filter `Áp dụng bộ lọc` | `bg: #4E7A33`, `text: #FDFEFD`                                      | `bg: #3F6528`, `text: #FDFEFD`                                              | `--radius-pill` (Form) / `--radius-md` (Filter) |
| `soft-yellow`   | PDP `Thêm vào giỏ hàng`               | `bg: #FFF8DB`, `text: #1F2E1A`                                      | `bg: #F9CC26`, `text: #1F2E1A`                                              | `--radius-sm`                                   |
| `subtle-dark`   | Card `Xem thông tin`                  | `bg: #635E5E`, `text: #FFFFFF`                                      | `bg: #4E7A33`, `text: #FFFFFF`                                              | `--radius-sm`                                   |
| `gradient-lg`   | Banner CTA `ĐẶT HÀNG` / `MUA HÀNG`    | `bg: --gradient-cta-promo`, `text: #FFFFFF`, ExtraBold              | `filter: brightness(1.06)` + lift `-2px`                                    | `--radius-pill`                                 |

- **Sizes:** `sm` (`h: 36px`), `md` (`h: 48px`), `lg` (`h: 56px`), `xl` (`h: 64px` trên Desktop).
- **States bổ sung:** `focus-visible` (`outline: 2px solid #4E7A33; outline-offset: 2px`), `disabled` (`opacity: 0.45; cursor: not-allowed`).

#### 7. `SectionHeading`

- **Biến thể 1 (`centered`):** Tiêu đề `h2` căn giữa màu `--color-brand-brown` + subtitle `body-lg` màu `--color-text-body` (Home, Sản phẩm, Khuyến mãi).
- **Biến thể 2 (`accent-bar`):** Thanh dọc bên trái (`width: 6–7px`, `height: 100%`, `bg: --color-brand-brown`) + tiêu đề `h2` uppercase (Liên hệ, Đăng nhập, Đăng ký, Thông tin đặt hàng, Giỏ hàng).

#### 8. Form Controls (`PillInput`, `PillTextarea`, `Checkbox`, `SearchInput`)

- **`PillInput`:** `h: 56–64px` _(Figma 1920px: 106px)_, `bg: #FDFEFD`, `border: 2px solid #552C2D`, `radius: --radius-pill`, `px: 24px`, placeholder `--color-text-body`. Focus: `border-color: #4E7A33`, ring `rgba(78,122,51,0.18)`.
- **`PillTextarea`:** `min-h: 160–200px`, `radius: 28px`, cùng border & focus state với `PillInput`.
- **`Checkbox`:**
  - _Form / Cart:_ `20–24px`, `radius: 4px`, viền `2px` (`#552C2D` ở Auth, `#4E7A33` ở Cart/Filter).
  - _Checked:_ `bg: #4E7A33`, icon checkmark `#FFFFFF`.
- **`SearchInput`:** Dùng trên trang Bài viết (`max-w: 480–587px`, `h: 48–52px`, `radius: --radius-pill` hoặc `--radius-sm`, icon kính lúp bên phải).

#### 9. E-commerce Controls (`QuantityStepper`, `VariantChip`, `PriceDisplay`, `RatingStars`)

- **`QuantityStepper`:** Hộp `h: 44–48px`, `w: 116–136px`, `radius: --radius-sm`, nền `--color-brand-yellow` (PDP) hoặc viền nhẹ `#D6E0D1` (Cart), gồm nút `-` | số lượng SemiBold | `+`.
- **`VariantChip`:** Chọn `Dung tích` (`100ml`, `500ml`, `2L`, `3,5L`, `2KG`) hoặc `Mùi hương` (`Tinh dầu cam`, `Bạc hà`). `min-w: 56px`, `h: 36px`, `px: 12px`, `radius: --radius-sm`, `border: 1px solid #552C2D`, text `14–15px #552C2D`. **Selected:** `bg: #4E7A33`, `border-color: #4E7A33`, `text: #FFFFFF`.
- **`PriceDisplay`:**
  - _Sale mode:_ Giá hiện tại đậm (`#FF383C` trên Home/Card hoặc `#F9CC26` trên PDP/Cart) + giá gốc gạch ngang (`#9D9D9D`, nhỏ hơn `~15%`).
  - _Range mode (PDP):_ `19.000đ - 440.000đ` (`Montserrat ExtraBold`, `--color-brand-yellow`).
- **`RatingStars`:** 5 sao màu `--color-brand-yellow` kèm số lượng đánh giá `[293]` màu `--color-text-muted` và text `Đã bán 15k+` màu `--color-brand-brown`.

---

### 3.3. Cards & Domain Modules

#### 10. `ProductCard` (2 biến thể bố cục)

- **`variant="vertical"`** _(Home `Sản phẩm bán chạy`, PDP `Bạn có thể thích` — grid 3 cột)_:
  - Khung ảnh vuông (`bg: #F5F5F5`, `radius: --radius-lg`), ảnh sản phẩm `object-contain` căn giữa.
  - Hàng meta: `Đã bán 15k+` (trái) · `[362] ★★★★★` (phải).
  - Tên sản phẩm uppercase (`h3`, `--color-brand-brown`).
  - `PriceDisplay` (giá gốc gạch ngang + giá sale đỏ).
- **`variant="horizontal"`** _(Trang `Tất cả sản phẩm` & Kết quả lọc — grid 2 cột, Figma `848×345px`)_:
  - Container nền `--color-bg-subtle` (`#F5F5F5`), `radius: --radius-sm`.
  - **Trái (~38%):** Ảnh sản phẩm.
  - **Phải (~62%):**
    1. Hàng Badge (`Best seller` nền `#635E5E` chữ trắng + Tag danh mục nền `#F9CC26` chữ trắng/nâu, `h: 32–37px`, `radius: --radius-sm`).
    2. Tên sản phẩm (`h3`, `--color-brand-brown`).
    3. `[243] ★★★★★`.
    4. `PriceDisplay`.
    5. Hàng thao tác: Nút `Xem thông tin` (`variant="subtle-dark"`) + Icon button `Thêm nhanh vào giỏ`.

#### 11. `ComboDealCard` (Section `09 • Deal HOT`)

- Nền `--color-brand-yellow-soft` (`#FFF8DB`), `radius: --radius-xl`, padding `28–32px`.
- **Header:** Tên `COMBO 1` (trái, `#552C2D`) + Khoảng giá (`#F9CC26` ExtraBold, phải) + Mô tả ngắn.
- **Media:** Ảnh combo + **Discount Ribbon/Badge** xoay `32deg` góc phải trên (`TIẾT KIỆM 105.000đ`).
- **Lựa chọn:** 2 hộp lựa chọn sản phẩm (`bg: rgba(85,44,45,0.06)`, `radius: --radius-sm`) nối bằng chữ `hoặc`.
- **Quà tặng:** Thanh xanh `--color-brand-green` (`radius: --radius-sm`) có pill kem `TẶNG` bên trái + tên quà tặng chữ trắng.
- **CTA:** Nút `MUA NGAY` (`variant="primary"`) căn giữa dưới đáy.

#### 12. `CustomerReviewCard` & `ReviewCarousel` (Section `08 • Phản hồi`)

- Section nền vàng `--color-brand-yellow`, tiêu đề trắng `Phản hồi từ khách hàng`.
- Thẻ trắng (`max-w: 1096px`, `radius: --radius-xl`, `shadow: --shadow-card`), chia 2 cột:
  - **Trái:** Ảnh sản phẩm + tên sản phẩm + `PriceDisplay`.
  - **Phải:** Tiêu đề nhận xét uppercase (`#552C2D`) + Nội dung + `★★★★★` + `Đánh giá bởi ...` + Nút `XEM SẢN PHẨM` (`bg: #F9CC26`, chữ trắng uppercase).
- Nút tròn mũi tên chuyển slide bên phải (3 slides).

#### 13. `ArticleCard` (Home `11 • Tin tức` & Toàn bộ trang `Bài viết` — grid 3 cột)

- Container nền `--color-bg-subtle` (`#F5F5F5`, hoặc trong suốt ở Home), `radius: --radius-sm` / `--radius-lg`, `overflow: hidden`.
- **Thumbnail:** Tỷ lệ `~5:4` (`536×423px`), `object-cover`.
- **Meta:** `Chuyên mục | dd/mm/yyyy` (`14–16px`, chuyên mục `#552C2D`, ngày `#4E7A33` Bold).
- **Title:** `Montserrat Bold 20–26px`, `#552C2D`, line-clamp 2–3 dòng.
- **Excerpt (tùy chọn ở Home):** `16–18px #635E5E`, line-clamp 3 dòng.
- **Hover state:** Ảnh zoom nhẹ `scale(1.04)`, tiêu đề đổi sang `--color-brand-green`, thẻ nâng nhẹ `translateY(-4px)`.

#### 14. `BlogCategoryCard` & `NeedPosterCard`

- **`BlogCategoryCard`** _(Trang `BÀI VIẾT`, `590×290px`, `radius: 10px`)_: Ảnh nền + Tiêu đề (`28px #552C2D`) + Mô tả (`16px #635E5E`) + Link `Xem thêm →` (`#4E7A33`). **Hover:** Hiện lớp phủ gradient mềm + mũi tên dịch phải `4px`.
- **`NeedPosterCard`** _(Trang `SẢN PHẨM`, 3 thẻ dọc tỷ lệ `2:3` `392×588px`, `radius: 30px`)_: Mặc định hiển thị ảnh lifestyle (`Vệ sinh nhà cửa / nhà bếp / hàng ngày`); **Hover:** Phủ overlay bán trong suốt + hiện tên danh mục căn giữa.

#### 15. `UspBadgeCard` & `PromoCouponBanner`

- **`UspBadgeCard`** _(4 ô cột phải trên PDP)_: `border: 2px solid #A9CB87`, `radius: --radius-sm`, padding `16px`, text căn giữa (`Thành phần tự nhiên`, `An toàn & lành tính`, `Thân thiện với môi trường`, `Giao hàng toàn quốc`).
- **`PromoCouponBanner`** _(Trang `Special Offers`)_: Banner tỷ lệ `~3:1` (`1493×497px`), nền gradient xanh/ảnh coupon, số `%` cực lớn (`39%`, `Mua 3 Giảm thêm 15%`, `Tháng hạnh phúc`).

#### 16. `CartItemRow`

- Dùng chung cho `GIỎ HÀNG` (full-width có checkbox chọn + thành tiền bên phải) và `ĐẶT HÀNG` (compact sidebar không có checkbox).
- Gồm: `[Checkbox?]` · Ảnh sản phẩm · Tên + Giá đơn vị (`PriceDisplay`) + Biến thể · `QuantityStepper` · `[Thành tiền #F9CC26?]` · `[Nút xóa?]`.

---

### 3.4. Overlays, Tabs & Interactive Widgets

#### 17. `ProductFilterOverlay` (từ `Bộ lọc sản phẩm · Overlay` — `490×666px`)

- **Container:** `width: min(490px, 100vw - 32px)`, `bg: #FFFFFF`, `border: 1px solid #D6E0D1`, `radius: --radius-lg`, `padding: 24px`, `shadow: --shadow-popover`, flex column `gap: 12px`.
- **01 Header:** Tiêu đề `Bộ lọc sản phẩm` (`22–25px Bold #1F2E1A`) + Nút đóng `44×44px` (`bg: #F5FAF0`, `radius: 10px`, icon `×` `#1F2E1A`).
- **Divider:** `1px solid #D6E0D1`.
- **02 Filter Groups:**
  - **Nhóm `Công dụng`** (`18px Bold #4E7A33`) chia 3 nhóm con (`13px Bold #5C6659`):
    - _Vệ sinh nhà cửa:_ `Lau sàn & bề mặt` (`FNC-01`), `Vệ sinh nhà tắm` (`FNC-02`)
    - _Vệ sinh nhà bếp:_ `Rửa chén thủ công` (`FNC-03`), `Dùng cho máy rửa chén` (`FNC-04`), `Rửa thực phẩm` (`FNC-05`)
    - _Vệ sinh hàng ngày:_ `Giặt giũ` (`FNC-06`), `Vệ sinh cá nhân` (`FNC-07`)
  - **Divider** `1px solid #D6E0D1`.
  - **Nhóm `Khoảng giá`** (`18px Bold #4E7A33`):
    - `Dưới 50.000đ` (`PRC-01`)
    - `50.000đ – dưới 100.000đ` (`PRC-02`)
    - `100.000đ – dưới 150.000đ` (`PRC-03`)
    - `Từ 150.000đ trở lên` (`PRC-04`)
  - **Ghi chú:** _"Tính theo giá thấp nhất của biến thể đang bán"_ (`12px Medium #5C6659`).
- **03 Footer Actions (`h: 48px`, `gap: 12px`):**
  - `Xóa tất cả`: `flex: 1`, `bg: #FFFFFF`, `border: 1px solid #4E7A33`, `text: #4E7A33`, `radius: 12px`.
  - `Áp dụng bộ lọc`: `flex: 1.7`, `bg: #4E7A33`, `text: #FFFFFF`, `radius: 12px`.

#### 18. `ProductInfoTabBar` (từ Component Set `Bar thông tin`)

- Thanh ngang nền `--color-bg-subtle` (`#F5F5F5`), `h: 56–64px` _(Figma 1920px: 106px)_, 5 tab trải đều: `Thông tin sản phẩm` · `Thành phần` · `Hướng dẫn sử dụng` · `Đánh giá` · `Hỏi đáp`.
- **Active tab:** `color: #4E7A33`, `font-weight: 600` (nên thêm `border-bottom: 3px solid #4E7A33` để dễ nhận diện hơn).

#### 19. `CountdownTimer`

- Cụm 4 ô ngang (`Ngày`, `Giờ`, `Phút`, `Giây`), mỗi ô `bg: #4E7A33`, `radius: --radius-sm`, số `ExtraBold` lớn màu trắng phía trên + nhãn `13–14px Medium` phía dưới.

#### 20. `FermentationTimeline` (từ Component Set `TIẾN TRÌNH`)

- Widget tương tác 4 bước ở trang Quy trình lên men: `01 Ngày (CHUẨN BỊ)` → `30 Ngày (CHUYỂN HÓA)` → `60 Ngày (CHÍN MUỒI)` → `90 Ngày (ĐẾN TAY BẠN)`.
- Số ngày lớn màu `#F9CC26`, thanh tiến trình ngang nối 4 nhãn bước (active `#4E7A33`, inactive `#635E5E`), bên dưới là hình minh họa + nội dung chi tiết từng giai đoạn.

#### 21. `PressQuoteSlider` (từ Component Set `12 • Báo chí`)

- Nền `--color-brand-yellow-soft`, trích dẫn báo chí căn giữa (`Montserrat Bold`, `--color-brand-yellow`), tên nguồn (`- VTV1 -`, `#552C2D`) và 7 chấm phân trang (`12–16px`, active `#F9CC26`, inactive `#552C2D` `opacity: 0.3`).

#### 22. `OrderSuccessModal`

- Backdrop `--color-overlay` + Modal trắng `#FDFEFD` (`max-w: 820px`, `radius: --radius-xl`, căn giữa màn hình).
- Gồm: Tiêu đề `ĐẶT HÀNG THÀNH CÔNG` (`#4E7A33` Bold) → Icon tròn dấu tick xanh `#4E7A33` → Dòng cảm ơn `Chân thành cảm ơn quý khách` (`#635E5E`) → Nút `Quay về trang chủ` (`bg: #A9CB87` hoặc `#4E7A33`, `radius: --radius-pill`, chữ trắng).

#### 23. `ArticleTableOfContents` (Mục lục bài viết)

- Cột sticky bên phải (hoặc hộp đầu bài trên mobile) trên trang Bài viết chi tiết: tiêu đề `Mục lục` (`#552C2D` Bold), mục cấp 1 (`SemiBold #4E7A33`), mục cấp 2 thụt lề (`Italic #4E7A33`).

---

## 4. Sitemap & Page Blueprints (18 Mẫu Màn Hình Chuẩn)

Toàn bộ 160+ frames trong 3 Page Figma thực chất được cấu thành từ **18 mẫu trang (Page Templates)** sau:

### Nhóm A — Trang chủ & Về FUWA3E (Figma Page 1: `0:1`)

| #   | Route đề xuất            | Frame tham chiếu                             | Thành phần chính (từ trên xuống)                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| :-- | :----------------------- | :------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | `/` _(Home)_             | `Home` (`252:260`)                           | `SiteNavbar` → Hero (`FUWA3E` + `MUA NGAY` + `TÌM HIỂU ECO-ENZYME`) → `03 • Danh mục` (3 hàng sản phẩm tương tác) → `04 • Cam kết` (4 trụ cột) → `05 • Sản phẩm bán chạy` (3 `ProductCard` dọc) → `06 • Eco-enzymes` (Split image/text) → `07 • Chứng nhận` (5 logo) → `08 • Phản hồi` (`ReviewCarousel`) → `09 • Deal HOT` (`CountdownTimer` + 2 `ComboDealCard`) → `10 • Hành trình` (Story card) → `11 • Tin tức` (3 `ArticleCard`) → `12 • Báo chí` (`PressQuoteSlider`) → `SiteFooter` |
| 2   | `/ve-fuwa3e/cau-chuyen`  | `Về FUWA3E - Story` (`76:897`)               | `SiteNavbar` + `SubNavBar` → Hero (`Enzyme - Ecosystem - Earth`) → Thông điệp Tổng Giám Đốc (`Chiến binh trái cây`) → Hành trình tái sinh từ vỏ dứa → `SiteFooter`                                                                                                                                                                                                                                                                                                                          |
| 3   | `/ve-fuwa3e/tam-nhin`    | `Về FUWA3E - Mission` (`76:1010`)            | `SiteNavbar` + `SubNavBar` → Hero (`FRUIT WARRIOR`) → 3 khối `TẦM NHÌN / SỨ MỆNH / GIÁ TRỊ CỐT LÕI` → `SiteFooter`                                                                                                                                                                                                                                                                                                                                                                          |
| 4   | `/ve-fuwa3e/lich-su`     | `Về FUWA3E - History` (`76:1036`)            | `SiteNavbar` + `SubNavBar` → Timeline lịch sử phát triển theo mốc năm (`2019 → 2026`, mốc icon trái dứa) → `SiteFooter`                                                                                                                                                                                                                                                                                                                                                                     |
| 5   | `/ve-fuwa3e/chung-nhan`  | `Về FUWA3E - Chứng nhận` (`421:73743`)       | `SiteNavbar` + `SubNavBar` → Hero → Anchor `SubNavBar` vàng nhạt (5 chứng nhận) → 5 section chi tiết (HVNCLC, The Vegan Society, OCOP, HACCP, ISO 9001) kèm CTA `XEM GIẤY CHỨNG NHẬN` → `SiteFooter`                                                                                                                                                                                                                                                                                        |
| 6   | `/ve-fuwa3e/giai-thuong` | `Về FUWA3E - Giải thưởng` (`421:87170`)      | `SiteNavbar` + `SubNavBar` → Hero → Anchor bar → 9 section giải thưởng (ClimateLaunchpad 2024, SBC 2024, Human Act Prize 2024, Ecothon 2024, SIB 2023, Ngày Phụ nữ Sáng tạo 2021, Youth Co:Lab 2020, Blue Venture 2020, TechFest 2020) → `SiteFooter`                                                                                                                                                                                                                                       |
| 7   | `/eco-enzyme/quy-trinh`  | `Về FUWA3E_Enzyme_Quy trình` (`421:107612`)  | `SiteNavbar` + `SubNavBar` → Hero (`Từ vỏ dứa đến chiến binh sinh học`) → `FermentationTimeline` (`01/30/60/90 Ngày`) → `07 • Chứng nhận` → `05 • Sản phẩm bán chạy` → Khối `Tìm hiểu thêm về chúng tôi?` → `SiteFooter`                                                                                                                                                                                                                                                                    |
| 8   | `/eco-enzyme/khoi-nguon` | `Về FUWA3E_Enzyme_Khởi nguồn` (`421:120798`) | `SiteNavbar` + `SubNavBar` → Hero → `Eco-enzyme là gì?` → `Mỗi enzyme một chuyên môn` (Amylases, Pectinases...) → `Enzyme phối hợp cùng chất hoạt động bề mặt` → Chứng nhận → Sản phẩm bán chạy → Khối Tìm hiểu thêm → `SiteFooter`                                                                                                                                                                                                                                                         |

### Nhóm B — Cửa hàng, Khuyến mãi & Mua hàng (Figma Page 2: `86:245` & Page 1)

| #   | Route đề xuất                              | Frame tham chiếu                                                                                                 | Thành phần chính                                                                                                                                                                                                                   |
| :-- | :----------------------------------------- | :--------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 9   | `/special-offers`                          | `SPECIAL OFFERS` (`675:333`)                                                                                     | `SiteNavbar` → `Banner khuyến mãi` slider → `03_Ưu đãi nổi bật` (`CountdownTimer` + 2 `ComboDealCard`) → `04_Chương trình khuyến mãi` (3 `PromoCouponBanner` + `MUA NGAY`) → `SiteFooter`                                          |
| 10  | `/san-pham` _(Landing)_                    | `SẢN PHẨM` (`103:1772`)                                                                                          | `SiteNavbar` → Banner Hero → `Ưu đãi nổi bật` → `Nhu cầu của bạn` (3 `NeedPosterCard`) → `Sản phẩm bán chạy` → `Eco-enzymes` → `SiteFooter`                                                                                        |
| 11  | `/san-pham/tat-ca` & `/san-pham/:category` | `TẤT CẢ SẢN PHẨM` (`112:1851`) + 11 trạng thái lọc (`983:*`) + 3 trang danh mục                                  | `SiteNavbar` → `SubNavBar` (4 tab danh mục) → Thanh toolbar (`14 sản phẩm` + nút mở `ProductFilterOverlay`) → Grid 2 cột `ProductCard` (horizontal) → `SiteFooter`                                                                 |
| 12  | `/san-pham/:slug` _(PDP)_                  | 14 frames chi tiết SP (vd: `611:1485`, `674:1053`)                                                               | `SiteNavbar` → `SubNavBar` → Split 3 vùng: Gallery ảnh trái                                                                                                                                                                        | Thông tin SP giữa (Tag, Tên, Rating, Mô tả ngắn, `VariantChip` Dung tích & Mùi hương, `PriceDisplay`, `Thêm vào giỏ hàng` + `QuantityStepper`)                                                  | 4 `UspBadgeCard` phải → `ProductInfoTabBar` (5 tab) + Nội dung chi tiết/Đánh giá → `Bạn có thể thích` (3 `ProductCard` dọc) → `SiteFooter` |
| 13  | `/gio-hang`                                | `GIỎ HÀNG` (`807:1663`)                                                                                          | `SiteNavbar` → `SectionHeading` (`GIỎ HÀNG`) → Danh sách `CartItemRow` có checkbox → Thanh sticky bottom (`TỔNG CỘNG`, `Tiết kiệm`, nút `MUA HÀNG` gradient) → `SiteFooter`                                                        |
| 14  | `/dat-hang`                                | `ĐẶT HÀNG` (`807:1236`) & `ĐẶT HÀNG THÀNH CÔNG` (`807:1469`)                                                     | `SiteNavbar` → Layout 2 cột: Trái Form `THÔNG TIN ĐẶT HÀNG` (`PillInput`, `PillTextarea`, nút `Sử dụng mã giảm giá`)                                                                                                               | Phải Tóm tắt đơn hàng (`CartItemRow` compact + `Tổng tiền hàng / Tổng giảm giá / TỔNG THANH TOÁN`) → Nút `ĐẶT HÀNG` gradient full-width → `OrderSuccessModal` khi đặt thành công → `SiteFooter` |
| 15  | `/tai-khoan`                               | `TÀI KHOẢN` (`807:1045`)                                                                                         | `SiteNavbar` → Layout 2 cột song song: Form `ĐĂNG NHẬP` (Username/Email, Password, Checkbox ghi nhớ, Quên mật khẩu, Submit xanh)                                                                                                   | Form `ĐĂNG KÝ` (Username, SĐT, Email, Password, Nhập lại, Captcha, Mã xác thực email, Submit xanh) → `SiteFooter`                                                                               |
| 16  | `/lien-he` & `/chinh-sach/:slug`           | `LIÊN HỆ` (`366:839`) + 4 trang Hỏi đáp / Hướng dẫn / Chính sách (`366:953`, `366:1068`, `367:1176`, `371:1284`) | `SiteNavbar` + `SubNavBar` (`#EDEDED`) → Layout 2 cột (Trang Liên hệ: Form trái + Thông tin công ty phải) hoặc 1 cột prose dài (Hỏi đáp / Hướng dẫn / Chính sách) → Banner CTA `KHÁM PHÁ ƯU ĐÃI DÀNH RIÊNG CHO BẠN` → `SiteFooter` |

### Nhóm C — Hệ thống Bài viết / Blog (Figma Page 3: `421:135991`)

| #   | Route đề xuất                       | Frame tham chiếu                                                                                                                    | Thành phần chính                                                                                                                                                                                                                                                                   |
| :-- | :---------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 17  | `/bai-viet` & `/bai-viet/:category` | `BÀI VIẾT` (`421:135992`), `TẤT CẢ BÀI VIẾT` (`421:136456`), `CẨM NANG` (`477:2415`), `MẸO VẶT` (`748:368`), `TIN TỨC` (`826:1579`) | **Landing:** `SiteNavbar` → Khối `Bài viết nổi bật` (1 bài lớn trái + 3 bài mới nhất phải) → `Khám phá danh mục bài viết` (4 `BlogCategoryCard`) → `SiteFooter`. **Listing:** `SiteNavbar` → `SubNavBar` + `SearchInput` → Grid 3 cột `ArticleCard` → `Pagination` → `SiteFooter`. |
| 18  | `/bai-viet/:slug` _(Detail)_        | `BÀI VIẾT CHI TIẾT` (`421:136595`) + 30+ bài mẫu (`CNSP`, `ĐGAT`, `MVSNB`, `MVSNC`, `Mẹo giặt giũ`, `Tin tức`)                      | `SiteNavbar` → `Breadcrumb` → Layout 2 cột: Trái Nội dung bài viết (`H1 40px`, Meta `FUWA3E                                                                                                                                                                                        | date`, Prose H2/H3/Body/Ảnh + `CHÚ THÍCH HÌNH ẢNH` Italic) | Phải `ArticleTableOfContents` (`Mục lục` sticky) → Bài viết liên quan → `SiteFooter` |

---

## 5. Animation & Interaction Guidelines

Các hiệu ứng được trích xuất trực tiếp từ các Component Sets (Smart Animate) trong Figma:

| Component / Khu vực                              | Trigger                          | Hiệu ứng chuẩn hóa (CSS / Motion)                                                         | Timing                       |
| :----------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------- | :--------------------------- |
| **`Button` (`primary`, `outline-*`)**            | Hover                            | Đảo màu nền/chữ đúng như Variant2 trong Figma; press `scale(0.98)`                        | `200ms var(--ease-standard)` |
| **`SiteNavbar` Mega-menu**                       | Hover / Click                    | Fade-in + trượt nhẹ `translateY(-6px → 0)`                                                | `220ms var(--ease-standard)` |
| **`03 • Danh mục` (Home)**                       | Hover từng hàng / sản phẩm       | Sản phẩm nổi lên (`translateY(-8px) scale(1.04)`), làm sáng dòng danh mục đang chọn       | `300ms var(--ease-standard)` |
| **`05 • Sản phẩm bán chạy`**                     | Hover Card                       | Ảnh sản phẩm phóng nhẹ `scale(1.05)`, card nâng bóng nhẹ                                  | `280ms var(--ease-standard)` |
| **`08 • Phản hồi` Carousel**                     | Click nút mũi tên                | Slide chuyển ngang mượt + fade nội dung giữa 3 đánh giá                                   | `400ms var(--ease-standard)` |
| **`12 • Báo chí` Slider**                        | Click chấm phân trang / Autoplay | Cross-fade quote giữa 7 đầu báo + dot indicator chuyển màu `#F9CC26`                      | `350ms ease`                 |
| **`NeedPosterCard` (Sản phẩm)**                  | Hover                            | Overlay tối/xanh mờ hiện ra kèm tiêu đề danh mục fade-in                                  | `300ms var(--ease-standard)` |
| **`BlogCategoryCard` & `ArticleCard`**           | Hover                            | Phủ gradient mềm + ảnh zoom `1.04` + mũi tên `Xem thêm →` dịch phải `4px`                 | `260ms var(--ease-standard)` |
| **`FermentationTimeline`**                       | Click mốc `01/30/60/90`          | Chuyển số ngày, thanh tiến trình fill xanh `#4E7A33`, đổi nội dung minh họa               | `400ms var(--ease-standard)` |
| **`ProductFilterOverlay` & `OrderSuccessModal`** | Open / Close                     | Backdrop fade + Panel scale `0.96 → 1` (Desktop) hoặc slide-up bottom sheet (Mobile)      | `240ms var(--ease-standard)` |
| **Scroll Reveal (Toàn site)**                    | Vào viewport                     | Fade-up nhẹ `opacity: 0 → 1`, `translateY(20px → 0)` (tôn trọng `prefers-reduced-motion`) | `450ms var(--ease-standard)` |

---

## 6. Design Audit Notes (Các điểm đã chuẩn hóa từ Figma)

Trong quá trình quét toàn bộ 3 Page Figma, phát hiện một số điểm chưa đồng nhất giữa các màn hình. Khi code, **áp dụng chuẩn đã gộp trong tài liệu này** thay vì chép nguyên sai lệch:

1. **Gộp các mã màu bị lệch nhẹ:**
   - Xanh lá: `#4E7A33` (363 lần) và `#43733B` (26 lần) → **Dùng thống nhất `--color-brand-green` (`#4E7A33`)**.
   - Nâu đậm: `#552C2D` (1910 lần) và `#502F30` (47 lần) → **Dùng thống nhất `--color-brand-brown` (`#552C2D`)**.
   - Vàng nhạt: `#FFF8DB` (75 lần) và `#FFF9DB` (129 lần) → **Dùng thống nhất `--color-brand-yellow-soft` (`#FFF8DB`)**.
   - Vàng đậm: `#F9CC26` (591 lần), `#FFCF33` (88 lần), `#F3C333` (5 lần) → **Dùng thống nhất `--color-brand-yellow` (`#F9CC26`)** cho cả Footer trên mọi trang.
   - Đen thuần `#000000` (1487 lần, chủ yếu ở PDP & Blog) → **Chuyển sang `--color-text-strong` (`#1F2E1A`)** hoặc `--color-brand-brown` (`#552C2D`) để giữ cảm giác tự nhiên, dễ đọc hơn.
2. **Thống nhất `SiteFooter`:** Trang Home dùng Footer nền `#F9CC26` (900px), trang Sản phẩm/Liên hệ dùng `#FFCF33` (900px), trang Bài viết dùng `#FFCF33` (820px, bố cục cột khác một chút) → **Dùng 1 component `SiteFooter` duy nhất** theo bản chuẩn của `13 • Footer`.
3. **Lỗi copy/paste nội dung trong Figma cần sửa khi code:**
   - **Review Card #1 trên Home (`292:2068`):** Giá đang bị đảo ngược (`118.000đ` màu đỏ, `98.000đ` gạch ngang) → sửa lại đúng là **`98.000đ`** (giá sale đỏ) / ~~`118.000đ`~~ (giá gốc gạch ngang).
   - **Form `ĐĂNG KÝ` (`807:1214`):** Nút submit bị ghi nhầm là `LIÊN HỆ` → sửa thành **`ĐĂNG KÝ`**.
   - **Danh mục `Vệ sinh hàng ngày`:** Có nơi viết `hàng ngày`, có nơi `hằng ngày` → thống nhất dùng **`Vệ sinh hàng ngày`**.
   - **Product Card ngang (`93:950`):** Tag danh mục đang bị chồng nhiều fill (`#F9CC26`, `#9D9D9D`, `#FFFFFF`) trong Figma → chuẩn hóa thành 1 fill nền `--color-brand-yellow` (hoặc `--color-brand-green-tint` chữ xanh `#4E7A33` để đảm bảo độ tương phản WCAG AA).
4. **Chuẩn hóa độ tương phản (Accessibility):**
   - Chữ trắng `#FFFFFF` trên nền vàng `#F9CC26` (Announcement Bar, nút `MUA NGAY`, Footer) có contrast hơi thấp ở cỡ chữ nhỏ → trên web nên giữ font-weight `Bold/ExtraBold` và cân nhắc dùng text `--color-brand-brown` (`#552C2D`) cho các dòng link/pháp lý nhỏ ở Footer nếu cần đạt chuẩn WCAG AA.
5. **Tách Figma Variables thiếu:** File Figma hiện chỉ có 1 collection `Color pallete` (8 màu) và chưa tạo Paint/Text/Effect Styles. Tài liệu `design.md` này đã bổ sung đầy đủ hệ thống Typography, Spacing, Radius, Shadow và Component Specs để có thể triển khai ngay vào CSS/Tailwind.

---

## 7. Hướng dẫn tích hợp, UI Blueprint & Quy tắc sử dụng

### 7.1. Đường dẫn UI Blueprint & Mã nguồn Design System

| Thành phần                | Đường dẫn / URL                                                  | Ghi chú                                                                                              |
| :------------------------ | :--------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------- |
| **UI Blueprint (Local)**  | `http://localhost:3001/dev/blueprint`                            | Khởi chạy bằng `npm run dev` hoặc `npm run dev:admin`. Hiển thị đầy đủ Design Tokens & 23 components |
| **Route Blueprint**       | `apps/admin/src/app/dev/blueprint/page.tsx`                      | Route ẩn (`robots: noindex, nofollow`), không gắn link từ sidebar Admin                              |
| **Showcase Component**    | `apps/admin/src/features/blueprint/blueprint-showcase.tsx`       | Chứa toàn bộ mẫu tương tác cho 0. Design Tokens và 4 nhóm component (#1–#23)                         |
| **Design Tokens (CSS)**   | `packages/ui/src/tokens.css` (`@taxonomy/ui/tokens.css`)         | Single Source of Truth cho màu, font, spacing, radius, shadow, motion và `.fuwa-scope`               |
| **Components Entrypoint** | `packages/ui/src/index.ts` (`@taxonomy/ui`)                      | Export 23 common components + helper `cn`, `formatVnd` và các kiểu TypeScript                        |
| **Thư mục Components**    | `packages/ui/src/components/{layout,controls,cards,widgets}/`    | Phân nhóm đúng theo Mục 3.1 – 3.4 của tài liệu này                                                   |
| **Cache Figma Offline**   | `docs/figma/figma-pages.json`, `docs/figma/figma-variables.json` | Đồng bộ lại từ Figma bằng skill `.agents/skills/refresh-ui/SKILL.md`                                 |

> **Lưu ý phân quyền Blueprint:** Trên môi trường production (`NODE_ENV !== 'development'`), `/dev/blueprint` bắt buộc đăng nhập Admin với quyền `permissions.readOrders`. Ở local `development`, nhánh dev hiện đang tạm bỏ qua bước đăng nhập để review UI nhanh (có `TODO` gỡ lại sau khi chốt review).

---

### 7.2. Quy tắc sử dụng Design Tokens

1. **Một nguồn chuẩn duy nhất:** Mọi giá trị màu, radius, shadow, spacing và motion của giao diện FUWA3E phải khai báo tại `packages/ui/src/tokens.css` và import qua `@taxonomy/ui/tokens.css`. Không khai báo trùng lặp biến `:root` trong từng app.
2. **Cách nạp trong app dùng Tailwind CSS v4:**
   - Trong `globals.css` của app (đã cấu hình sẵn ở `apps/admin/src/app/globals.css`; cần bổ sung tương tự cho `apps/web/src/app/globals.css` khi chuyển Web sang Design System mới):

     ```css
     @import 'tailwindcss';
     @import '@taxonomy/ui/tokens.css';
     @source '../../../../packages/ui/src';
     ```

   - Đảm bảo `next.config.ts` có `transpilePackages: ['@taxonomy/shared', '@taxonomy/ui']` (đã bật sẵn ở cả `apps/web` và `apps/admin`).
3. **Bọc vùng giao diện bằng `.fuwa-scope`:** Đặt class `.fuwa-scope` ở container gốc của khu vực dùng FUWA3E UI để áp dụng thống nhất `--font-sans`, màu chữ/nền mặc định, ring `:focus-visible` màu xanh thương hiệu và hỗ trợ `prefers-reduced-motion` mà không làm ảnh hưởng tới CSS của các trang quản trị Admin.
4. **Nạp font chuẩn:** Khi tích hợp vào `apps/web/src/app/layout.tsx`, nạp `Montserrat` với biến `--font-fuwa-sans` và `Be Vietnam Pro` với biến `--font-fuwa-nav` (qua `next/font/google`) để khớp với fallback trong `tokens.css`.
5. **Không hardcode giá trị rời rạc:**
   - Dùng CSS variables qua Tailwind arbitrary values (`bg-[var(--color-brand-yellow)]`, `text-[var(--color-brand-brown)]`, `border-[var(--color-border-subtle)]`, `rounded-[var(--radius-pill)]`, `shadow-[var(--shadow-card)]`) hoặc inline style với biến cho gradient (`backgroundImage: 'var(--gradient-cta-promo)'`).
   - Tuyệt đối không chép các mã màu lệch từ Figma (`#000000`, `#43733B`, `#502F30`, `#FFF9DB`, `#FFCF33`) — luôn dùng token chuẩn đã gộp tại Mục 2 & Mục 6.
   - Khi thực sự phát sinh token mới từ thiết kế được duyệt, thêm vào `packages/ui/src/tokens.css` trước, cập nhật Mục 2 của `docs/design.md` và bổ sung vào mục `0. Design Tokens` của `/dev/blueprint`.

---

### 7.3. Quy tắc sử dụng & mở rộng Components

1. **Phân tách rõ giữa hai ứng dụng:**
   - **`apps/web` (Storefront khách hàng):** Luôn kiểm tra và tái sử dụng 23 common components trong `@taxonomy/ui` trước khi viết mới. Không tự viết lại nút, thẻ sản phẩm, input, bộ lọc, modal, navbar hay footer đã có trong `@taxonomy/ui`.
   - **`apps/admin` (Cổng quản trị):** Các màn hình nghiệp vụ (`(dashboard)`, `login`) tiếp tục dùng `shadcn/ui` tại `apps/admin/src/components/ui/*` và token trung tính trong `apps/admin/src/app/globals.css`. Không đưa component hoặc token FUWA3E vào giao diện quản trị (ngoại trừ route preview `/dev/blueprint`).
2. **Lưu ý tên export tránh trùng với `shadcn/ui`:**
   - Mục 3.2 #6 (`Button`) được export với tên **`FuwaButton`** (`FuwaButtonProps`, `FuwaButtonVariant`, `FuwaButtonSize`).
   - Mục 3.2 #8 (`Checkbox`) được export với tên **`FuwaCheckbox`** (`FuwaCheckboxProps`).
   - Các component còn lại giữ đúng tên theo Mục 3 (`AnnouncementBar`, `SiteNavbar`, `SubNavBar`, `SiteFooter`, `Breadcrumb`, `Pagination`, `SectionHeading`, `PillInput`, `PillTextarea`, `SearchInput`, `QuantityStepper`, `VariantChip`, `PriceDisplay`, `RatingStars`, `ProductCard`, `ComboDealCard`, `CustomerReviewCard`, `ReviewCarousel`, `ArticleCard`, `BlogCategoryCard`, `NeedPosterCard`, `UspBadgeCard`, `PromoCouponBanner`, `CartItemRow`, `ProductFilterOverlay`, `ProductInfoTabBar`, `CountdownTimer`, `FermentationTimeline`, `PressQuoteSlider`, `OrderSuccessModal`, `ArticleTableOfContents`).
3. **Vị trí đặt component mới:**
   - **Thuộc Design System / tái sử dụng trên nhiều màn hình:** Đặt trong `packages/ui/src/components/{layout,controls,cards,widgets}/` và export qua `packages/ui/src/index.ts`.
   - **Đặc thù cho một màn hình hoặc luồng nghiệp vụ riêng của Web** (vd: form gắn Server Action, truy vấn dữ liệu cụ thể): Đặt tại `apps/web/src/features/<feature>/` hoặc `apps/web/src/components/`, đồng thời vẫn lắp ghép từ các component/token của `@taxonomy/ui`.
4. **Ràng buộc kiến trúc cho `packages/ui`:**
   - Giữ component thuần trình bày (stateless hoặc controlled qua props/callback). Không gọi Supabase, không fetch API, không đọc biến môi trường và không import từ `apps/*`.
   - Hỗ trợ prop `className` (gộp qua `cn` của `@taxonomy/ui`) cho các tinh chỉnh layout cục bộ (margin, grid span, width), không ghi đè phá vỡ hệ variant/token chuẩn.
   - Mặc định ưu tiên Server Component; chỉ gắn `'use client'` khi component có state, event handler hoặc hiệu ứng trình duyệt.
   - Tuân thủ responsive tại Mục 1.2 (Flexbox/CSS Grid, không khóa cứng `width: 1920px` hay `position: absolute` theo artboard Figma) và accessibility (nhãn `aria-label`, trạng thái `focus-visible`, `prefers-reduced-motion`).
5. **Checklist khi thêm hoặc sửa Component / Token:**
   - Cập nhật mã nguồn trong `packages/ui/src/` và export đầy đủ type/component trong `packages/ui/src/index.ts`.
   - Cập nhật đặc tả tương ứng trong `docs/design.md`.
   - Bổ sung hoặc cập nhật mẫu trực quan trong `apps/admin/src/features/blueprint/blueprint-showcase.tsx` để kiểm tra tại `http://localhost:3001/dev/blueprint`.
   - Chạy kiểm tra định dạng, lint, typecheck và build (`npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run build`).
