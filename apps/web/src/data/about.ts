import type { FermentationStage, SubNavItem } from '@taxonomy/ui';
import { createPlaceholderImage } from '../lib/placeholder-image';
import { ROUTES } from '../lib/routes';

export const BRAND_SUB_NAV_ITEMS: SubNavItem[] = [
  {
    key: 'cau-chuyen',
    label: 'Câu chuyện thương hiệu',
    href: ROUTES.ABOUT_STORY,
  },
  {
    key: 'tam-nhin',
    label: 'Tầm nhìn - Sứ mệnh - Giá trị cốt lõi',
    href: ROUTES.ABOUT_MISSION,
  },
  { key: 'lich-su', label: 'Lịch sử phát triển', href: ROUTES.ABOUT_HISTORY },
];

export const ECO_ENZYME_SUB_NAV_ITEMS: SubNavItem[] = [
  {
    key: 'khoi-nguon',
    label: 'Cách thức hoạt động của enzymes',
    href: ROUTES.ECO_ENZYME_ORIGIN,
  },
  {
    key: 'quy-trinh',
    label: 'Quy trình lên men 90 ngày',
    href: ROUTES.ECO_ENZYME_PROCESS,
  },
];

export const CERT_AWARD_TOP_NAV_ITEMS: SubNavItem[] = [
  {
    key: 'chung-nhan',
    label: 'Chứng nhận chất lượng',
    href: ROUTES.ABOUT_CERTIFICATIONS,
  },
  {
    key: 'giai-thuong',
    label: 'Giải thưởng tiêu biểu',
    href: ROUTES.ABOUT_AWARDS,
  },
];

export interface StoryStage {
  step: string;
  title: string;
  description: string;
  imageUrl: string;
}

export const STORY_PAGE_DATA = {
  eyebrow: 'VỀ FUWA3E • CÂU CHUYỆN THƯƠNG HIỆU',
  title: 'Enzyme – Ecosystem – Earth',
  subtitle:
    'Hành trình đánh thức sức mạnh tự nhiên từ vỏ dứa Thanh Hóa để mang lại giải pháp làm sạch an lành cho gia đình Việt và hệ sinh thái.',
  heroImageUrl: createPlaceholderImage({
    label: 'FUWA3E • Câu chuyện thương hiệu',
    subtitle: 'Enzyme • Ecosystem • Earth',
    width: 1120,
    height: 540,
    tone: 'yellow',
  }),
  ceoMessage: {
    eyebrow: 'THÔNG ĐIỆP TỪ NGƯỜI SÁNG LẬP',
    heading: 'Khởi nguồn của những “Chiến binh trái cây”',
    quote:
      'Chúng tôi tin rằng mỗi căn bếp sạch không nên đánh đổi bằng làn da tay khô rát hay những dòng nước thải đầy hóa chất. Khi tận dụng vỏ dứa — phụ phẩm quen thuộc của nông nghiệp Việt Nam — thiên nhiên đã trao sẵn cho chúng ta lời giải trọn vẹn nhất.',
    paragraphs: [
      'Cái tên FUWA3E là viết tắt của Fruit Warrior (Chiến binh trái cây) kết hợp cùng triết lý 3E: Enzyme (Chế phẩm sinh học), Ecosystem (Hệ sinh thái tuần hoàn) và Earth (Trái đất xanh).',
      'Thay vì coi vỏ dứa sau mùa thu hoạch là rác thải nông nghiệp gây gánh nặng xử lý, đội ngũ FUWA Biotech đã nghiên cứu chuẩn hóa quy trình lên men Eco-Enzyme trong 90 ngày, biến hàng trăm tấn phụ phẩm mỗi năm thành dòng sản phẩm tẩy rửa sinh học chất lượng cao đạt chuẩn quốc tế.',
    ],
    author: 'Đội ngũ sáng lập Công ty TNHH FUWA Biotech',
    role: 'Thanh Hóa, Việt Nam',
    portraitUrl: createPlaceholderImage({
      label: 'Chiến binh trái cây FUWA3E',
      subtitle: 'FUWA Biotech • Thanh Hóa',
      width: 640,
      height: 760,
      tone: 'green',
    }),
  },
  journeyStages: [
    {
      step: '01',
      title: 'Tận dụng phụ phẩm nông nghiệp Việt',
      description:
        'Liên kết thu gom trực tiếp vỏ dứa tươi từ các vùng nguyên liệu và cơ sở chế biến nông sản tại Thanh Hóa, giúp giảm rác thải hữu cơ và gia tăng giá trị cho người nông dân.',
      imageUrl: createPlaceholderImage({
        label: 'Thu gom vỏ dứa tươi',
        subtitle: 'Nông trại Thanh Hóa',
        width: 720,
        height: 460,
        tone: 'yellow',
      }),
    },
    {
      step: '02',
      title: 'Lên men Eco-Enzyme 90 ngày chuẩn khoa học',
      description:
        'Kiểm soát chặt chẽ tỷ lệ nguyên liệu, nhiệt độ, độ pH và vi sinh vật có lợi trong suốt 90 ngày để chiết xuất dịch enzyme sinh học có hoạt lực làm sạch vượt trội.',
      imageUrl: createPlaceholderImage({
        label: 'Lên men 90 ngày',
        subtitle: 'Kiểm soát chuẩn ISO & HACCP',
        width: 720,
        height: 460,
        tone: 'green',
      }),
    },
    {
      step: '03',
      title: 'Lan tỏa lối sống xanh & mạng lưới Refill',
      description:
        'Kết nối hơn 200 trạm Refill đong đầy trên khắp cả nước, đồng hành cùng hàng trăm nghìn gia đình chuyển dịch từ hóa chất tổng hợp sang tẩy rửa sinh học.',
      imageUrl: createPlaceholderImage({
        label: '200+ Trạm Refill xanh',
        subtitle: 'Giảm rác thải nhựa mỗi ngày',
        width: 720,
        height: 460,
        tone: 'cream',
      }),
    },
  ] satisfies StoryStage[],
};

export const MISSION_PAGE_DATA = {
  eyebrow: 'VỀ FUWA3E • ĐỊNH HƯỚNG PHÁT TRIỂN',
  heroLabel: 'FRUIT WARRIOR',
  title: 'Tầm nhìn – Sứ mệnh – Giá trị cốt lõi',
  subtitle:
    'Mọi sản phẩm FUWA3E đều xoay quanh một chuẩn mực nhất quán: sạch hiệu quả cho ngôi nhà, lành tính cho con người và biết ơn tự nhiên.',
  heroImageUrl: createPlaceholderImage({
    label: 'FRUIT WARRIOR • FUWA3E',
    subtitle: 'Tầm nhìn • Sứ mệnh • Giá trị cốt lõi',
    width: 1120,
    height: 500,
    tone: 'green',
  }),
  pillars: [
    {
      id: 'vision',
      badge: '01 • TẦM NHÌN',
      title: 'Thương hiệu chế phẩm sinh học hàng đầu từ nông sản Việt',
      description:
        'Trở thành lựa chọn tin cậy của mọi gia đình Việt Nam và vươn ra thị trường quốc tế bằng hệ sinh thái sản phẩm tẩy rửa sinh học minh bạch, chuẩn mực và bền vững.',
      highlights: [
        'Chuẩn hóa công nghệ Eco-Enzyme theo tiêu chuẩn quốc tế.',
        'Đưa mô hình Refill trở thành thói quen tiêu dùng phổ biến.',
      ],
    },
    {
      id: 'mission',
      badge: '02 • SỨ MỆNH',
      title: 'Bảo vệ sức khỏe gia đình và tái sinh hệ sinh thái nước',
      description:
        'Thay thế từng bước các chất tẩy rửa hóa học nặng bằng giải pháp lên men sinh học từ vỏ dứa — an toàn cho da tay, hệ hô hấp và có khả năng phân hủy sinh học tự nhiên.',
      highlights: [
        'Tận dụng tối đa phụ phẩm nông nghiệp tạo sinh kế bền vững.',
        'Giảm phát thải hóa chất và nhựa dùng một lần ra môi trường.',
      ],
    },
    {
      id: 'values',
      badge: '03 • GIÁ TRỊ CỐT LÕI',
      title: 'Minh bạch – Khoa học – Bền vững – Tận tâm',
      description:
        'Không chạy theo khẩu hiệu “xanh giả tạo” (greenwashing); mọi công bố thành phần và chất lượng đều có kiểm nghiệm độc lập, rõ ràng và trung thực với người tiêu dùng.',
      highlights: [
        'Công khai rõ bảng thành phần và hướng dẫn đọc nhãn.',
        'Đặt trải nghiệm an toàn của trẻ nhỏ và người có da nhạy cảm lên hàng đầu.',
      ],
    },
  ],
  threeE: [
    {
      code: 'E1',
      name: 'ENZYME',
      summary:
        'Khai thác hệ enzyme sinh học tự nhiên từ vỏ dứa lên men 90 ngày giúp làm sạch sâu dầu mỡ và mùi hôi.',
    },
    {
      code: 'E2',
      name: 'ECOSYSTEM',
      summary:
        'Xây dựng chuỗi tuần hoàn khép kín từ nông trại, nhà máy đến mạng lưới 200+ trạm Refill cộng đồng.',
    },
    {
      code: 'E3',
      name: 'EARTH',
      summary:
        'Hướng tới nước thải sinh hoạt an lành, giảm rác thải nhựa và bảo vệ hệ sinh thái tự nhiên dài lâu.',
    },
  ],
};

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
  highlight: string;
}

export const HISTORY_PAGE_DATA = {
  eyebrow: 'VỀ FUWA3E • HÀNH TRÌNH PHÁT TRIỂN',
  title: 'Lịch sử phát triển 2019 – 2026',
  subtitle:
    'Từ xưởng thử nghiệm lên men đầu tiên tại Thanh Hóa đến hệ sinh thái 14 sản phẩm sinh học và hơn 200 trạm Refill trên cả nước.',
  milestones: [
    {
      year: '2019',
      title: 'Thành lập Công ty TNHH FUWA Biotech tại Thanh Hóa',
      description:
        'Bắt đầu nghiên cứu công thức lên men Eco-Enzyme từ nguồn vỏ dứa địa phương nhằm giải quyết đồng thời bài toán phụ phẩm nông nghiệp và hóa chất tẩy rửa trong gia đình.',
      highlight: 'Khởi đặt nền móng công nghệ Eco-Enzyme',
    },
    {
      year: '2020',
      title: 'Ra mắt bộ sản phẩm tẩy rửa sinh học đầu tiên',
      description:
        'Trình làng nước rửa chén và nước lau sàn hữu cơ FUWA3E, nhận phản hồi tích cực từ cộng đồng mẹ bỉm sữa và các gia đình có làn da nhạy cảm.',
      highlight: 'Sản phẩm thương mại đầu tiên ra thị trường',
    },
    {
      year: '2021',
      title: 'Đạt chứng nhận quốc tế & giải thưởng khởi nghiệp xanh',
      description:
        'Ghi dấu ấn tại ClimateLaunchpad và hoàn thiện các tiêu chuẩn kiểm nghiệm thuần chay The Vegan Society, khẳng định chất lượng sản phẩm Việt.',
      highlight: 'Chuẩn hóa chất lượng theo tiêu chuẩn quốc tế',
    },
    {
      year: '2022',
      title: 'Khởi động mạng lưới trạm Refill FUWA3E toàn quốc',
      description:
        'Triển khai mô hình đong đầy chai cũ tại các cửa hàng thực phẩm sạch và đại lý xanh, giúp khách hàng tiết kiệm chi phí và giảm rác thải nhựa.',
      highlight: 'Mở rộng hơn 100 điểm Refill đầu tiên',
    },
    {
      year: '2023',
      title: 'Chinh phục Hàng Việt Nam Chất Lượng Cao & Human Act Prize',
      description:
        'Mở rộng danh mục chăm sóc nhà bếp (dòng sản phẩm cho máy rửa chén), đạt chứng nhận HVNCLC và được vinh danh tại Giải thưởng Hành động vì Cộng đồng.',
      highlight: 'Ghi nhận tác động xã hội & người tiêu dùng bình chọn',
    },
    {
      year: '2024',
      title: 'Chuẩn hóa nhà máy ISO 9001:2015, HACCP & hiện diện tại Đức',
      description:
        'Nâng cấp dây chuyền sản xuất tại KCN Lễ Môn, mở rộng hệ thống văn phòng đại diện tại Hà Nội, Đà Nẵng, TP.HCM và văn phòng kết nối tại Berlin (Đức).',
      highlight: 'Hệ thống 6 văn phòng & nhà máy đạt chuẩn',
    },
    {
      year: '2025',
      title: 'Hoàn thiện hệ sinh thái 14 sản phẩm & 200+ trạm Refill',
      description:
        'Phủ đủ 3 nhóm nhu cầu Vệ sinh nhà cửa, Vệ sinh nhà bếp và Vệ sinh hàng ngày, tái sinh hơn 500 tấn vỏ dứa mỗi năm.',
      highlight: '200+ trạm Refill phủ rộng toàn quốc',
    },
    {
      year: '2026',
      title: 'Chuyển đổi số trải nghiệm khách hàng & chuẩn mực sống xanh mới',
      description:
        'Ra mắt nền tảng thương mại điện tử FUWA3E mới với trải nghiệm minh bạch thành phần, tra cứu nhanh theo nhu cầu và đồng hành sống xanh bền vững.',
      highlight: 'Kiến tạo chuẩn mực cho tương lai xanh',
    },
  ] satisfies HistoryMilestone[],
};

export interface CertificationDetail {
  id: string;
  anchorLabel: string;
  name: string;
  issuer: string;
  year: string;
  summary: string;
  details: string[];
  imageUrl: string;
}

export const CERTIFICATIONS_PAGE_DATA = {
  eyebrow: 'CHỨNG NHẬN VÀ GIẢI THƯỞNG',
  title: '5 Chứng nhận kiểm định chất lượng & an toàn',
  subtitle:
    'Mọi cam kết về độ an toàn sinh học và chất lượng sản xuất của FUWA3E đều được xác thực độc lập bởi các tổ chức uy tín trong nước và quốc tế.',
  items: [
    {
      id: 'hvnclc',
      anchorLabel: 'Hàng Việt Nam CLC',
      name: 'Hàng Việt Nam Chất Lượng Cao',
      issuer: 'Hội Doanh nghiệp Hàng Việt Nam Chất Lượng Cao',
      year: '2023 – 2026',
      summary:
        'Danh hiệu do chính người tiêu dùng trên cả nước bình chọn, ghi nhận chất lượng ổn định, độ tin cậy thương hiệu và tính minh bạch nguồn gốc của FUWA3E.',
      details: [
        'Đáp ứng tiêu chuẩn khảo sát mức độ hài lòng và tỷ lệ mua lại từ người tiêu dùng.',
        'Đảm bảo truy xuất nguồn gốc nguyên liệu và tuân thủ đầy đủ quy định công bố sản phẩm.',
      ],
      imageUrl: createPlaceholderImage({
        label: 'Hàng Việt Nam Chất Lượng Cao',
        subtitle: 'Do người tiêu dùng bình chọn',
        width: 720,
        height: 480,
        tone: 'yellow',
      }),
    },
    {
      id: 'vegan',
      anchorLabel: 'The Vegan Society',
      name: 'Chứng nhận Thuần Chay — The Vegan Society (Anh Quốc)',
      issuer: 'The Vegan Society (United Kingdom)',
      year: 'Quốc tế',
      summary:
        'Xác nhận công thức sản phẩm FUWA3E hoàn toàn có nguồn gốc thực vật, không chứa thành phần từ động vật và không thử nghiệm trên động vật.',
      details: [
        'Kiểm duyệt nghiêm ngặt toàn bộ danh mục nguyên liệu đầu vào và phụ gia tinh dầu.',
        'Phù hợp với lối sống thuần chay, gia đình ưu tiên tiêu dùng nhân đạo và bền vững.',
      ],
      imageUrl: createPlaceholderImage({
        label: 'The Vegan Society',
        subtitle: 'Chứng nhận thuần chay quốc tế',
        width: 720,
        height: 480,
        tone: 'green',
      }),
    },
    {
      id: 'ocop',
      anchorLabel: 'OCOP 4 Sao',
      name: 'One Commune One Product (OCOP)',
      issuer: 'Chương trình Mỗi xã một sản phẩm — UBND Tỉnh Thanh Hóa',
      year: 'Sản phẩm tiêu biểu',
      summary:
        'Tôn vinh sản phẩm đặc trưng gắn liền với chuỗi giá trị nông nghiệp địa phương, nâng tầm vỏ dứa Thanh Hóa thành sản phẩm công nghệ sinh học giá trị cao.',
      details: [
        'Tạo đầu ra ổn định cho phụ phẩm nông nghiệp tại các vùng trồng dứa trọng điểm.',
        'Đạt đánh giá cao về bao bì, tiêu chuẩn an toàn và khả năng nhân rộng thị trường.',
      ],
      imageUrl: createPlaceholderImage({
        label: 'Chứng nhận OCOP',
        subtitle: 'One Commune One Product',
        width: 720,
        height: 480,
        tone: 'cream',
      }),
    },
    {
      id: 'haccp',
      anchorLabel: 'HACCP Codex 2020',
      name: 'Hệ thống phân tích mối nguy HACCP Codex 2020',
      issuer: 'Tổ chức chứng nhận tiêu chuẩn quốc tế',
      year: 'Codex 2020',
      summary:
        'Kiểm soát chặt chẽ mọi điểm tới hạn trong quy trình thu gom vỏ dứa, lên men 90 ngày, lọc tinh và chiết rót — đặc biệt quan trọng với nhóm sản phẩm tiếp xúc thực phẩm.',
      details: [
        'Giám sát vi sinh, pH và độ sạch dây chuyền định kỳ từng lô sản xuất.',
        'Đảm bảo an toàn cho nước ngâm rửa thực phẩm và nước rửa chén tiếp xúc trực tiếp bát đĩa.',
      ],
      imageUrl: createPlaceholderImage({
        label: 'HACCP Codex 2020',
        subtitle: 'Kiểm soát an toàn quy trình',
        width: 720,
        height: 480,
        tone: 'green',
      }),
    },
    {
      id: 'iso-9001',
      anchorLabel: 'ISO 9001:2015',
      name: 'Hệ thống Quản lý Chất lượng ISO 9001:2015',
      issuer: 'Tổ chức tiêu chuẩn hóa quốc tế ISO',
      year: 'ISO 9001:2015',
      summary:
        'Bảo chứng cho hệ thống vận hành, kiểm soát chất lượng đồng đều giữa các lô hàng và quy trình tiếp nhận — cải tiến liên tục theo phản hồi khách hàng.',
      details: [
        'Chuẩn hóa toàn bộ quy trình từ R&D, sản xuất, đóng gói đến hậu mãi.',
        'Đảm bảo tính nhất quán về hiệu quả làm sạch và mùi hương tự nhiên trên mọi lô xuất xưởng.',
      ],
      imageUrl: createPlaceholderImage({
        label: 'ISO 9001:2015',
        subtitle: 'Hệ thống quản lý chất lượng',
        width: 720,
        height: 480,
        tone: 'yellow',
      }),
    },
  ] satisfies CertificationDetail[],
};

export interface AwardDetail {
  id: string;
  year: string;
  anchorLabel: string;
  title: string;
  organization: string;
  description: string;
  impact: string;
  imageUrl: string;
}

export const AWARDS_PAGE_DATA = {
  eyebrow: 'CHỨNG NHẬN VÀ GIẢI THƯỞNG',
  title: '9 Giải thưởng & Dấu ấn tiêu biểu (2020 – 2024)',
  subtitle:
    'Sự ghi nhận từ các tổ chức môi trường, cộng đồng khởi nghiệp tác động xã hội và người tiêu dùng cho hành trình kinh tế tuần hoàn của FUWA3E.',
  items: [
    {
      id: 'award-2024-green',
      year: '2024',
      anchorLabel: '2024 • Doanh nghiệp Xanh',
      title: 'Doanh nghiệp Xanh & Kinh tế tuần hoàn tiêu biểu',
      organization: 'Diễn đàn Kinh tế Xanh Việt Nam',
      description:
        'Vinh danh mô hình tái sinh vỏ dứa kết hợp hệ thống hơn 200 trạm Refill giúp giảm thiểu rác thải nhựa bao bì trong ngành hàng tiêu dùng nhanh.',
      impact:
        'Tái sinh 500+ tấn vỏ dứa và tiết giảm hàng trăm nghìn vỏ chai nhựa.',
      imageUrl: createPlaceholderImage({
        label: 'Doanh nghiệp Xanh 2024',
        subtitle: 'Kinh tế tuần hoàn tiêu biểu',
        width: 680,
        height: 420,
        tone: 'green',
      }),
    },
    {
      id: 'award-2024-hvnclc',
      year: '2024',
      anchorLabel: '2024 • HVNCLC Chuẩn hội nhập',
      title: 'Hàng Việt Nam Chất Lượng Cao — Chuẩn Hội Nhập',
      organization: 'Hội Doanh nghiệp HVNCLC',
      description:
        'Ghi nhận năng lực chuẩn hóa sản xuất đạt tiêu chuẩn xuất khẩu và sự tin chọn bền bỉ của người tiêu dùng Việt Nam.',
      impact: 'Khẳng định vị thế thương hiệu tẩy rửa sinh học nội địa dẫn đầu.',
      imageUrl: createPlaceholderImage({
        label: 'HVNCLC 2024',
        subtitle: 'Chuẩn Hội Nhập',
        width: 680,
        height: 420,
        tone: 'yellow',
      }),
    },
    {
      id: 'award-2023-human-act',
      year: '2023',
      anchorLabel: '2023 • Human Act Prize',
      title:
        'Đề cử & Vinh danh Giải thưởng Hành động vì Cộng đồng (Human Act Prize)',
      organization: 'Báo Nhân Dân & Đối tác cộng đồng',
      description:
        'Ghi nhận dự án “Eco-Enzyme từ vỏ dứa & Trạm Refill sống xanh” tạo tác động xã hội thiết thực cho nông dân địa phương và cộng đồng đô thị.',
      impact: 'Lan tỏa mạnh mẽ thói quen tiêu dùng giảm nhựa trong cộng đồng.',
      imageUrl: createPlaceholderImage({
        label: 'Human Act Prize 2023',
        subtitle: 'Hành động vì Cộng đồng',
        width: 680,
        height: 420,
        tone: 'yellow',
      }),
    },
    {
      id: 'award-2023-esg',
      year: '2023',
      anchorLabel: '2023 • Sáng kiến ESG',
      title: 'Top Doanh nghiệp tiên phong Sáng kiến ESG Việt Nam',
      organization: 'Chương trình Sáng kiến ESG Việt Nam',
      description:
        'Đánh giá cao tính minh bạch chuỗi cung ứng, bình đẳng cơ hội việc làm địa phương và hiệu quả giảm phát thải vòng đời sản phẩm.',
      impact: 'Áp dụng khung quản trị ESG thực chất từ nhà máy đến điểm bán.',
      imageUrl: createPlaceholderImage({
        label: 'Sáng kiến ESG 2023',
        subtitle: 'Phát triển bền vững',
        width: 680,
        height: 420,
        tone: 'green',
      }),
    },
    {
      id: 'award-2022-plastic',
      year: '2022',
      anchorLabel: '2022 • Giảm rác nhựa',
      title: 'Giải thưởng Sáng kiến Giảm thiểu Rác thải Nhựa',
      organization: 'Liên minh Tái chế & Sống Xanh Việt Nam',
      description:
        'Tôn vinh mô hình trạm Refill linh hoạt cho phép người dùng mang vỏ chai bất kỳ đến đong đầy chế phẩm sinh học với chi phí tối ưu.',
      impact: 'Đặt nền móng mở rộng vượt mốc 100 điểm Refill trong năm 2022.',
      imageUrl: createPlaceholderImage({
        label: 'Sáng kiến Giảm Rác Nhựa 2022',
        subtitle: 'Mô hình Trạm Refill',
        width: 680,
        height: 420,
        tone: 'cream',
      }),
    },
    {
      id: 'award-2022-ocop',
      year: '2022',
      anchorLabel: '2022 • Nông sản tiêu biểu',
      title: 'Sản phẩm Công nghiệp Nông thôn & OCOP Tiêu biểu',
      organization: 'Sở Công Thương & UBND Tỉnh Thanh Hóa',
      description:
        'Biểu dương mô hình gia tăng giá trị cho phụ phẩm nông nghiệp địa phương bằng công nghệ sinh học ứng dụng.',
      impact: 'Tăng thêm nguồn thu từ phụ phẩm cho vùng trồng dứa địa phương.',
      imageUrl: createPlaceholderImage({
        label: 'Sản phẩm Tiêu biểu 2022',
        subtitle: 'OCOP Thanh Hóa',
        width: 680,
        height: 420,
        tone: 'yellow',
      }),
    },
    {
      id: 'award-2021-climate',
      year: '2021',
      anchorLabel: '2021 • ClimateLaunchpad',
      title: 'Giải thưởng Khởi nghiệp Xanh ClimateLaunchpad Việt Nam',
      organization: 'ClimateLaunchpad — EIT Climate-KIC',
      description:
        'Cuộc thi ý tưởng kinh doanh xanh lớn nhất thế giới vinh danh giải pháp giảm phát thải khí nhà kính từ xử lý vỏ dứa bằng công nghệ lên men.',
      impact: 'Kết nối FUWA3E với mạng lưới chuyên gia khí hậu toàn cầu.',
      imageUrl: createPlaceholderImage({
        label: 'ClimateLaunchpad 2021',
        subtitle: 'Khởi nghiệp Xanh toàn cầu',
        width: 680,
        height: 420,
        tone: 'green',
      }),
    },
    {
      id: 'award-2021-impact',
      year: '2021',
      anchorLabel: '2021 • Khởi nghiệp tác động',
      title: 'Top Doanh nghiệp Khởi nghiệp Tạo Tác Động Xã Hội',
      organization: 'Mạng lưới Doanh nghiệp Xã hội Việt Nam',
      description:
        'Ghi nhận nỗ lực bền bỉ xây dựng sản phẩm tiêu dùng lành tính với giá thành tiếp cận được với đông đảo hộ gia đình Việt.',
      impact: 'Mở rộng tiếp cận tới hàng chục nghìn gia đình trên toàn quốc.',
      imageUrl: createPlaceholderImage({
        label: 'Impact Startup 2021',
        subtitle: 'Tạo tác động xã hội',
        width: 680,
        height: 420,
        tone: 'cream',
      }),
    },
    {
      id: 'award-2020-startup',
      year: '2020',
      anchorLabel: '2020 • Khởi nghiệp Sáng tạo',
      title: 'Giải thưởng Khởi nghiệp Đổi mới Sáng tạo Khu vực Bắc Trung Bộ',
      organization: 'Techfest & Sở Khoa học Công nghệ',
      description:
        'Dấu mốc đầu tiên khẳng định tính khả thi thương mại của công nghệ Eco-Enzyme từ vỏ dứa Thanh Hóa.',
      impact: 'Bệ phóng đưa FUWA3E từ phòng lab đến dây chuyền nhà máy.',
      imageUrl: createPlaceholderImage({
        label: 'Techfest 2020',
        subtitle: 'Khởi nghiệp Đổi mới Sáng tạo',
        width: 680,
        height: 420,
        tone: 'yellow',
      }),
    },
  ] satisfies AwardDetail[],
};

export interface EnzymeTypeCard {
  name: string;
  target: string;
  role: string;
}

export const ECO_ENZYME_ORIGIN_DATA = {
  eyebrow: 'SỨC MẠNH CỦA ENZYMES • KHỞI NGUỒN & CƠ CHẾ',
  title: 'Cách thức hoạt động của Eco-Enzymes',
  subtitle:
    'Khám phá lý do dịch chiết lên men từ vỏ dứa có thể đánh bay dầu mỡ và mùi hôi mà vẫn giữ làn da tay mềm dịu, không bào mòn bề mặt.',
  heroImageUrl: createPlaceholderImage({
    label: 'Cơ chế hoạt động Eco-Enzyme',
    subtitle: 'Phân giải sinh học thông minh',
    width: 1120,
    height: 480,
    tone: 'green',
  }),
  mechanismSteps: [
    {
      step: '01',
      title: 'Tiếp cận & nhận diện vết bẩn hữu cơ',
      description:
        'Các phân tử enzyme sinh học bám chọn lọc vào cấu trúc vết bẩn dầu mỡ, protein, tinh bột và cặn bám trên bề mặt chén đĩa, sàn nhà hay sợi vải.',
    },
    {
      step: '02',
      title: 'Cắt nhỏ liên kết thành phân tử tan trong nước',
      description:
        'Hoạt tính xúc tác sinh học phân cắt chuỗi phân tử lớn của vết bẩn thành các mảnh siêu nhỏ dễ dàng hòa tan trong nước mà không cần chà xát mạnh.',
    },
    {
      step: '03',
      title: 'Phối hợp chất hoạt động bề mặt gốc thực vật',
      description:
        'Kết hợp chất hoạt động bề mặt dịu nhẹ chiết xuất từ dừa và ngô giúp nhũ hóa, cuốn trôi hoàn toàn vết bẩn và để lại bề mặt sạch thoáng, ít bọt.',
    },
    {
      step: '04',
      title: 'Tiếp tục làm sạch đường ống & phân hủy tự nhiên',
      description:
        'Sau khi xả trôi, nước thải chứa enzyme tiếp tục phân giải mảng bám hữu cơ trong ống thoát nước, giảm mùi hôi cống và an toàn cho hệ vi sinh tự nhiên.',
    },
  ],
  enzymeTypes: [
    {
      name: 'Amylases',
      target: 'Tinh bột & cặn thức ăn',
      role: 'Phân giải nhanh cơm nguội, nước sốt đặc, vết hồ bám trên bát đĩa và cổ áo.',
    },
    {
      name: 'Proteases',
      target: 'Vết bẩn gốc đạm (Protein)',
      role: 'Xử lý hiệu quả vết sữa, trứng, máu, mồ hôi và mùi tanh thực phẩm.',
    },
    {
      name: 'Lipases',
      target: 'Dầu mỡ & chất béo',
      role: 'Phá vỡ cấu trúc dầu ăn, mỡ động vật bám trên xoong nồi, bếp gas và sàn bếp.',
    },
    {
      name: 'Pectinases',
      target: 'Nhựa trái cây & tạp chất thực vật',
      role: 'Hỗ trợ làm sạch vết nhựa rau củ, nước hoa quả và cặn bám tự nhiên.',
    },
  ] satisfies EnzymeTypeCard[],
  surfactantSynergy: {
    title: 'Phối hợp hoàn hảo giữa Eco-Enzyme & Chất hoạt động bề mặt thực vật',
    description:
      'Nếu chất tẩy rửa hóa học truyền thống dựa vào kiềm mạnh hoặc chất hoạt động bề mặt tổng hợp gốc dầu mỏ (dễ làm khô da tay và tồn dư), FUWA3E kết hợp dịch Eco-Enzyme lên men 90 ngày cùng chất hoạt động bề mặt gốc dừa (Coco Glucoside, Decyl Glucoside) và tinh dầu tự nhiên.',
    comparisons: [
      {
        criterion: 'Cơ chế làm sạch',
        fuwa: 'Phân giải sinh học bằng Enzyme + gốc thực vật dịu nhẹ',
        chemical: 'Tẩy mạnh bằng chất hoạt động bề mặt tổng hợp / kiềm cao',
      },
      {
        criterion: 'Tác động lên da tay',
        fuwa: 'Dịu nhẹ, giữ ẩm tự nhiên, phù hợp da nhạy cảm',
        chemical: 'Dễ gây khô ráp, kích ứng khi tiếp xúc thường xuyên',
      },
      {
        criterion: 'Nước thải sau sử dụng',
        fuwa: 'Phân hủy sinh học, hỗ trợ làm sạch đường ống thoát nước',
        chemical: 'Khó phân hủy, dễ tích tụ bọt và hóa chất ra môi trường',
      },
    ],
  },
};

export const ECO_ENZYME_PROCESS_DATA = {
  eyebrow: 'SỨC MẠNH CỦA ENZYMES • QUY TRÌNH LÊN MEN',
  title: '90 ngày kiên nhẫn tạo nên từng giọt Eco-Enzyme tinh khiết',
  subtitle:
    'Không đốt cháy giai đoạn bằng chất xúc tác hóa học — từng mẻ lên men tại nhà máy FUWA Biotech đều đi trọn 4 mốc thời gian chuẩn hóa.',
  stages: [
    {
      day: '01',
      label: 'CHUẨN BỊ',
      title: 'Thu gom & sơ chế vỏ dứa tươi từ nông trại Thanh Hóa',
      description:
        'Vỏ dứa tươi được chọn lọc kỹ trong ngày, rửa sạch tạp chất cơ học và phối trộn cùng nước tinh khiết, đường mật mía theo tỷ lệ tiêu chuẩn trong bồn lên men thực phẩm.',
    },
    {
      day: '30',
      label: 'CHUYỂN HÓA',
      title: 'Vi sinh vật bản địa kích hoạt quá trình lên men tự nhiên',
      description:
        'Quá trình phân giải sinh học diễn ra mạnh mẽ, hình thành đồng bộ các nhóm enzyme Amylase, Protease, Lipase, Pectinase và axit hữu cơ tự nhiên.',
    },
    {
      day: '60',
      label: 'CHÍN MUỒI',
      title: 'Ổn định độ pH và tối ưu hoạt lực làm sạch sinh học',
      description:
        'Mẻ enzyme bước vào giai đoạn ổn định, hương dứa lên men tự nhiên dịu lại, được lấy mẫu kiểm nghiệm chỉ tiêu vi sinh và hiệu lực phân giải dầu mỡ.',
    },
    {
      day: '90',
      label: 'ĐẾN TAY BẠN',
      title: 'Lọc tinh, phối tinh dầu thiên nhiên & đóng chai chuẩn ISO',
      description:
        'Dịch Eco-Enzyme chín muồi được lọc tinh nhiều tầng, kết hợp chất hoạt động bề mặt nguồn gốc dừa và tinh dầu cam/sả chanh/bạc hà trước khi kiểm định HACCP & ISO 9001:2015.',
    },
  ] satisfies FermentationStage[],
  qualityChecks: [
    {
      title: 'Kiểm soát nguyên liệu đầu vào',
      description:
        '100% vỏ dứa tươi thu gom trong vòng 24 giờ, không dùng nguyên liệu nấm mốc hay tồn dư tạp chất.',
    },
    {
      title: 'Đo pH & hoạt tính định kỳ',
      description:
        'Mỗi bồn ủ được gắn mã lô, theo dõi biểu đồ pH và hoạt tính enzyme suốt 90 ngày.',
    },
    {
      title: 'Kiểm nghiệm vi sinh trước đóng chai',
      description:
        'Đạt chuẩn an toàn da liễu và quy trình HACCP Codex 2020 trước khi xuất xưởng.',
    },
  ],
};
