# Kiểm thử giỏ hàng, đơn COD và nguồn truy cập

## Cách chạy lại

- Chạy `npm test -- --reporter=verbose` để xem từng bài Vitest. Kiểm tra thêm bằng `npm run typecheck`, `npm run lint` và `npm run build`.
- Dùng cơ sở dữ liệu **trống, dùng một lần**, đã áp dụng các migration 100–1100 và có vai trò Supabase. Chạy [checkout_attribution.sql](../supabase/tests/checkout_attribution.sql) và [commerce_matrix.sql](../supabase/tests/commerce_matrix.sql) với quyền tạo dữ liệu thử. Cả hai tự rollback. Không chạy trên Cloud. Lần kiểm tra này dùng PGlite, mô phỏng auth và storage, thực thi các hàm SQL của dự án.
- Phép thử Live dùng bản đang phát hành trước bản sửa cục bộ. Tách riêng một phiên trình duyệt, ghi mốc số liệu và đánh dấu đơn nội bộ không giao hàng, không thu tiền. Dọn theo đúng ID của phiên, khách và sản phẩm. Kiểm tra lại cả URL và số liệu.

## Đối chiếu Web → Admin trên Live trước migration 1200

| Mã  | Thao tác                                                  | Kết quả quan sát                                                                                                              |
| --- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| L01 | Mở từ chiến dịch survey, thêm A 250 ml, A 500 ml và B 1 L | 2 sản phẩm, 3 biến thể, 45.000đ                                                                                               |
| L02 | Bỏ chọn A 500 ml, chọn lại                                | 30.000đ rồi 45.000đ                                                                                                           |
| L03 | Mua khi chưa đăng nhập, đăng nhập khách QA                | Trở lại checkout với đủ 3 dòng                                                                                                |
| L04 | Áp dụng mã sai                                            | Có cảnh báo, giữ 45.000đ                                                                                                      |
| L05 | Nhập fuwa10 viết thường có khoảng trắng                   | Giảm 4.500đ, còn 40.500đ                                                                                                      |
| L06 | Đặt COD một lần, về trang chủ                             | 1 mã đơn, 3 đơn vị, giỏ về 0                                                                                                  |
| L07 | Đối chiếu Admin và Supabase                               | 1 đơn, 3 dòng, đúng từng giá và voucher                                                                                       |
| L08 | Xem báo cáo sản phẩm                                      | A và B mỗi loại 1 xem, 1 mở, 1 gửi                                                                                            |
| L09 | Xem báo cáo nguồn                                         | Khảo sát có 1 phiên, 1 người, 2 xem, 1 gửi, 50%                                                                               |
| L10 | Kiểm tra liên kết                                         | 2 mã sản phẩm, 1 lượt mở, 1 bắt đầu, 1 gửi cùng form_attempt_id                                                               |
| L11 | Đăng xuất, ẩn, dọn dữ liệu                                | Xóa 2 sản phẩm, 3 biến thể, khách, đơn, lượt mở và 8 sự kiện. Cả hai URL trả 404. Còn 0 đơn, 0 lượt mở và 5 sự kiện như trước |

## Kỳ vọng từ migration 1200

- Hai tab cùng trình duyệt trong 30 phút hoạt động dùng chung phiên và nguồn đầu tiên. Một khách xem A hai lần, B một lần rồi mua cả hai có 3 lượt xem, 2 lượt xem duy nhất, 1 phiên mua và chuyển đổi 100% ở nguồn đó.
- Thêm biến thể, đổi sản phẩm, tải lại checkout và mở checkout ở tab khác giữ nguyên mã hành trình. Sau khi đặt thành công, đơn kế tiếp dùng mã mới.
- Trong ma trận SQL, 35 đơn tương ứng 5 phiên có đơn. Sản phẩm A có 15 lượt xem trong 5 phiên. Sản phẩm B được mua mà không có lượt xem nên tỷ lệ theo phiên xem để trống.

## Ma trận SQL

A1 là hai đơn vị giá 10.000đ, A2 là một đơn vị giá 15.000đ cùng sản phẩm A. B1 là một đơn vị giá 20.000đ của B. Mỗi dòng được thử trên cả năm nguồn. Mỗi yêu cầu được gửi lại cùng khóa và phải trả cùng mã đơn. Mỗi lượt mở trùng phải bị từ chối.

| Tổ hợp       |   Tổng | Sản phẩm tính vào đơn | direct | social | survey | referral | other |
| ------------ | -----: | --------------------- | ------ | ------ | ------ | -------- | ----- |
| A1           | 20.000 | A                     | Đạt    | Đạt    | Đạt    | Đạt      | Đạt   |
| A2           | 15.000 | A                     | Đạt    | Đạt    | Đạt    | Đạt      | Đạt   |
| A1 + A2      | 35.000 | A                     | Đạt    | Đạt    | Đạt    | Đạt      | Đạt   |
| B1           | 20.000 | B                     | Đạt    | Đạt    | Đạt    | Đạt      | Đạt   |
| A1 + B1      | 40.000 | A, B                  | Đạt    | Đạt    | Đạt    | Đạt      | Đạt   |
| A2 + B1      | 35.000 | A, B                  | Đạt    | Đạt    | Đạt    | Đạt      | Đạt   |
| A1 + A2 + B1 | 55.000 | A, B                  | Đạt    | Đạt    | Đạt    | Đạt      | Đạt   |

Kết quả gồm 1 khách, 5 phiên, 7 đơn mỗi nguồn, tổng 35 đơn và 35 sự kiện gửi. A xuất hiện trong 30 đơn, B trong 20 đơn. Tổng theo sản phẩm có thể lớn hơn tổng đơn. Không có đơn lẫn sang ngày trước hoặc scope live. Lượt mở bỏ dở khi sản phẩm phụ bị xóa không tạo thêm đơn. Kiểm tra sai phiên vẫn lưu đơn và không gán nhầm nguồn.

Các phép gửi lại là tuần tự. Chưa mô phỏng ghi đồng thời từ nhiều máy. Các phép đổi giỏ khi đang checkout kiểm tra bằng hàm xử lý trạng thái, chưa chạy hai tab trên bản phát hành mới.

## Danh sách Vitest

Bao gồm cả các bài có sẵn ngoài phần checkout để kiểm tra hồi quy toàn kho. Tên bài lấy từ lần chạy thực tế.

### contracts.test.ts

- V001 · Đạt · accepts quantity 1
- V002 · Đạt · accepts quantity 99
- V003 · Đạt · rejects quantity 0
- V004 · Đạt · rejects quantity 100
- V005 · Đạt · rejects quantity 1.5
- V006 · Đạt · rejects quantity 2
- V007 · Đạt · rejects invalid fields {"name":""}
- V008 · Đạt · rejects invalid fields {}
- V009 · Đạt · rejects invalid fields {"phone":"9012"}
- V010 · Đạt · rejects invalid fields {"email":"invalid"}
- V011 · Đạt · accepts supported statuses
- V012 · Đạt · accepts one checkout open per unique product list without contact details
- V013 · Đạt · validates events and rejects personal fields and forged success
- V014 · Đạt · calculates exact ratios, including ratios above 100
- V015 · Đạt · excludes missing and inconsistent timestamps
- V016 · Đạt · prioritizes explicit survey attribution
- V017 · Đạt · scopes all eight metrics to the half-open report interval
- V018 · Đạt · accepts HTTPS and rejects secret keys in public settings
- V019 · Đạt · requires explicit production enablement

### data/promotions.test.ts

- V020 · Đạt · omits offers for unavailable and unpriced variants
- V021 · Đạt · surfaces FUWA10 for ordinary products, adding 15% only for daily care

### components/menu-groups.test.ts

- V022 · Đạt · bảo toàn vị trí và nhận diện trang cha theo tên hoặc đường dẫn
- V023 · Đạt · tách footer, giữ trang khi trang cha chưa xuất bản

### lib/placeholder-image.test.ts

- V024 · Đạt · returns an inline SVG data URI with XML-escaped label

### lib/routes.test.ts

- V025 · Đạt · validates product category allowlist for [slug] dispatch
- V026 · Đạt · validates blog category allowlist for [slug] dispatch
- V027 · Đạt · validates policy slugs including legal notice
- V028 · Đạt · resolves active navbar keys across all 5 storefront branches
- V029 · Đạt · sanitizes redirect paths to prevent open redirects

### data/repositories/blog.test.ts

- V030 · Đạt · features the newest CMS post and deduplicates overrides
- V031 · Đạt · supports CMS taxonomy, search, accessible cover images and headings

### data/repositories/content.test.ts

- V032 · Đạt · keeps editorial content independent of product prices and demo bundles
- V033 · Đạt · provides complete data for all 7 About & Eco-Enzyme pages
- V034 · Đạt · contains exactly 32 unique articles split across 4 paginated pages
- V035 · Đạt · filters accurately by category, subcategory, and Vietnamese diacritic-insensitive query
- V036 · Đạt · resolves article details with TOC headings and related articles
- V037 · Đạt · supports all 5 canonical policy slugs including thong-bao-phap-ly
- V038 · Đạt · validates contact form submissions via Zod

### features/auth/schemas.test.ts

- V039 · Đạt · accepts valid login credentials
- V040 · Đạt · rejects malformed email or short password on login
- V041 · Đạt · validates registration fields including Vietnamese phone format

### features/cart/cart-state.test.ts

- V042 · Đạt · adds items, merges duplicate variants, and clamps quantity
- V043 · Đạt · removes item when quantity drops to 0 or removeCartItem is called
- V044 · Đạt · computes totals and savings only for selected items
- V045 · Đạt · applyBuyNowItem selects only the immediate checkout item
- V046 · Đạt · safely parses corrupted or partial localStorage payloads
- V047 · Đạt · bỏ dòng không hợp lệ { quantity: -1 }, giữ dòng tốt
- V048 · Đạt · bỏ dòng không hợp lệ { quantity: +0 }, giữ dòng tốt
- V049 · Đạt · bỏ dòng không hợp lệ { quantity: 100 }, giữ dòng tốt
- V050 · Đạt · bỏ dòng không hợp lệ { quantity: 1.2 }, giữ dòng tốt
- V051 · Đạt · bỏ dòng không hợp lệ { unitPrice: -10 }, giữ dòng tốt
- V052 · Đạt · bỏ dòng không hợp lệ { unitPrice: 1.2 }, giữ dòng tốt
- V053 · Đạt · bỏ dòng không hợp lệ { unitPrice: +0 }, giữ dòng tốt
- V054 · Đạt · bỏ dòng không hợp lệ { key: '' }, giữ dòng tốt
- V055 · Đạt · không nhân đôi dòng trùng khóa trong bộ nhớ
- V056 · Đạt · mua ngay lại giữ số lượng mới, không thay dòng thường
- V057 · Đạt · chỉ trừ số lượng đã mua, giữ hàng thêm từ tab khác

### features/catalog/model.test.ts

- V058 · Đạt · excludes drafts and live samples, exposes categories only for visible products
- V059 · Đạt · keeps missing prices visible without treating them as zero
- V060 · Đạt · uses the cheapest available priced variant, excluding zero, and preserves category and image
- V061 · Đạt · keeps a category reachable when its slug matches a product

### features/checkout/checkout.test.ts

- V062 · Đạt · chỉ gửi mã, số lượng và giá cần đối chiếu
- V063 · Đạt · gộp dòng mua ngay với cùng biến thể
- V064 · Đạt · chặn giỏ cũ, giá thiếu, số lượng vượt hạn mức và voucher lạ
- V065 · Đạt · chỉ giảm giá đúng nhóm và đủ số lượng
- V066 · Đạt · từ chối giao hàng thiếu thông tin
- V067 · Đạt · đổi tập sản phẩm cần lượt mở mới, đổi thứ tự và số biến thể thì giữ lượt cũ
- V068 · Đạt · áp dụng ngưỡng ưu đãi với 1 đơn vị
- V069 · Đạt · áp dụng ngưỡng ưu đãi với 2 đơn vị
- V070 · Đạt · áp dụng ngưỡng ưu đãi với 3 đơn vị
- V071 · Đạt · áp dụng ngưỡng ưu đãi với 4 đơn vị
- V072 · Đạt · áp dụng ngưỡng ưu đãi với 99 đơn vị
- V073 · Đạt · kiểm tra giới hạn 0 dòng
- V074 · Đạt · kiểm tra giới hạn 1 dòng
- V075 · Đạt · kiểm tra giới hạn 99 dòng
- V076 · Đạt · kiểm tra giới hạn 100 dòng
- V077 · Đạt · kiểm tra giới hạn 101 dòng
- V078 · Đạt · từ chối giao hàng không hợp lệ { address: ' ' }
- V079 · Đạt · từ chối giao hàng không hợp lệ { address: 'x × 301' }
- V080 · Đạt · từ chối giao hàng không hợp lệ { note: 'x × 501' }
- V081 · Đạt · từ chối giao hàng không hợp lệ { phone: '0900' }
- V082 · Đạt · từ chối giao hàng không hợp lệ { email: 'invalid' }
- V083 · Đạt · từ chối giao hàng không hợp lệ { fullName: ' ' }
- V084 · Đạt · chấp nhận giới hạn địa chỉ và ghi chú
- V085 · Đạt · không gộp biến thể cùng tên thuộc hai sản phẩm
- V086 · Đạt · chặn hai dòng gộp vượt 99

### features/auth/portal.test.ts

- V087 · Đạt · denies entry without a visible section
- V088 · Đạt · isolates editorial and aggregate analytics users from orders
- V089 · Đạt · allows the support team to see orders only

### features/content/model.test.ts

- V090 · Đạt · builds Vietnamese slugs and strips attempted server-only fields
- V091 · Đạt · restricts article paths and internal URLs
- V092 · Đạt · requires an image for banners and validates its storage key
- V093 · Đạt · keeps menu placement and order within the permitted range
- V094 · Đạt · keeps blog category routes available

### features/dashboard/report.test.ts

- V095 · Đạt · lấy 7 ngày gồm hôm nay theo giờ Việt Nam
- V096 · Đạt · giới hạn 366 ngày và từ chối ngày sai
- V097 · Đạt · đếm người dùng duy nhất trong kỳ và cho phép tỷ lệ vượt 100%
- V098 · Đạt · giữ số liệu khi sản phẩm phụ trong lượt mở đã bị xóa và không có đơn trong kỳ

### features/products/schema.test.ts

- V099 · Đạt · validates variant prices and names
- V100 · Đạt · rejects external images and malformed IDs

### features/orders/list.test.ts

- V101 · Đạt · cho phép tìm không dấu và trích đoạn thông tin liên hệ
- V102 · Đạt · kiểm tra bộ lọc phía máy chủ
- V103 · Đạt · xuất dữ liệu dưới dạng chuỗi XML, không tạo công thức
- V104 · Đạt · tìm theo mã FW, mã giảm giá và các sản phẩm sau dòng đầu
- V105 · Đạt · xuất mỗi sản phẩm một dòng và không cộng trùng tổng đơn
- V106 · Đạt · không gán phí COD giả cho đăng ký cũ hoặc chấp nhận hàng lỗi

### features/orders/query.test.ts

- V107 · Đạt · keeps the selected status when paging
- V108 · Đạt · rejects invalid or repeated parameters and unsafe offsets
