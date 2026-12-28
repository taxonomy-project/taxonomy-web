import type { SubNavItem } from '@taxonomy/ui';
import type { PolicyPage } from './types';
import { ROUTES, type PolicyRouteSlug } from '../lib/routes';

export const SUPPORT_SUB_NAV_ITEMS: SubNavItem[] = [
  { key: 'lien-he', label: 'Liên hệ với chúng tôi', href: ROUTES.CONTACT },
  { key: 'hoi-dap', label: 'Hỏi đáp', href: ROUTES.POLICY('hoi-dap') },
  {
    key: 'huong-dan-mua-hang',
    label: 'Hướng dẫn mua hàng',
    href: ROUTES.POLICY('huong-dan-mua-hang'),
  },
  {
    key: 'chinh-sach-ban-hang',
    label: 'Chính sách mua hàng',
    href: ROUTES.POLICY('chinh-sach-ban-hang'),
  },
  {
    key: 'giai-quyet-khieu-nai',
    label: 'Chính sách giải quyết khiếu nại',
    href: ROUTES.POLICY('giai-quyet-khieu-nai'),
  },
];

export const CONTACT_INFO = {
  companyName: 'CÔNG TY TNHH FUWA BIOTECH',
  businessLicense:
    'GPĐKKD: 2802609826 do Phòng Đăng Ký Kinh Doanh Sở Tài Chính Tỉnh Thanh Hóa cấp ngày 03.01.2019',
  hotline: '0326.891.257',
  hotlineHref: 'tel:0326891257',
  fanpage: 'https://www.facebook.com/Fuwa3e',
  email: 'fuwa3e@gmail.com',
  workingHours: 'Thứ 2 – Thứ 7: 08:00 – 17:30 (Nghỉ Chủ nhật & Lễ)',
  offices: [
    {
      label: 'Nhà máy',
      address: 'TĐS 1618, Cụm CN Đông Tiến, P. Đông Sơn, Tỉnh Thanh Hóa',
    },
    {
      label: 'Văn phòng Hà Nội',
      address: 'Số 2 Ngách 23 Ngõ 62 Nguyễn Chí Thanh, Đống Đa, TP. Hà Nội',
    },
    {
      label: 'Văn phòng Đà Nẵng',
      address: '190 Lê Đình Lý, Hải Châu, TP. Đà Nẵng',
    },
    {
      label: 'Văn phòng TP. Hồ Chí Minh',
      address: '112 Lê Đình Thám, Phường Tân Sơn Nhì, TP. Hồ Chí Minh',
    },
    {
      label: 'Văn phòng Đức',
      address:
        'Ziehltenbühndweg 22a, 77704 Oberkirch, Baden-Württemberg Deutschland',
    },
  ],
};

export const POLICY_PAGES: Record<PolicyRouteSlug, PolicyPage> = {
  'hoi-dap': {
    slug: 'hoi-dap',
    title: 'Câu hỏi thường gặp (Hỏi đáp)',
    subtitle:
      'Giải đáp nhanh các thắc mắc phổ biến nhất về công nghệ Eco-Enzyme vỏ dứa, độ an toàn, cách dùng và chính sách đặt hàng tại FUWA3E.',
    updatedAt: '2026-12-19',
    sections: [
      {
        id: 'tong-quan',
        heading: 'Về sản phẩm sinh học FUWA3E',
        paragraphs: [
          'Các sản phẩm của FUWA3E sử dụng nền tảng dịch chiết Eco-Enzyme lên men 90 ngày từ vỏ dứa, kết hợp chất hoạt động bề mặt nguồn gốc thực vật và tinh dầu thiên nhiên. Dưới đây là những câu hỏi khách hàng thường quan tâm nhất trước khi chuyển sang lối sống xanh.',
        ],
      },
    ],
    faqs: [
      {
        question:
          'Eco-Enzyme từ vỏ dứa có làm sạch dầu mỡ hiệu quả như nước rửa chén thông thường không?',
        answer:
          'Có. Hệ enzyme Lipase, Protease và Amylase cắt nhỏ liên kết dầu mỡ và cặn thức ăn, kết hợp chất hoạt động bề mặt gốc dừa giúp rửa sạch nhanh cả dầu mỡ bám trên xoong nồi mà lại rất dễ xả tráng, tiết kiệm nước.',
      },
      {
        question:
          'Sản phẩm FUWA3E có an toàn cho da tay nhạy cảm, mẹ bầu và trẻ nhỏ không?',
        answer:
          'Sản phẩm không chứa hương liệu tổng hợp, phẩm màu nhân tạo hay chất tẩy trắng quang học, đạt chứng nhận The Vegan Society và quy trình HACCP/ISO 9001:2015, phù hợp cho gia đình có trẻ nhỏ và người có làn da nhạy cảm.',
      },
      {
        question:
          'Tại sao nước rửa chén và nước giặt FUWA3E có ít bọt hơn sản phẩm hóa học?',
        answer:
          'FUWA3E không bổ sung chất tạo bọt công nghiệp SLS/SLES. Hiệu quả làm sạch đến từ hoạt lực sinh học của enzyme chứ không phụ thuộc vào lượng bọt; ưu điểm là tráng cực nhanh sạch, không tồn dư và rất bền cho máy giặt cửa trước.',
      },
      {
        question: 'FUWA3E đang có những chương trình ưu đãi nào khi đặt hàng?',
        answer:
          'Khi đặt hàng trực tuyến tại FUWA3E, bạn được tự động giảm 15% khi mua từ 3 sản phẩm thuộc nhóm Vệ sinh hàng ngày và có thể nhập thêm mã FUWA10 để giảm thêm 10%. Đội ngũ CSKH (0326.891.257) sẽ xác nhận phí vận chuyển và giao hàng COD tận nơi.',
      },
      {
        question: 'Tôi có thể mang vỏ chai cũ đi đong đầy (Refill) ở đâu?',
        answer:
          'FUWA3E hiện có hơn 200 trạm Refill tại các cửa hàng thực phẩm sạch và đại lý xanh trên toàn quốc. Bạn có thể liên hệ hotline 0326.891.257 hoặc nhắn tin qua trang Liên hệ để được chỉ dẫn điểm Refill gần nhất.',
      },
      {
        question: 'Sản phẩm bảo quản như thế nào và hạn sử dụng bao lâu?',
        answer:
          'Bảo quản nơi khô thoáng, tránh ánh nắng trực tiếp và đậy kín nắp sau khi sử dụng. Do là chế phẩm sinh học lên men tự nhiên, màu sắc sản phẩm có thể sẫm nhẹ theo thời gian nhưng hoàn toàn không ảnh hưởng đến chất lượng làm sạch.',
      },
      {
        question: 'Làm sao phân biệt sản phẩm FUWA3E chính hãng?',
        answer:
          'Sản phẩm chính hãng luôn có tem nhãn sắc nét ghi rõ thông tin Công ty TNHH FUWA Biotech, số lô, ngày sản xuất, hạn sử dụng và được phân phối qua website chính thức, Shopee Mall, Lazada Mall và hệ thống đại lý ủy quyền.',
      },
    ],
  },
  'huong-dan-mua-hang': {
    slug: 'huong-dan-mua-hang',
    title: 'Hướng dẫn mua hàng trực tuyến',
    subtitle:
      'Chỉ với 4 bước đơn giản để chọn đúng dòng chế phẩm Eco-Enzyme phù hợp cho gia đình và nhận ưu đãi tốt nhất từ FUWA3E.',
    updatedAt: '2026-12-19',
    sections: [
      {
        id: 'buoc-1-chon-san-pham',
        heading: 'Bước 1: Tìm kiếm và lựa chọn sản phẩm phù hợp',
        paragraphs: [
          'Truy cập mục Sản phẩm trên thanh điều hướng để duyệt theo 3 nhóm nhu cầu: Vệ sinh nhà cửa, Vệ sinh nhà bếp và Vệ sinh hàng ngày, hoặc mở Bộ lọc để lọc nhanh theo 7 công dụng và 4 khoảng giá.',
          'Tại trang chi tiết sản phẩm, chọn dung tích (100ml, 500ml, 1L, 2L, 3.8L...) và mùi hương mong muốn, sau đó bấm “Thêm vào giỏ hàng” hoặc “Mua ngay”.',
        ],
      },
      {
        id: 'buoc-2-kiem-tra-gio-hang',
        heading: 'Bước 2: Kiểm tra giỏ hàng và chọn sản phẩm thanh toán',
        paragraphs: [
          'Bấm biểu tượng Giỏ hàng ở góc phải Header để xem lại danh sách sản phẩm, điều chỉnh số lượng hoặc tick chọn những sản phẩm muốn đặt mua trong đơn này.',
          'Đừng quên tham khảo mục Special Offers để kết hợp các Combo tiết kiệm kèm quà tặng hấp dẫn.',
        ],
      },
      {
        id: 'buoc-3-dang-nhap',
        heading: 'Bước 3: Đăng nhập hoặc đăng ký tài khoản',
        paragraphs: [
          'Để đảm bảo xác nhận đơn COD chính xác và áp dụng các ưu đãi hiện hành (giảm 15% khi mua từ 3 sản phẩm Vệ sinh hàng ngày, mã FUWA10 giảm 10%), hệ thống sẽ điều hướng sang trang Tài khoản nếu bạn chưa đăng nhập. Sau khi đăng nhập/đăng ký thành công, giỏ hàng được giữ nguyên và tự động quay lại bước Đặt hàng.',
        ],
      },
      {
        id: 'buoc-4-xac-nhan',
        heading: 'Bước 4: Nhập địa chỉ nhận hàng và hoàn tất đặt hàng',
        paragraphs: [
          'Điền đầy đủ họ tên, số điện thoại, địa chỉ giao hàng và nhập mã giảm giá (nếu có). Kiểm tra lại tổng thanh toán và bấm “ĐẶT HÀNG”.',
        ],
        bullets: [
          'Cảnh giác lừa đảo: FUWA3E chỉ yêu cầu thanh toán khi bạn trực tiếp nhận hàng hoặc qua kênh chính thức đã xác nhận.',
          'Đội ngũ CSKH (0326.891.257) sẽ xác nhận đơn và cập nhật trạng thái giao vận nhanh chóng.',
        ],
      },
    ],
  },
  'chinh-sach-ban-hang': {
    slug: 'chinh-sach-ban-hang',
    title: 'Chính sách mua hàng & Vận chuyển',
    subtitle:
      'Quy định minh bạch về giá niêm yết, ưu đãi vận chuyển, thời gian giao hàng và quyền lợi đổi trả dành cho khách hàng mua sắm tại FUWA3E.',
    updatedAt: '2026-12-19',
    sections: [
      {
        id: 'gia-va-uu-dai',
        heading: '1. Giá bán và chương trình ưu đãi',
        paragraphs: [
          'Giá hiển thị trên website là giá niêm yết chính thức của Công ty TNHH FUWA Biotech (đã bao gồm thuế GTGT theo quy định hiện hành).',
        ],
        bullets: [
          'Tự động giảm 15% khi mua từ 3 sản phẩm thuộc nhóm Vệ sinh hàng ngày.',
          'Nhập mã FUWA10 khi đặt hàng để được giảm thêm 10% (áp dụng cộng dồn sau ưu đãi 15%).',
          'Các chương trình Combo Deal và Special Offers được áp dụng rõ thời hạn hiển thị trên website.',
        ],
      },
      {
        id: 'giao-hang',
        heading: '2. Thời gian giao hàng dự kiến',
        paragraphs: [
          'Đơn hàng đặt trước 15:00 các ngày làm việc (Thứ 2 – Thứ 7) sẽ được đóng gói chống tràn cẩn thận và bàn giao cho đơn vị vận chuyển ngay trong ngày.',
        ],
        bullets: [
          'Nội thành Hà Nội, TP.HCM, Đà Nẵng, Thanh Hóa: 1 – 2 ngày làm việc.',
          'Các tỉnh thành khác trên toàn quốc: 2 – 4 ngày làm việc tùy khu vực.',
        ],
      },
      {
        id: 'kiem-hang-doi-tra',
        heading: '3. Đồng kiểm và đổi trả trong 7 ngày',
        paragraphs: [
          'Khách hàng được quyền kiểm tra tình trạng ngoại quan kiện hàng trước khi thanh toán. FUWA3E hỗ trợ đổi mới 100% miễn phí vận chuyển 2 chiều trong vòng 07 ngày kể từ khi nhận hàng đối với các trường hợp:',
        ],
        bullets: [
          'Sản phẩm bị rò rỉ, móp vỡ nắp/chai trong quá trình vận chuyển.',
          'Giao sai loại sản phẩm, sai dung tích hoặc thiếu số lượng so với đơn đặt hàng.',
          'Sản phẩm có lỗi kỹ thuật từ nhà sản xuất.',
        ],
      },
    ],
  },
  'giai-quyet-khieu-nai': {
    slug: 'giai-quyet-khieu-nai',
    title: 'Chính sách giải quyết khiếu nại',
    subtitle:
      'FUWA3E cam kết lắng nghe, tiếp nhận và xử lý mọi phản ánh của khách hàng một cách nhanh chóng, cầu thị và minh bạch.',
    updatedAt: '2026-12-19',
    sections: [
      {
        id: 'kenh-tiep-nhan',
        heading: '1. Kênh tiếp nhận khiếu nại chính thức',
        paragraphs: [
          'Khi phát sinh sự cố liên quan đến chất lượng sản phẩm, đóng gói, vận chuyển hoặc thái độ phục vụ, quý khách vui lòng liên hệ trực tiếp qua một trong các kênh chính thức sau:',
        ],
        bullets: [
          'Hotline CSKH: 0326.891.257 (Thứ 2 – Thứ 7, 08:00 – 17:30).',
          'Email: cskh@fuwa3e.vn (đính kèm mã đơn hàng và hình ảnh/video mở hộp).',
          'Biểu mẫu trực tuyến tại trang Liên hệ trên website.',
        ],
      },
      {
        id: 'quy-trinh-4-buoc',
        heading: '2. Quy trình tiếp nhận & xử lý 4 bước',
        paragraphs: [
          'Mọi khiếu nại đều được mã hóa hồ sơ để đảm bảo không bỏ sót và theo sát tới khi khách hàng hài lòng.',
        ],
        bullets: [
          'Bước 1 — Tiếp nhận (trong vòng 4 giờ làm việc): Ghi nhận mã đơn, hình ảnh/video thực tế và yêu cầu của khách hàng.',
          'Bước 2 — Xác minh (trong vòng 24 giờ làm việc): Kiểm tra dữ liệu kho, mã lô sản xuất và đối soát với đơn vị vận chuyển.',
          'Bước 3 — Đề xuất phương án (tối đa 48 giờ làm việc): Đổi mới sản phẩm, gửi bù phần thiếu hoặc hoàn tiền 100% theo thỏa thuận.',
          'Bước 4 — Hoàn tất & Cải tiến: Xác nhận khách đã nhận phương án xử lý và cập nhật vào quy trình kiểm soát ISO 9001:2015.',
        ],
      },
      {
        id: 'luu-y',
        heading: '3. Khuyến nghị khi mở kiện hàng',
        paragraphs: [
          'Để việc hỗ trợ đổi trả/bồi hoàn diễn ra tức thì, quý khách nên quay video ngắn quá trình mở niêm phong kiện hàng hoặc chụp rõ tình trạng sản phẩm ngay khi phát hiện vấn đề.',
        ],
      },
    ],
  },
  'thong-bao-phap-ly': {
    slug: 'thong-bao-phap-ly',
    title: 'Thông báo pháp lý & Bảo mật thông tin',
    subtitle:
      'Thông tin pháp nhân sở hữu website, quyền sở hữu trí tuệ, bảo vệ dữ liệu cá nhân và khuyến cáo phòng chống giả mạo thương hiệu FUWA3E.',
    updatedAt: '2026-12-19',
    sections: [
      {
        id: 'phap-nhan',
        heading: '1. Đơn vị chủ quản website',
        paragraphs: [
          'Website chính thức thuộc quyền sở hữu và vận hành của Công ty TNHH FUWA Biotech.',
        ],
        bullets: [
          'Giấy chứng nhận ĐKKD số: 2802609826 do Phòng Đăng ký kinh doanh — Sở Kế hoạch & Đầu tư Tỉnh Thanh Hóa cấp.',
          'Nhà máy sản xuất: TĐS 1618, Cụm CN Đông Tiến, P. Đông Sơn, T. Thanh Hóa.',
          'Hotline hỗ trợ pháp lý & CSKH: 0326.891.257.',
        ],
      },
      {
        id: 'so-huu-tri-tue',
        heading: '2. Bản quyền & Sở hữu trí tuệ',
        paragraphs: [
          'Toàn bộ nhãn hiệu FUWA3E, logo, hình ảnh sản phẩm, thiết kế giao diện, nội dung bài viết và tài liệu kỹ thuật công bố trên website đều thuộc quyền sở hữu hợp pháp của Công ty TNHH FUWA Biotech. Mọi hành vi sao chép cho mục đích thương mại khi chưa có chấp thuận bằng văn bản đều bị nghiêm cấm.',
        ],
      },
      {
        id: 'bao-mat-du-lieu',
        heading: '3. Bảo vệ dữ liệu cá nhân & Cookie phiên',
        paragraphs: [
          'Thông tin khách hàng cung cấp khi đăng ký tài khoản, gửi liên hệ hoặc đặt hàng (họ tên, số điện thoại, email, địa chỉ giao nhận) chỉ được sử dụng cho mục đích xác nhận đơn, giao vận và chăm sóc khách hàng; tuyệt đối không mua bán hay chia sẻ trái phép cho bên thứ ba.',
          'Website sử dụng cookie phiên bảo mật (httpOnly) để duy trì trạng thái đăng nhập an toàn và bộ nhớ cục bộ trình duyệt để lưu tạm giỏ hàng của bạn.',
        ],
      },
      {
        id: 'canh-bao-lua-dao',
        heading: '4. Khuyến cáo phòng chống giả mạo',
        paragraphs: [
          'FUWA3E không bao giờ yêu cầu khách hàng chuyển khoản vào tài khoản cá nhân lạ để “nhận thưởng”, “hoàn tiền sự cố vận chuyển” hay cài đặt ứng dụng ngoài cửa hàng chính thống. Luôn kiểm tra kỹ thông tin người nhận và chỉ thanh toán khi trực tiếp nhận hàng hoặc qua kênh chính thức.',
        ],
      },
    ],
  },
};
