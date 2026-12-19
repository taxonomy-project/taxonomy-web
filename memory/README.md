# Bộ nhớ dự án Taxonomy Web

Thư mục này lưu bối cảnh lâu dài và lý do đằng sau những quyết định về FUWA3E. Khi triển khai, dùng [AGENTS.md](../AGENTS.md), tài liệu nghiệp vụ và mã nguồn đã duyệt để xác định hành vi hiện hành. Nếu một mục trong memory đã cũ, đối chiếu nguồn rồi cập nhật mục đó theo quy tắc bên dưới.

| Tệp                                          | Ghi gì                                                    | Khi nào cập nhật                                           |
| -------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------- |
| [user.md](user.md)                           | Mục tiêu và bối cảnh làm việc đã xác nhận                 | Mục tiêu hoặc phạm vi dài hạn thay đổi                     |
| [preferences.md](preferences.md)             | Quy ước làm việc áp dụng qua nhiều nhiệm vụ               | Có chỉ dẫn lâu dài được xác nhận                           |
| [people.md](people.md)                       | Đầu mối và phạm vi phụ trách đã công bố trong repo        | Phân công dài hạn thay đổi                                 |
| [lessons.md](lessons.md)                     | Sự cố đã kiểm chứng, cách nhận biết và cách tránh lặp lại | Có bài học dùng lại được                                   |
| [decisions.md](decisions.md)                 | Quyết định đã chốt cùng lý do, hệ quả và nguồn            | Có quyết định dài hạn mới hoặc quyết định cũ được thay thế |
| [decision-template.md](decision-template.md) | Mẫu ghi quyết định                                        | Cần điều chỉnh cách ghi                                    |

## Cách đọc và cập nhật

1. Đọc tệp này khi bắt đầu. Mở các mục liên quan theo nhiệm vụ. Với thay đổi kiến trúc, dữ liệu, design system hoặc deploy, xem các quyết định gần đây và tra theo chủ đề nếu cần.
2. Kiểm tra thông tin với tài liệu dự án, PR, commit hoặc kết quả xác minh thực tế. Ghi ngắn gọn và dẫn nguồn tương đối khi nguồn nằm trong repo.
3. Khi có quyết định mới, thêm mục cuối [decisions.md](decisions.md) theo mẫu, dùng ngày `YYYY-MM-DD`. Khi thay thế quyết định, ghi mục mới và trỏ từ mục cũ đến mục thay thế, giữ nguyên lý do cũ để tra cứu.
4. Rà soát trước khi kết thúc nhiệm vụ và cập nhật mục liên quan nếu có thông tin lâu dài. Tiến độ từng việc theo dõi trong PR, issue hoặc tài liệu tiến độ hiện có.
5. Repo công khai. Loại khỏi memory mọi bí mật, dữ liệu đơn hàng hoặc khảo sát, thông tin liên hệ cá nhân, tài liệu khách hàng chưa duyệt và nội dung lấy từ dự án tham chiếu.
