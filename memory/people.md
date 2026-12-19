# Đầu mối và phạm vi phụ trách

Khang và Arthur phối hợp triển khai storefront FUWA3E theo phân công đã chốt từ [TASK_SPLIT.md](../docs/TASK_SPLIT.md):

- **Khang:** Giai đoạn 0 Foundation (`feat/web-foundation`), Luồng 2 Home, Brand Story, Blog & Support (`feat/home-brand-blog`) và thiết lập schema Supabase cho Storefront.
- **Arthur:** Luồng 1 Commerce & Conversion (`feat/commerce-flow`) sau khi PR Foundation merge `main`.

Tra cứu danh sách tệp, trách nhiệm review và các điểm phối hợp giữa hai luồng trong [TASK_SPLIT.md](../docs/TASK_SPLIT.md). Với migration Cloud, đầu mối thực hiện do nhóm xác nhận cho từng lần áp dụng theo [hướng dẫn Supabase](../docs/SUPABASE.md).
