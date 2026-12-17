# FUWA3E — Tài Liệu Luồng Hoạt Động Toàn Dự Án (`flow.md`)

- **Cập nhật:** 2026-12-17
- **Phạm vi giai đoạn 1:** Storefront khách hàng (`apps/web`) — dựng hoàn chỉnh UI & nghiệp vụ client trên lớp dữ liệu chuẩn hóa tách rời (sẵn sàng nối Supabase ở giai đoạn sau).
- **Phạm vi giai đoạn 2:** Mở rộng cổng quản trị (`apps/admin`) và kết nối dữ liệu thực Supabase Cloud.
- **Nguồn đối chiếu:**
  - Figma `ANIMATION WEBSITE` (`docs/figma/figma-pages.json` — 3 Figma pages, 90 màn hình ~1920px → 18 mẫu trang chuẩn).
  - Component điều hướng & Prototype Interactions (`docs/figma/details/navigation-and-interactions.json`).
  - Kho ảnh gốc Google Drive `DELIVER` (`docs/figma/gdrive-deliver-manifest.json` — 224 ảnh).
  - Design System & 23 Common Components (`docs/design.md`, `packages/ui/src/`).

---

## 1. Bản đồ kiến trúc & điều hướng tổng thể (Sitemap & Mega Menu)

### 1.1. Thanh thông báo & Header cố định (`AnnouncementBar` + `SiteNavbar`)

- **Announcement Bar (Slider `<` `>` xoay vòng 3 thông điệp):**
  1. `Miễn phí vận chuyển với đơn hàng 1,500,000đ`
  2. `Đăng kí tài khoản để nhận ngay voucher 5% cho đơn hàng đầu tiên`
  3. `Cảnh giác lừa đảo, chỉ thanh toán khi trực tiếp nhận hàng`
- **Logo `FUWA3E` (trái):** Click quay về Trang chủ (`/`).
- **5 mục điều hướng chính (đúng thứ tự chốt trên Figma `300:439`):**
  1. **Sản phẩm** (`/san-pham`) — _Hover mở Mega Menu 3 cột (14 sản phẩm):_
     - **VỆ SINH NHÀ CỬA:** Nước lau sàn · Lau đa năng · Nước lau bàn thờ · Vệ sinh nhà tắm & toilet
     - **VỆ SINH NHÀ BẾP:** Nước rửa chén · Gel rửa chén cho máy · Muối rửa chén cho máy · Nước hỗ trợ xả & làm bóng · Nước ngâm rửa thực phẩm
     - **VỆ SINH HÀNG NGÀY:** Nước rửa tay · Nước rửa tay dạng bọt · Nước giặt đồ lót · Nước giặt hương cam · Nước giặt hương bạc hà
     - _(Link chân menu / click trực tiếp)_: Xem tất cả sản phẩm (`/san-pham/tat-ca`)
  2. **Về FUWA3E** (`/ve-fuwa3e/cau-chuyen`) — _Hover mở Mega Menu 3 cột (7 trang, khớp 100% Figma):_
     - **THƯƠNG HIỆU:** Câu chuyện thương hiệu · Tầm nhìn - Sứ mệnh - Giá trị cốt lõi · Lịch sử phát triển
     - **SỨC MẠNH CỦA ENZYMES:** Cách thức hoạt động của enzymes (`/eco-enzyme/khoi-nguon`) · Quy trình lên men (`/eco-enzyme/quy-trinh`)
     - **CHỨNG NHẬN VÀ GIẢI THƯỞNG:** Chứng nhận · Giải thưởng
  3. **Special Offers** (`/special-offers`) — _Click thẳng, không có dropdown._
  4. **Bài viết** (`/bai-viet`) — _Hover mở Mega Menu 3 cột:_
     - **Cẩm nang sản phẩm tẩy rửa:** Sản phẩm tẩy rửa · Đánh giá an toàn
     - **Mẹo vệ sinh nhà cửa:** Mẹo vệ sinh nhà bếp · Mẹo dọn dẹp nhà cửa · Mẹo giặt giũ và chăm sóc quần áo
     - **TIN TỨC - SỰ KIỆN** · _(và Tất cả bài viết)_
  5. **Liên hệ** (`/lien-he`) — _Hover mở Mega Menu 1 cột (5 trang):_
     - Hỏi đáp · Hướng dẫn mua hàng · Chính sách bán hàng · Chính sách giải quyết khiếu nại · Liên hệ chúng tôi
- **Cụm công cụ bên phải Header:**
  - **Icon Tài khoản:** Mở `/tai-khoan` (nếu đã đăng nhập: hiển thị tên/menu nhỏ gồm Thông tin tài khoản & Đăng xuất).
  - **Icon Giỏ hàng:** Hiển thị badge tổng số lượng item trong giỏ → click mở `/gio-hang`.

### 1.2. Sơ đồ tổng quan 5 nhánh Website

```mermaid
flowchart TD
    Home["/ Trang chủ (Home)"]

    Home --> NavSP["Sản phẩm (/san-pham)"]
    Home --> NavSO["Special Offers (/special-offers)"]
    Home --> NavAbout["Về FUWA3E"]
    Home --> NavBlog["Bài viết (/bai-viet)"]
    Home --> NavContact["Liên hệ (/lien-he)"]
    Home --> Cart["Giỏ hàng (/gio-hang)"]
    Home --> Account["Tài khoản (/tai-khoan)"]

    NavSP --> AllSP["Tất cả sản phẩm (/san-pham/tat-ca)"]
    NavSP --> CatSP["Danh mục (/san-pham/[category])"]
    AllSP --> Filter["Bộ lọc Overlay (7 công dụng × 4 giá)"]
    Filter --> AllSP
    AllSP --> PDP["Chi tiết 14 SP (/san-pham/[slug])"]
    CatSP --> PDP

    NavSO --> PDP
    NavSO --> Cart
    PDP --> Cart

    Cart --> AuthGuard{"Đã đăng nhập?"}
    AuthGuard -- "Chưa" --> Account
    Account -- "Đăng nhập / Đăng ký xong (returnUrl=/dat-hang)" --> Checkout["Đặt hàng (/dat-hang)"]
    AuthGuard -- "Rồi" --> Checkout
    Checkout --> Success["OrderSuccessModal (Đặt hàng thành công)"]
    Success --> Home

    NavAbout --> Story["Story / Mission / History"]
    NavAbout --> Enzyme["Eco-enzyme (Khởi nguồn / Quy trình 01-90 ngày)"]
    NavAbout --> Cert["Chứng nhận (5) & Giải thưởng (9)"]

    NavBlog --> BlogList["Tất cả (01-04) / Cẩm nang / Mẹo vặt / Tin tức"]
    BlogList --> BlogDetail["Chi tiết 32 bài viết (/bai-viet/[slug])"]

    NavContact --> Support["Liên hệ / Hỏi đáp / Hướng dẫn / Chính sách"]
```

---

## 2. Bảng Route chuẩn (18 mẫu màn hình)

|  #  | Route                                       | Nhóm       | Ghi chú tương tác chính                                                                                                                                              |
| :-: | :------------------------------------------ | :--------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  1  | `/`                                         | Home       | 13 sections: Hero, Danh mục 3 hàng hover, Cam kết, SP bán chạy, Eco-enzymes, Chứng nhận, ReviewCarousel, Deal HOT + Countdown, Hành trình, Tin tức, PressQuoteSlider |
|  2  | `/ve-fuwa3e/cau-chuyen`                     | Về FUWA3E  | `SubNavBar` Thương hiệu (3 tab)                                                                                                                                      |
|  3  | `/ve-fuwa3e/tam-nhin`                       | Về FUWA3E  | 3 khối Tầm nhìn / Sứ mệnh / Giá trị cốt lõi                                                                                                                          |
|  4  | `/ve-fuwa3e/lich-su`                        | Về FUWA3E  | Timeline mốc 2019 → 2026                                                                                                                                             |
|  5  | `/ve-fuwa3e/chung-nhan`                     | Về FUWA3E  | Anchor `SubNavBar` nhảy mượt tới 5 chứng nhận                                                                                                                        |
|  6  | `/ve-fuwa3e/giai-thuong`                    | Về FUWA3E  | Anchor `SubNavBar` nhảy mượt tới 9 giải thưởng                                                                                                                       |
|  7  | `/eco-enzyme/khoi-nguon`                    | Eco-enzyme | Cơ chế enzyme + SP bán chạy                                                                                                                                          |
|  8  | `/eco-enzyme/quy-trinh`                     | Eco-enzyme | Widget `FermentationTimeline` 01 / 30 / 60 / 90 ngày                                                                                                                 |
|  9  | `/special-offers`                           | Khuyến mãi | Banner slider + `CountdownTimer` + 2 `ComboDealCard` + 3 `PromoCouponBanner`                                                                                         |
| 10  | `/san-pham`                                 | Sản phẩm   | Landing 3 `NeedPosterCard` + Deal Hot (scroll anchor) + SP bán chạy                                                                                                  |
| 11  | `/san-pham/tat-ca` & `/san-pham/[category]` | Sản phẩm   | `SubNavBar` 4 tab + `ProductFilterOverlay` + Query params `?func=...&price=...` + Tag chip `×` reset                                                                 |
| 12  | `/san-pham/[slug]`                          | Sản phẩm   | 14 sản phẩm: Gallery + chọn Dung tích/Mùi hương + `QuantityStepper` + `Thêm vào giỏ` / `Mua ngay` + 4 `UspBadgeCard` + `ProductInfoTabBar` 5 tab                     |
| 13  | `/gio-hang`                                 | Checkout   | `CartItemRow` + Checkbox chọn mua + Tăng/giảm SL + Xóa + Thanh tổng tiền sticky                                                                                      |
| 14  | `/dat-hang`                                 | Checkout   | **Bắt buộc đăng nhập** + Form nhận hàng + Mã giảm giá + Tóm tắt đơn + `OrderSuccessModal`                                                                            |
| 15  | `/tai-khoan`                                | Tài khoản  | 2 cột song song `ĐĂNG NHẬP` & `ĐĂNG KÝ` + hỗ trợ `?redirect=/dat-hang`                                                                                               |
| 16  | `/lien-he` & `/chinh-sach/[slug]`           | Hỗ trợ     | `SubNavBar` 5 tab: Liên hệ (form), Hỏi đáp, Hướng dẫn mua hàng, Chính sách bán hàng, Chính sách giải quyết khiếu nại                                                 |
| 17  | `/bai-viet` & `/bai-viet/[category]`        | Bài viết   | Hub (bài nổi bật + 4 `BlogCategoryCard`) & Danh sách (`SubNavBar` + `SearchInput` + Grid 3 cột + `Pagination` 1–4)                                                   |
| 18  | `/bai-viet/[slug]`                          | Bài viết   | `Breadcrumb` + Nội dung bài + `ArticleTableOfContents` (sticky smooth scroll) + Bài viết liên quan                                                                   |

---

## 3. Chi tiết các luồng nghiệp vụ trọng yếu

### 3.1. Luồng duyệt & lọc Sản phẩm (`/san-pham` → `/san-pham/[slug]`)

```mermaid
sequenceDiagram
    actor User as Khách hàng
    participant Nav as Mega Menu / SubNavBar
    participant List as Danh sách SP (/san-pham/tat-ca)
    participant Filter as ProductFilterOverlay
    participant PDP as Chi tiết SP (/san-pham/[slug])

    User->>Nav: Chọn danh mục hoặc "Tất cả sản phẩm"
    Nav->>List: Điều hướng tới /san-pham/[category] hoặc /san-pham/tat-ca
    User->>List: Bấm nút "Bộ lọc"
    List->>Filter: Mở Overlay (7 công dụng FNC-01..07 × 4 khoảng giá PRC-01..04)
    User->>Filter: Chọn điều kiện lọc → Bấm "Áp dụng bộ lọc"
    Filter->>List: Cập nhật URL (?func=FNC-01&price=PRC-02), hiển thị chip lọc & đếm số SP
    User->>List: Bấm dấu "×" trên chip lọc (hoặc "Xóa tất cả")
    List->>List: Reset về toàn bộ 14 sản phẩm
    User->>List: Bấm "Xem thông tin" / ảnh / tên sản phẩm
    List->>PDP: Điều hướng tới /san-pham/[slug]
```

**Quy tắc bộ lọc (theo thiết kế Figma `983:*`):**

- **Nhóm Công dụng (7 mã):**
  - _Vệ sinh nhà cửa:_ `FNC-01` (Lau sàn & bề mặt), `FNC-02` (Vệ sinh nhà tắm)
  - _Vệ sinh nhà bếp:_ `FNC-03` (Rửa chén thủ công), `FNC-04` (Dùng cho máy rửa chén), `FNC-05` (Rửa thực phẩm)
  - _Vệ sinh hàng ngày:_ `FNC-06` (Giặt giũ), `FNC-07` (Vệ sinh cá nhân)
- **Nhóm Khoảng giá (4 mã — tính theo giá thấp nhất của biến thể đang bán):**
  - `PRC-01` (< 50.000đ) · `PRC-02` (50.000đ – < 100.000đ) · `PRC-03` (100.000đ – < 150.000đ) · `PRC-04` (≥ 150.000đ)
- Hỗ trợ chọn đơn lẻ (khớp prototype Figma) và mở rộng chọn kết hợp Công dụng + Khoảng giá.

### 3.2. Luồng Chi tiết Sản phẩm → Giỏ hàng → Đăng nhập (bắt buộc) → Đặt hàng

```mermaid
flowchart LR
    PDP["Chi tiết SP / Combo Deal"] -->|"Chọn biến thể + SL → Thêm vào giỏ"| CartState["CartContext (localStorage)"]
    PDP -->|"Bấm Mua ngay"| DirectCheck{"Đã đăng nhập?"}
    CartState --> CartPage["/gio-hang (Chọn checkbox các SP muốn mua)"]
    CartPage -->|"Bấm MUA HÀNG"| AuthCheck{"Đã đăng nhập?"}

    DirectCheck -- "Chưa" --> Login["/tai-khoan?redirect=/dat-hang"]
    AuthCheck -- "Chưa" --> Login
    Login -->|"Đăng nhập / Đăng ký thành công"| Checkout["/dat-hang"]

    DirectCheck -- "Rồi" --> Checkout
    AuthCheck -- "Rồi" --> Checkout

    Checkout -->|"Nhập địa chỉ + SĐT + Mã giảm giá → ĐẶT HÀNG"| Submit["OrderService.createOrder()"]
    Submit -->|"Thành công"| ClearCart["Xóa các item đã đặt khỏi giỏ"]
    ClearCart --> Modal["OrderSuccessModal"]
    Modal -->|"Quay về trang chủ"| Home["/"]
```

**Quy tắc nghiệp vụ đã chốt:**

1. **Giỏ hàng (`CartContext`):**
   - Khách **chưa đăng nhập** vẫn xem sản phẩm, chọn biến thể và thêm vào giỏ hàng bình thường (lưu `localStorage`).
   - Tại `/gio-hang`, người dùng tick checkbox chọn sản phẩm muốn thanh toán; chỉ các item được chọn mới cộng vào `TỔNG CỘNG` và chuyển sang `/dat-hang`.
2. **Bắt buộc đăng nhập trước khi đặt hàng (`AuthGuard`):**
   - Khi bấm `MUA HÀNG` (từ `/gio-hang`) hoặc `MUA NGAY` (từ PDP / Special Offers) hoặc truy cập trực tiếp `/dat-hang` mà chưa có phiên đăng nhập → tự động chuyển sang `/tai-khoan?redirect=/dat-hang`.
   - Ngay khi đăng nhập hoặc đăng ký thành công trên `/tai-khoan`, giữ nguyên giỏ hàng đang có và tự động chuyển về `/dat-hang`.
   - Nếu vào `/dat-hang` khi không có item nào được chọn → nhắc và điều hướng về `/gio-hang`.
3. **Đặt hàng & xác nhận:**
   - Giai đoạn 1: `OrderService.createOrder()` validate dữ liệu, lưu đơn hàng vào lớp mock/local history (sẵn interface để trỏ sang Supabase RPC ở giai đoạn 2), xóa các item đã thanh toán khỏi giỏ và bật `OrderSuccessModal`.

### 3.3. Luồng Bài viết & Mục lục (`/bai-viet`)

- **Hub `/bai-viet`:** Hiển thị khối _Bài viết nổi bật_ (1 bài lớn bên trái + 3 bài mới nhất bên phải) và 4 `BlogCategoryCard` dẫn tới:
  - `/bai-viet/tat-ca` (Tất cả 32 bài, phân trang 4 trang `page=1..4`)
  - `/bai-viet/cam-nang` (2 nhánh con: _Sản phẩm tẩy rửa_ 6 bài + _Đánh giá an toàn_ 6 bài)
  - `/bai-viet/meo-vat` (3 nhánh con: _Mẹo vệ sinh nhà bếp_ 6 bài + _Mẹo dọn dẹp nhà cửa_ 6 bài + _Mẹo giặt giũ_ 6 bài)
  - `/bai-viet/tin-tuc` (2 bài _Tin tức - Sự kiện_)
- **Tìm kiếm & Phân trang:** `SearchInput` lọc theo tiêu đề/chuyên mục/tóm tắt; `Pagination` cập nhật `?page=N` và cuộn lên đầu danh sách.
- **Chi tiết bài viết (`/bai-viet/[slug]`):**
  - `Breadcrumb` bấm quay về chuyên mục cha.
  - `ArticleTableOfContents` (sticky bên phải trên desktop, thu gọn đầu bài trên mobile) tự động sinh từ danh sách heading (`H2`/`H3`) của bài, click cuộn mượt (`scroll-behavior: smooth`) tới từng mục và highlight mục đang đọc.

---

## 4. Kiến trúc Tầng Dữ liệu (Sẵn sàng nối Supabase không sửa UI)

```mermaid
flowchart TB
    UI["Pages & Features (apps/web/src/app & features)"]
    UI --> Service["Data Repository Layer (apps/web/src/data/repositories/*)"]
    Service --> Mock["Phase 1: Static / LocalAdapter (data/*.ts + localStorage)"]
    Service -.-> Supa["Phase 2: SupabaseAdapter (Postgres + Auth + Storage + RPC)"]
```

- Mọi trang trong `apps/web` **chỉ gọi qua hàm của Repository Layer** (`getProducts`, `getProductBySlug`, `filterProducts`, `getPromotions`, `getArticles`, `getArticleBySlug`, `authService`, `orderService`).
- Không hardcode dữ liệu trực tiếp trong JSX của page — giúp chuyển sang Supabase Cloud ở giai đoạn 2 mà không phải sửa lại UI.
- Các quy tắc Design System & Accessibility (màu chuẩn hóa, nút `ĐĂNG KÝ` sửa từ lỗi `LIÊN HỆ`, giá sale Review Card #1 sửa thành `98.000đ / 118.000đ`, đặt tên thống nhất `Vệ sinh hàng ngày`) áp dụng đúng theo Mục 6 của [design.md](./design.md).
