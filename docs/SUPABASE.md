# Supabase Cloud

Chọn một dự án Cloud đã được chủ sở hữu phê duyệt. Đối chiếu schema trước khi áp dụng SQL vào dự án có dữ liệu. Sao lưu trước thay đổi và chỉ định một người thực hiện. Web và Admin cùng đọc danh mục. Admin xử lý đơn ở scope cấu hình. `test` và `live` cùng nằm trong cơ sở dữ liệu, nên thay đổi schema và khóa đặc quyền có thể ảnh hưởng cả hai phạm vi.

## Cấu hình

- Cả hai app cần URL HTTPS và publishable key `sb_publishable_…`.
- Web cần `SUPABASE_SECRET_KEY` dạng `sb_secret_…` cho RPC lưu đơn và analytics. Cấp riêng cho người có thẩm quyền. Admin dùng phiên Supabase Auth.
- Dùng `APP_DATA_SCOPE=test` trong máy cá nhân và Preview. Với Production, chọn rõ scope và chỉ bật `live` khi đã được duyệt. Live Web loại sản phẩm mẫu. RLS cấp quyền theo vai trò, kỹ thuật lọc scope trên Admin giúp giảm nhầm lẫn trong thao tác thường ngày.
- Tắt public signup trong Supabase Auth. Tạo tài khoản email/password qua Dashboard, xác minh đúng Auth user ID. Với người thử, đặt scope Admin ở `test`.

## Migrations

Dùng Supabase CLI v3 ổn định. Kiểm tra cú pháp bằng `supabase --version` và `--help` nếu đang dùng phiên bản khác. Lệnh Cloud dùng `--remote`. [Hướng dẫn CLI v3](https://supabase.com/docs/guides/local-development/cli/migrating-to-v3)

```powershell
supabase login
supabase link --project-ref PROJECT_REF
supabase migration list --remote
supabase db push --dry-run --remote
supabase db push --remote
supabase migration list --remote
```

Chạy `db push` sau khi review danh sách, kiểm tra đúng project và xác nhận cửa sổ bảo trì nếu có dữ liệu thật. Có thể dùng SQL Editor thay thế. Mở đúng project, chạy từng tệp theo thứ tự timestamp rồi kiểm tra bảng, RPC và policy tương ứng. SQL Editor không ghi lịch sử CLI. Sau khi xác minh một tệp đã áp dụng toàn bộ, người quản lý lịch sử có thể chạy `supabase migration repair TIMESTAMP --status applied --remote` rồi kiểm tra lại. Mỗi tệp chỉ áp dụng qua một phương thức.

Tạo lại kiểu từ Cloud sau khi schema đã được xác nhận. Kiểm tra đầu ra thành công trước khi thay file hiện tại. File hiện tại được viết tạm theo migration.

```powershell
$taxonomyTypes = supabase gen types --lang typescript --remote --schema public
if ($LASTEXITCODE -eq 0 -and $taxonomyTypes) {
  $taxonomyTypes | Set-Content -Encoding utf8 packages/shared/src/database.ts
}
npm run typecheck
```

## Schema và quyền

- `categories → products → product_variants`. Đọc công khai các sản phẩm được công bố, danh mục tương ứng và phiên bản khả dụng.
- `orders` giữ thông tin liên hệ và snapshot. Khóa ngoại giữ quan hệ sản phẩm–phiên bản. Khóa duy nhất theo scope chặn trùng, và khóa ngoại hạn chế xóa bản ghi danh mục có lịch sử.
- `admin_roles`, `admin_role_permissions`, `admin_user_roles` chỉ cấp qua người vận hành. `has_permission` đọc quyền theo Auth UID. RLS bảo vệ đọc đơn và RPC bảo vệ cập nhật trạng thái.
- `form_attempts` và `analytics_events` lưu scope và ID giả danh. Quyền truy cập API được giới hạn vào các RPC hiện có.
- Bucket `product-images` công khai khi biết URL. Admin có `products.manage` được quản lý đối tượng, mỗi tệp JPEG/PNG/WebP tối đa 5 MiB. Đặt đường dẫn `product-id/uuid.webp` hoặc đuôi được chấp nhận. Không chứa hồ sơ riêng tư trong bucket. Kiểm tra hostname và path cấu hình Next.js khi cập nhật dự án.

Sau khi xác minh người dùng, cấp quyền trong SQL Editor. Thay giá trị mẫu bằng UUID thực tế của tài khoản được phê duyệt.

```sql
insert into public.admin_user_roles (user_id, role_name)
select id, 'admin' from auth.users
where id = '<verified-auth-user-uuid>'::uuid
on conflict do nothing;
```

Áp dụng `supabase/seed.sql` thủ công qua SQL Editor sau khi duyệt dữ liệu minh họa. Seed không cập nhật dòng đã tồn tại. Để rút sản phẩm mẫu khỏi danh mục, đổi `published=false` chỉ khi `is_sample=true` và **ID trùng danh sách ở seed**. Đơn thử giữ nguyên trừ khi chủ dữ liệu duyệt cleanup một danh sách ID cụ thể có thêm điều kiện `data_scope='test'`.

## Kiểm thử thủ công

1. Cấu hình biến của dự án được duyệt, áp dụng migrations và seed, xác minh bucket, tạo Admin thử và cấp quyền.
2. Chạy hai app. Chọn dữ liệu mẫu, phiên bản và số lượng. Gửi thông tin giả lập hợp lệ, ghi mã xác nhận. Đăng nhập Admin, tìm mã đó trong phạm vi thử, cập nhật trạng thái và tải lại.
3. Với quyền anonymous, xác nhận chỉ đọc được sản phẩm công bố và biến thể khả dụng. Kiểm tra từ chối đọc đơn, sửa đơn, cấp vai trò và ghi Storage.
4. Với tài khoản Auth thường, xác nhận bị chặn vào Admin, đọc đơn, đổi trạng thái, tự cấp quyền và ghi Storage. Thử Admin được cấp quyền với cùng thao tác phù hợp.
5. Xác minh DB từ chối số lượng sai và đăng ký phiên bản sai. Gửi lại khóa với cùng nội dung và đối chiếu một dòng cùng mã. Gửi lại khóa với nội dung khác phải bị từ chối.
6. Khi tracking được bật ở `test`, kiểm tra mỗi lần mở, bắt đầu và thành công ghi đúng dữ liệu. Kiểm tra truy vấn theo `data_scope='live'` loại các dòng thử. Kiểm thử upload bằng nội dung mẫu đã duyệt.

Trước thu thập thật, chủ sở hữu điều phối thay đổi và sao lưu cơ sở dữ liệu, Auth và Storage. Xem [bàn giao](HANDOVER.md).
