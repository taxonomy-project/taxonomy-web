import type { FermentationStage, SubNavItem } from '@taxonomy/ui';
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
    label: 'Quy trình lên men',
    href: ROUTES.ECO_ENZYME_PROCESS,
  },
  {
    key: 'phan-huy',
    label: 'Phân hủy sinh học',
    href: ROUTES.ECO_ENZYME_BIODEGRADATION,
  },
];

export const CERT_AWARD_TOP_NAV_ITEMS: SubNavItem[] = [
  {
    key: 'chung-nhan',
    label: 'Chứng nhận',
    href: ROUTES.ABOUT_CERTIFICATIONS,
  },
  {
    key: 'giai-thuong',
    label: 'Giải thưởng',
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
  eyebrow: 'Enzyme - Ecosystem - Earth',
  title: 'FUWA3E',
  subtitle:
    'Hành trình tái sinh từ vỏ dứa Thanh Hóa — mang giải pháp làm sạch sinh học an lành đến từng ngôi nhà Việt.',
  heroImageUrl: '/images/about/story-banner.webp',
  ceoMessage: {
    eyebrow: 'Thông điệp từ Tổng Giám Đốc',
    heading: 'BÀ BÙI THỊ BÍCH NGỌC',
    role: 'Tổng giám đốc Công ty Fuwa Biotech',
    quote:
      'Sự ra đời của FUWA3E được thôi thúc bởi giấc mơ và mong muốn cuộc sống của hàng triệu gia đình không còn lệ thuộc vào các chất tẩy rửa hóa học công nghiệp.',
    paragraphs: [
      'Tại FUWA3E, chúng tôi tin rằng chất lượng cuộc sống bắt đầu từ không gian sống và những sản phẩm chúng ta sử dụng mỗi ngày. Đó cũng là lý do FUWA Biotech kiên định theo đuổi hướng phát triển các giải pháp làm sạch sinh học, lấy sự an toàn của người tiêu dùng và trách nhiệm với môi trường làm những giá trị cốt lõi. Chúng tôi mong muốn mỗi sản phẩm không chỉ đáp ứng nhu cầu làm sạch, mà còn góp phần hình thành thói quen tiêu dùng có ý thức và bền vững hơn.',
      'Để hiện thực hóa điều đó, FUWA Biotech luôn chú trọng đầu tư vào nghiên cứu, công nghệ và năng lực sản xuất. Từ nền tảng ứng dụng công nghệ Eco-Enzyme, chúng tôi không ngừng hoàn thiện sản phẩm nhằm cân bằng giữa hiệu quả làm sạch, trải nghiệm sử dụng và những tiêu chuẩn chất lượng ngày càng cao. Việc đầu tư dài hạn vào hệ thống sản xuất và quản lý chất lượng theo các tiêu chuẩn quốc tế như HACCP, ISO 9001:2015 là một phần trong cam kết của chúng tôi trên hành trình xây dựng một thương hiệu Việt đáng tin cậy.',
      'Với khát vọng đưa những giá trị bản địa vươn xa, FUWA Biotech không chỉ hướng đến việc đáp ứng nhu cầu của người tiêu dùng trong nước mà còn mong muốn đưa các giải pháp sinh học của người Việt phát triển đến với thị trường quốc tế. Chúng tôi hiểu rằng niềm tin của khách hàng không đến từ những lời hứa, mà được xây dựng qua chất lượng sản phẩm, sự minh bạch trong hoạt động và những nỗ lực cải tiến liên tục mỗi ngày.',
      'Chặng đường phía trước vẫn còn nhiều cơ hội và thách thức. FUWA Biotech sẽ tiếp tục đổi mới, nâng cao năng lực để làm sạch sinh học không chỉ là một lựa chọn khác biệt, mà dần trở thành một phần thiết thực trong đời sống hiện đại. Chúng tôi tin rằng những thay đổi tích cực có thể bắt đầu từ những lựa chọn nhỏ, và khi được lan tỏa, chúng sẽ góp phần kiến tạo một tương lai tốt đẹp hơn cho con người và hành tinh.',
    ],
    closing:
      'Trân trọng cảm ơn Quý khách hàng, Quý đối tác đã tin tưởng và đồng hành cùng FUWA3E.',
    author: 'Bà Bùi Thị Bích Ngọc',
    portraitUrl: '/images/about/story-ceo.webp',
  },
  editorialEyebrow: 'ĐÃI “RÁC” TÌM VÀNG Ở NHỮNG CÁNH ĐỒNG THANH HÓA',
  editorialHeading: 'Hành trình tái sinh từ vỏ dứa',
  editorialTopParagraphs: [
    'Thanh Hóa – Vùng đất của những đồi dứa xanh mướt bất tận với sản lượng lớn nhất nhì cả nước, nổi tiếng với những trái dứa được ươm trồng theo tiêu chuẩn xuất khẩu Châu Âu. Mỗi mùa thu hoạch tại đây lại mang về những trái dứa vàng ngọt lành, góp phần làm nên cuộc sống ổn định cho người nông dân.',
    'Thế nhưng, sau mỗi mùa vụ, một lượng lớn vỏ dứa từ hoạt động chế biến bị bỏ lại, chưa được khai thác tương xứng với giá trị vốn có. Với chúng tôi, đó không chỉ là những phụ phẩm nông nghiệp, mà còn là nguồn tài nguyên đang chờ một cơ hội được tái sinh.',
    'Từ chính những cánh đồng ấy, FUWA bắt đầu hành trình tìm kiếm lời giải cho một câu hỏi: Liệu những phụ phẩm tưởng chừng vô giá trị có thể trở thành nguyên liệu cho những sản phẩm hữu ích trong cuộc sống? Sau 3 năm nghiên cứu, thử nghiệm với hơn hàng trăm mẫu chưa đạt tiêu chuẩn, đội ngũ FUWA đã lựa chọn công nghệ Eco-Enzyme – ứng dụng phương pháp ngâm ủ và lên men tự nhiên để chuyển hóa nguyên liệu hữu cơ thành chế phẩm sinh học. Năm 2019, FUWA Biotech chính thức ra đời, mang theo khát vọng đưa thành quả nghiên cứu ấy vào đời sống.',
  ],
  editorialFactoryImage: '/images/home/rebirth-story.webp',
  editorialBottomParagraphs: [
    'Từ vỏ dứa trên những cánh đồng Thanh Hóa, những chế phẩm Eco-Enzyme dần trở thành nền tảng cho các sản phẩm làm sạch hiện diện trong từng gian bếp, ngôi nhà Việt. Từ nước rửa chén, nước lau sàn đến nước rửa tay, FUWA từng bước phát triển các giải pháp làm sạch có nguồn gốc từ thiên nhiên, hướng đến sự an tâm cho người sử dụng và trách nhiệm với môi trường. Với chúng tôi, giá trị của một sản phẩm không chỉ nằm ở công dụng làm sạch, mà còn ở cách sản phẩm được tạo ra và những giá trị tích cực mà nó có thể mang lại.',
    'Hành trình ấy không dừng lại trong phạm vi một vùng nguyên liệu hay thị trường nội địa. Từ nền tảng sản xuất tại Thanh Hóa, FUWA Biotech từng bước mở rộng quy mô, phát triển hệ thống phân phối và chính thức xuất khẩu sản phẩm đến các thị trường quốc tế vào năm 2024. Những giá trị được khởi nguồn từ nông sản Việt đang từng bước vượt qua biên giới, mang theo tinh thần đổi mới, năng lực nghiên cứu và khát vọng vươn tầm của một doanh nghiệp Việt Nam.',
    'FUWA3E – Fruit Warrior, Enzyme, Ecosystem, Earth – không chỉ là tên gọi, mà còn là tinh thần xuyên suốt hành trình của chúng tôi: khai thác giá trị từ thiên nhiên, ứng dụng công nghệ sinh học và góp phần gìn giữ hệ sinh thái. Chúng tôi tin rằng những giá trị lớn lao có thể bắt đầu từ những điều rất đỗi bình dị. Từ một trái dứa trên cánh đồng Thanh Hóa, đến sản phẩm trong căn bếp mỗi gia đình và xa hơn là thị trường thế giới, FUWA3E mong muốn tiếp tục viết nên hành trình đưa giá trị bản địa vươn tầm quốc tế.',
  ],
  editorialSignature: 'FUWA3E – Từ giá trị bản địa, kiến tạo tương lai xanh.',
  journeyStages: [
    {
      step: '01',
      title: 'Tận dụng phụ phẩm nông nghiệp Việt',
      description:
        'Liên kết thu gom trực tiếp vỏ dứa tươi từ các vùng nguyên liệu và cơ sở chế biến nông sản tại Thanh Hóa.',
      imageUrl: '/images/about/story-journey-1.webp',
    },
    {
      step: '02',
      title: 'Lên men Eco-Enzyme 90 ngày chuẩn khoa học',
      description:
        'Kiểm soát chặt chẽ tỷ lệ nguyên liệu, nhiệt độ, độ pH và vi sinh vật có lợi trong suốt 90 ngày.',
      imageUrl: '/images/about/story-journey-2.webp',
    },
    {
      step: '03',
      title: 'Lan tỏa lối sống xanh & mạng lưới Refill',
      description:
        'Kết nối hơn 200 trạm Refill đong đầy trên khắp cả nước, đồng hành cùng hàng trăm nghìn gia đình Việt.',
      imageUrl: '/images/about/story-journey-3.webp',
    },
  ] satisfies StoryStage[],
};

export const MISSION_PAGE_DATA = {
  eyebrow: 'Tầm nhìn - Sứ mệnh - Giá trị cốt lõi',
  heroLabel: 'FRUIT WARRIOR',
  title: 'Tầm nhìn - Sứ mệnh - Giá trị cốt lõi',
  subtitle:
    'Fuwa Biotech mong muốn giúp người dân trên thế giới giảm bớt nỗi lo về hóa chất độc hại trong sinh hoạt hàng ngày. Từ đó, góp phần kiến tạo lối sống xanh và bảo vệ hệ sinh thái.',
  heroImageUrl: '/images/about/mission-hero.webp',
  introCards: [
    {
      title: 'FUWA = Fruit Warrior',
      subtitle: '(Chiến binh trái cây)',
      imageUrl: '/images/about/mission-aquaculture.webp',
      body: 'Mỗi Enzyme được ví như những chiến binh trái cây, làm nhiệm vụ tấn công loại bỏ vết bẩn vi khuẩn trong ngôi nhà của bạn.',
      bullets: [] as string[],
    },
    {
      title: '3E = Enzyme - Ecosystem - Earth',
      subtitle: '',
      imageUrl: '/images/about/mission-hero.webp',
      body: 'Chất lượng sản phẩm FUWA3E gắn liền với tiêu chí 3E:',
      bullets: [
        'Sản xuất Enzyme từ thiên nhiên',
        'Bảo vệ hệ sinh thái',
        'Góp phần tạo nên một trái đất xanh',
      ],
    },
  ],
  bannerPillars: [
    {
      id: 'vision',
      title: 'TẦM NHÌN',
      align: 'left' as const,
      imageUrl: '/images/about/cert-award-banner.webp',
      description:
        'Tiên phong về các sản phẩm hóa mỹ sinh học (Eco-Enzyme) tại Việt Nam, vươn ra toàn cầu.',
      bullets: [] as string[],
    },
    {
      id: 'mission',
      title: 'SỨ MỆNH',
      align: 'right' as const,
      imageUrl: '/images/about/story-journey-1.webp',
      description:
        'Cải thiện sức khoẻ cộng đồng, chia sẻ giá trị và kiến tạo lối sống xanh.',
      bullets: [] as string[],
    },
    {
      id: 'values',
      title: 'GIÁ TRỊ CỐT LÕI',
      align: 'left' as const,
      imageUrl: '/images/about/story-journey-2.webp',
      description: '',
      bullets: [
        'Có nguồn gốc từ thiên nhiên',
        'Thân thiện với môi trường',
        'An toàn cho sức khỏe',
        'Chia sẻ lợi ích xã hội',
      ],
    },
  ],
  pillars: [
    { id: 'vision', title: 'TẦM NHÌN' },
    { id: 'mission', title: 'SỨ MỆNH' },
    { id: 'values', title: 'GIÁ TRỊ CỐT LÕI' },
  ],
};

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
  imageUrl: string;
  highlight?: string;
}

export const HISTORY_PAGE_DATA = {
  eyebrow: 'Những cột mốc đáng nhớ',
  title: 'FUWA3E',
  subtitle:
    'Hành trình từ vùng nguyên liệu vỏ dứa Thanh Hóa năm 2016 đến thương hiệu tẩy rửa sinh học tiên phong xuất khẩu quốc tế.',
  milestones: [
    {
      year: '2026',
      title: 'Khẳng định vị thế giải pháp làm sạch sinh học Việt Nam',
      description:
        'Sau 7 năm hình thành và phát triển, FUWA3E tự hào đạt được danh hiệu Hàng Việt Nam Chất Lượng Cao và chứng nhận tiêu chuẩn quốc tế từ The Vegan Society. Cùng năm, các sản phẩm làm sạch từ vỏ dứa của thương hiệu lần đầu tiên xuất khẩu sang Đức, đánh dấu bước tiến trong hành trình đưa công nghệ sinh học và giá trị nông sản bản địa Việt Nam tiếp cận thị trường quốc tế.',
      imageUrl: '/images/about/history-1.webp',
    },
    {
      year: '2025',
      title: 'Nâng tầm năng lực sản xuất, mở rộng khả năng tiếp cận',
      description:
        'FUWA3E tiếp tục đầu tư phát triển hệ thống sản xuất với công suất đạt 2,4 triệu lít/năm, mở rộng mạng lưới phân phối lên hơn 1.000 điểm bán trên toàn quốc và đưa sản phẩm tiếp cận hơn 10 quốc gia. Đây là bước tiến quan trọng trong việc nâng cao năng lực cung ứng, đưa các giải pháp làm sạch sinh học đến gần hơn với người tiêu dùng trong nước và quốc tế.',
      imageUrl: '/images/about/history-2.webp',
    },
    {
      year: '2024',
      title: 'Đưa giải pháp sinh học vươn ra sân chơi quốc tế',
      description:
        'FUWA Biotech chiến thắng tại Chung kết khu vực châu Á – châu Phi của cuộc thi ClimateLaunchpad 2024. Thành tựu này đánh dấu bước tiến trong hành trình khẳng định năng lực đổi mới sáng tạo của doanh nghiệp Việt trên bản đồ khởi nghiệp xanh quốc tế.',
      imageUrl: '/images/about/history-3.webp',
    },
    {
      year: '2023',
      title: 'Khẳng định vị thế doanh nghiệp tác động xã hội',
      description:
        'FUWA Biotech được vinh danh trong Top 30 Doanh nghiệp Tác động Xã hội Tiêu biểu (SIB 2023), được sáng kiến do UNDP phối hợp thực hiện. Đây là dấu mốc ghi nhận những đóng góp của doanh nghiệp trong việc kết hợp hoạt động kinh doanh với các giá trị xã hội và môi trường.',
      imageUrl: '/images/about/history-4.webp',
    },
    {
      year: '2021',
      title: 'Lan tỏa giá trị đổi mới sáng tạo',
      description:
        'Ý tưởng và sản phẩm của FUWA3E được vinh danh tại sự kiện “Ngày sáng tạo và khởi nghiệp phụ nữ” do Hội Liên hiệp Phụ nữ Thanh Hóa tổ chức. Sự ghi nhận này tiếp thêm động lực để thương hiệu kiên định với định hướng phát triển sản phẩm làm sạch từ nguồn nguyên liệu sinh học.',
      imageUrl: '/images/about/history-5.webp',
    },
    {
      year: '2020',
      title: 'Mở rộng giá trị làm sạch bền vững',
      description:
        'Không dừng lại ở việc phát triển sản phẩm, FUWA3E tiếp tục mở rộng trách nhiệm với môi trường thông qua dự án “Trạm Đong Đầy” trên toàn quốc, khuyến khích người tiêu dùng tái sử dụng chai lọ và giảm thiểu rác thải nhựa.',
      imageUrl: '/images/about/history-6.webp',
    },
    {
      year: '2019',
      title: 'Thành lập Công ty TNHH FUWA Biotech',
      description:
        'FUWA Biotech được thành lập, đánh dấu sự ra đời chính thức của thương hiệu FUWA3E. Sau quá trình nghiên cứu và thử nghiệm, công nghệ lên men vỏ dứa được ứng dụng vào những sản phẩm làm sạch đầu tiên.',
      imageUrl: '/images/about/logo-vertical.webp',
    },
    {
      year: '2016',
      title: 'Khởi nguồn từ giá trị bản địa',
      description:
        'Từ vùng nguyên liệu dứa trù phú tại Thanh Hóa, FUWA3E bắt đầu hành trình nghiên cứu phương pháp lên men sinh học tận dụng phụ phẩm nông nghiệp. Ý tưởng biến vỏ dứa thành nguồn nguyên liệu giá trị đã đặt nền móng cho triết lý phát triển của thương hiệu: ứng dụng sức mạnh sinh học để kiến tạo những giải pháp làm sạch an toàn và bền vững hơn.',
      imageUrl: '/images/about/history-7.webp',
    },
  ] satisfies HistoryMilestone[],
};

export interface CertificationDetail {
  id: string;
  anchorLabel: string;
  shortLabel: string;
  name: string;
  issuer: string;
  year: string;
  summary: string;
  details: string[];
  imageUrl: string;
}

export const CERTIFICATIONS_PAGE_DATA = {
  eyebrow: 'Chứng nhận và Giải thưởng',
  title: 'Kiến tạo chuẩn mực cho tương lai xanh',
  subtitle:
    'Những danh hiệu được ghi nhận trong nước và quốc tế là minh chứng cho nỗ lực của FUWA3E trong việc theo đuổi tiêu chuẩn chất lượng, thúc đẩy sản xuất có trách nhiệm và kiến tạo giá trị bền vững.',
  heroImageUrl: '/images/about/cert-award-banner.webp',
  items: [
    {
      id: 'hvnclc',
      anchorLabel: 'Hàng Việt Nam chất lượng cao',
      shortLabel: 'HÀNG VIỆT NAM CHẤT LƯỢNG CAO',
      name: 'Hàng Việt Nam chất lượng cao',
      issuer: 'Hội Doanh nghiệp Hàng Việt Nam Chất Lượng Cao TP.HCM',
      year: '2026',
      summary:
        'Danh hiệu Hàng Việt Nam Chất lượng cao do người tiêu dùng bình chọn là sự ghi nhận dành cho những sản phẩm Việt Nam được thị trường tin tưởng. Chương trình do Hội Doanh nghiệp Hàng Việt Nam Chất lượng cao TP.HCM tổ chức, dựa trên kết quả khảo sát và bình chọn từ người tiêu dùng. Với FUWA3E, danh hiệu này ghi nhận hành trình phát triển các giải pháp làm sạch sinh học từ nguồn nguyên liệu bản địa, đồng thời khẳng định sự tin tưởng của người tiêu dùng đối với chất lượng và giá trị thương hiệu Việt.',
      details: [],
      imageUrl: '/images/certifications/hvnclc.webp',
    },
    {
      id: 'vegan',
      anchorLabel: 'The Vegan Society',
      shortLabel: 'THE VEGAN SOCIETY',
      name: 'The Vegan Society',
      issuer: 'The Vegan Society (Vương quốc Anh)',
      year: 'Quốc tế',
      summary:
        'Được phát triển bởi The Vegan Society - tổ chức tiên phong đặt nền móng cho phong trào thuần chay trên thế giới từ năm 1944, Vegan Trademark là một trong những hệ thống chứng nhận thuần chay quốc tế có uy tín lâu đời. Các sản phẩm đăng ký phải đáp ứng những tiêu chí nghiêm ngặt về thành phần không có nguồn gốc động vật, không thử nghiệm trên động vật và kiểm soát nguy cơ nhiễm chéo trong quá trình sản xuất. Đây là minh chứng cho định hướng phát triển giải pháp làm sạch tôn trọng sự sống và hướng đến tiêu dùng có trách nhiệm.',
      details: [],
      imageUrl: '/images/certifications/vegan.webp',
    },
    {
      id: 'ocop',
      anchorLabel: 'One Commune One Product',
      shortLabel: 'OCOP 4 SAO 2020 - 2021',
      name: 'One Commune One Product',
      issuer: 'Chương trình OCOP Việt Nam',
      year: '2020 - 2021',
      summary:
        'Là chương trình phát triển kinh tế khu vực nông thôn trên phạm vi quốc gia, OCOP hướng đến nâng cao giá trị sản phẩm địa phương thông qua các tiêu chí về chất lượng, năng lực sản xuất, khả năng tiếp thị và giá trị cộng đồng. Các sản phẩm Nước giặt FUWA3E (2020) và Nước lau sàn FUWA3E (2021) được công nhận đạt OCOP 4 sao. Đây là sự ghi nhận đối với chất lượng sản phẩm và nỗ lực khai thác nguồn nguyên liệu bản địa, đưa những sáng kiến sinh học Việt Nam trở thành sản phẩm thiết thực trong đời sống.',
      details: [],
      imageUrl: '/images/certifications/ocop.webp',
    },
    {
      id: 'haccp',
      anchorLabel: 'HACCP Codex 2020',
      shortLabel: 'HACCP CODEX 2020 (CXC 1-1969)',
      name: 'HACCP Codex 2020 (CXC 1-1969)',
      issuer: 'Codex Alimentarius (FAO & WHO)',
      year: 'Codex 2020',
      summary:
        'Được xây dựng trong khuôn khổ Codex Alimentarius của FAO và WHO, HACCP là hệ thống phân tích mối nguy và kiểm soát các điểm tới hạn, được sử dụng rộng rãi trong quản lý an toàn và hệ sinh sản xuất. Hệ thống của FUWA Biotech được đánh giá và xác nhận phù hợp với các yêu cầu của HACCP CODEX 2020 (CXC 1-1969). Đây là cơ sở quan trọng giúp doanh nghiệp tăng cường kiểm soát các mối nguy, chuẩn hóa hoạt động vận hành và nâng cao tính nhất quán trong quản lý sản xuất.',
      details: [],
      imageUrl: '/images/certifications/haccp.webp',
    },
    {
      id: 'iso-9001',
      anchorLabel: 'ISO 9001:2015',
      shortLabel: 'ISO 9001:2015',
      name: 'ISO 9001:2015',
      issuer: 'Tổ chức Tiêu chuẩn hóa Quốc tế (ISO)',
      year: 'ISO 9001:2015',
      summary:
        'Được ban hành bởi Tổ chức Tiêu chuẩn hóa Quốc tế (ISO), ISO 9001 là tiêu chuẩn quản lý chất lượng được áp dụng rộng rãi trên toàn cầu, dành cho các tổ chức thuộc nhiều lĩnh vực và quy mô khác nhau. Hệ thống quản lý chất lượng của FUWA Biotech được đánh giá và xác nhận phù hợp với các yêu cầu ISO 9001:2015. Chứng nhận thể hiện cam kết của doanh nghiệp trong việc kiểm soát quy trình, duy trì chất lượng sản phẩm và không ngừng cải tiến để đáp ứng kỳ vọng của khách hàng.',
      details: [],
      imageUrl: '/images/certifications/iso-9001.webp',
    },
  ] satisfies CertificationDetail[],
};

export interface AwardDetail {
  id: string;
  year: string;
  anchorLabel: string;
  shortLabel: string;
  subtitle: string;
  title: string;
  organization: string;
  description: string;
  impact?: string;
  imageUrl: string;
}

export const AWARDS_PAGE_DATA = {
  eyebrow: 'Chứng nhận và Giải thưởng',
  title: 'Mỗi ghi nhận là một động lực để tạo nên giá trị lớn hơn',
  subtitle:
    'Trên hành trình kiến tạo các giải pháp làm sạch sinh học từ nguyên liệu bản địa, FUWA3E từng bước được ghi nhận tại nhiều giải thưởng và chương trình đổi mới sáng tạo trong nước và quốc tế.',
  heroImageUrl: '/images/about/cert-award-banner.webp',
  items: [
    {
      id: 'climate-launchpad-2024',
      year: '2024',
      anchorLabel: 'ClimateLaunchpad 2024',
      shortLabel: 'CLIMATELAUNCHPAD',
      title: 'ClimateLaunchpad 2024',
      subtitle: 'QUÁN QUÂN KHU VỰC CHÂU Á – THÁI BÌNH DƯƠNG VÀ CHÂU PHI',
      organization: 'Climate-KIC',
      description:
        'Đây là cuộc thi tìm kiếm và thúc đẩy những sáng kiến khởi nghiệp có tiềm năng ứng phó với biến đổi khí hậu quy mô toàn cầu, do Climate-KIC tổ chức. FUWA Biotech xuất sắc giành vị trí Quán quân Chung kết khu vực châu Á – Thái Bình Dương và châu Phi năm 2024, vượt qua các đội thi đến từ 15 quốc gia. Thành tựu này ghi nhận tiềm năng đổi mới của giải pháp chuyển hóa vỏ dứa thành chế phẩm làm sạch sinh học, góp phần giải quyết bài toán phụ phẩm nông nghiệp và ô nhiễm môi trường.',
      imageUrl: '/images/awards/climate-launchpad.webp',
    },
    {
      id: 'sbc-2024',
      year: '2024',
      anchorLabel: 'Social Business Creation',
      shortLabel: 'SOCIAL BUSINESS CREATION',
      title: 'Social Business Creation 2024',
      subtitle: 'GIẢI NHÌ',
      organization: 'Social Business Creation',
      description:
        'Social Business Creation (SBC) là cuộc thi quốc tế thúc đẩy các mô hình kinh doanh giải quyết những thách thức xã hội và môi trường thông qua đổi mới sáng tạo. FUWA Biotech đạt Giải Nhì năm 2024, ghi dấu năng lực phát triển mô hình kinh doanh kết hợp giữa hiệu quả thương mại và giá trị xã hội. Đây là sự ghi nhận cho định hướng ứng dụng công nghệ sinh học, tận dụng phụ phẩm nông nghiệp và thúc đẩy kinh tế tuần hoàn trong lĩnh vực sản phẩm làm sạch.',
      imageUrl: '/images/awards/sbc.webp',
    },
    {
      id: 'human-act-prize-2024',
      year: '2024',
      anchorLabel: 'Human Act Prize',
      shortLabel: 'HUMAN ACT PRIZE',
      title: 'Human Act Prize 2024',
      subtitle: 'GIẢI THƯỞNG HÀNH ĐỘNG VÌ CỘNG ĐỒNG',
      organization: 'Báo Nhân Dân',
      description:
        'Được tổ chức bởi Báo Nhân Dân cùng sự đồng hành của các cơ quan, tổ chức và doanh nghiệp, Human Act Prize là giải thưởng tôn vinh những sáng kiến và hành động có đóng góp tích cực cho cộng đồng. Năm 2024, sản phẩm tẩy rửa sinh học từ vỏ dứa FUWA3E được vinh danh tại hạng mục Sản phẩm/Dịch vụ vì môi trường. Giải thưởng ghi nhận nỗ lực đưa giải pháp làm sạch gắn với mô hình kinh tế tuần hoàn vào đời sống, đồng thời lan tỏa ý thức tiêu dùng có trách nhiệm và bảo vệ hệ sinh thái.',
      imageUrl: '/images/awards/human-act-prize.webp',
    },
    {
      id: 'ecothon-2024',
      year: '2024',
      anchorLabel: 'Ecothon',
      shortLabel: 'ECOTHON',
      title: 'Ecothon 2024',
      subtitle: 'GIẢI NHẤT',
      organization: 'Ecothon Vietnam',
      description:
        'Ecothon là sân chơi thúc đẩy các ý tưởng kinh doanh đổi mới sáng tạo gắn với các Mục tiêu Phát triển Bền vững của Liên Hợp Quốc. FUWA Biotech xuất sắc đạt Giải Nhất năm 2024 với mô hình kinh doanh hướng đến tiêu dùng và sản xuất bền vững. Thành tựu này tiếp tục khẳng định tiềm năng của giải pháp tận dụng phụ phẩm nông nghiệp, ứng dụng công nghệ sinh học và phát triển sản phẩm làm sạch theo định hướng kinh tế tuần hoàn.',
      imageUrl: '/images/awards/ecothon.webp',
    },
    {
      id: 'sib-2023',
      year: '2023',
      anchorLabel: 'Social Impact Businesses',
      shortLabel: 'SOCIAL IMPACT BUSINESSES',
      title: 'Social Impact Businesses 2023',
      subtitle: 'TOP 30 DOANH NGHIỆP TẠO TÁC ĐỘNG XÃ HỘI TIÊU BIỂU',
      organization: 'UNDP Việt Nam',
      description:
        'Sáng kiến hỗ trợ Doanh nghiệp tạo tác động xã hội (SIB) tại Việt Nam được triển khai với sự đồng hành của Chương trình Phát triển Liên Hợp Quốc (UNDP) và các đối tác. FUWA Biotech được ghi nhận trong Top 30 doanh nghiệp tạo tác động xã hội tiêu biểu năm 2023. Đây là sự công nhận đối với mô hình kinh doanh kết hợp mục tiêu phát triển kinh tế với giải quyết các vấn đề xã hội và môi trường, thông qua việc nâng cao giá trị phụ phẩm nông nghiệp và thúc đẩy các giải pháp tiêu dùng xanh.',
      imageUrl: '/images/awards/sib-connect.webp',
    },
    {
      id: 'phu-nu-2021',
      year: '2021',
      anchorLabel: 'Ngày Phụ nữ Sáng tạo - Khởi nghiệp',
      shortLabel: 'NGÀY PHỤ NỮ SÁNG TẠO - KHỞI NGHIỆP',
      title: 'Ngày Phụ nữ Sáng tạo - Khởi nghiệp 2021',
      subtitle: 'BẰNG KHEN CỦA HỘI LIÊN HIỆP PHỤ NỮ TỈNH THANH HÓA',
      organization: 'Hội Liên hiệp Phụ nữ tỉnh Thanh Hóa',
      description:
        'Tại chương trình Ngày Phụ nữ Sáng tạo – Khởi nghiệp 2021, FUWA được Hội Liên hiệp Phụ nữ tỉnh Thanh Hóa trao tặng bằng khen cho ý tưởng và sản phẩm đạt giải xuất sắc tiêu biểu. Sự ghi nhận này khuyến khích tinh thần đổi mới sáng tạo, khởi nghiệp và phát triển kinh tế gắn với nguồn lực địa phương, đồng thời tiếp thêm động lực để FUWA3E theo đuổi hành trình đưa giá trị nông sản Việt vào những giải pháp thiết thực cho đời sống.',
      imageUrl: '/images/awards/lhpnvn.webp',
    },
    {
      id: 'youth-colab-2020',
      year: '2020',
      anchorLabel: 'Youth Co:Lab',
      shortLabel: 'YOUTH CO:LAB',
      title: 'Youth Co:Lab 2020',
      subtitle: 'Á QUÂN',
      organization: 'UNDP & Citi Foundation',
      description:
        'Youth Co:Lab là sáng kiến phát triển khởi nghiệp thanh niên do Chương trình Phát triển Liên Hợp Quốc (UNDP) và Quỹ Citi Foundation đồng khởi xướng, thúc đẩy các sáng kiến kinh doanh gắn với Mục tiêu Phát triển Bền vững. FUWA đạt vị trí First Runner-up tại cuộc thi Youth Co:Lab 2020 tại Việt Nam. Thành tích ghi nhận tiềm năng của mô hình khởi nghiệp ứng dụng công nghệ sinh học, biến phụ phẩm nông nghiệp thành sản phẩm có giá trị và tạo tác động tích cực đến môi trường.',
      imageUrl: '/images/awards/youth-colab.webp',
    },
    {
      id: 'blue-venture-2020',
      year: '2020',
      anchorLabel: 'Blue Venture Award',
      shortLabel: 'BLUE VENTURE AWARD',
      title: 'Blue Venture Award 2020',
      subtitle: 'TOP 10 DOANH NHÂN CỘNG ĐỒNG',
      organization: 'Blue Venture Award',
      description:
        'Blue Venture Award là chương trình ghi nhận và thúc đẩy các mô hình kinh doanh tạo tác động tích cực cho cộng đồng. FUWA được vinh danh trong Top 10 Doanh nhân Cộng đồng năm 2020, ghi nhận định hướng phát triển doanh nghiệp gắn với trách nhiệm xã hội và môi trường. Đây là một trong những dấu mốc đầu tiên khẳng định tinh thần khởi nghiệp vì cộng đồng của FUWA3E.',
      imageUrl: '/images/awards/blue-venture.webp',
    },
    {
      id: 'techfest-2020',
      year: '2020',
      anchorLabel: 'TechFest Vietnam',
      shortLabel: 'TECHFEST VIETNAM',
      title: 'TechFest Vietnam 2020',
      subtitle: 'TOP 20',
      organization: 'TechFest Vietnam',
      description:
        'Đây là ngày hội Khởi nghiệp đổi mới sáng tạo quốc gia, quy tụ các doanh nghiệp khởi nghiệp, nhà đầu tư, chuyên gia và tổ chức hỗ trợ đổi mới sáng tạo. FUWA góp mặt trong Top 20 cuộc thi Tìm kiếm tài năng khởi nghiệp đổi mới sáng tạo quốc gia năm 2020. Thành tích đánh dấu sự ghi nhận đối với ý tưởng ứng dụng công nghệ sinh học vào lĩnh vực sản phẩm làm sạch, mở ra cơ hội kết nối và phát triển mô hình kinh doanh đổi mới sáng tạo tại Việt Nam.',
      imageUrl: '/images/awards/techfest.webp',
    },
  ] satisfies AwardDetail[],
};

export interface EnzymeTypeCard {
  name: string;
  target: string;
  role: string;
  imageUrl: string;
}

export const ECO_ENZYME_ORIGIN_DATA = {
  eyebrow: 'KHỞI NGUỒN TỪ ĐỒI DỨA XỨ THANH',
  title: 'Khởi nguồn từ những điều nhỏ bé',
  subtitle:
    'Enzyme là những chất xúc tác sinh học có khả năng thúc đẩy các phản ứng phân giải tự nhiên. Mỗi enzyme nhận diện và tác động lên những nhóm hợp chất nhất định, giúp chuyển hóa cấu trúc hữu cơ phức tạp thành phần tử đơn giản hơn. Ứng dụng nguyên lý này, FUWA3E phát triển giải pháp làm sạch dựa trên Eco-Enzyme lên men từ vỏ dứa. Thay vì chỉ tác động lên bề mặt vết bẩn, hệ enzyme hỗ trợ phân giải các cặn bẩn hữu cơ, kết hợp cùng những thành phần làm sạch khác để đưa bụi bẩn, dầu mỡ ra khỏi bề mặt.',
  heroImageUrl: '/images/about/eco-origin-hero.webp',
  whatIsTitle: 'Eco-enzyme là gì?',
  whatIsEyebrow: 'HIỂU ĐƠN GIẢN VỀ ECO-ENZYME',
  whatIsParagraphs: [
    'Eco-Enzyme là một giải pháp phức tạp được tạo ra từ quá trình lên men vỏ dứa, đường và nước. Eco-Enzyme không chỉ có đặc tính làm sạch vượt trội mà còn có nguồn gốc hoàn toàn từ thực vật nên an toàn cho cả con người sử dụng và môi trường.',
    'Việc bổ sung enzyme trong các sản phẩm tẩy rửa giúp cải thiện hiệu quả và cũng làm cho quy trình trở nên thân thiện với môi trường hơn, và do đó các nhà sản xuất chất tẩy rửa sẵn sàng cập nhật các sản phẩm có thêm công thức enzyme.',
    'Với sự quan tâm cao độ của người tiêu dùng đối với kỹ thuật sinh học mới đang dần phát triển, chất tẩy rửa enzyme ngày càng trở nên phổ biến trên toàn cầu, điều này cho thấy sự thành công của ứng dụng enzyme trong ngành công nghiệp tẩy rửa.',
  ],
  enzymeTypes: [
    {
      name: 'Amylases',
      target: 'Trị vết bẩn từ nước sốt',
      role: 'Phân giải tinh bột, cơm nguội và nước sốt bám dính nhanh chóng.',
      imageUrl: '/images/about/story-journey-1.webp',
    },
    {
      name: 'Pectinases',
      target: 'Trị cặn bẩn từ trái cây, rau củ',
      role: 'Loại bỏ nhựa trái cây, lớp sáp và vết bám thực vật tự nhiên.',
      imageUrl: '/images/about/story-journey-2.webp',
    },
    {
      name: 'Proteases',
      target: 'Trị vết bẩn từ trứng, sữa',
      role: 'Phân cắt vết bẩn gốc đạm như trứng, sữa, mồ hôi và mùi tanh.',
      imageUrl: '/images/about/story-journey-3.webp',
    },
    {
      name: 'Cellulases',
      target: 'Trị cặn bẩn từ xơ thực vật',
      role: 'Giữ sợi vải sạch thoáng, loại bỏ cặn bám thực vật dịu nhẹ.',
      imageUrl: '/images/about/mission-hero.webp',
    },
  ] satisfies EnzymeTypeCard[],
  mechanismSteps: [
    {
      step: '01',
      title: 'Nhận diện và phân giải',
      description:
        'Enzyme tác động lên những hợp chất hữu cơ phù hợp với đặc tính, phân giải các phân tử lớn thành các phân tử nhỏ hơn. Axit lactic và axit axetic giúp làm bong các vết bẩn do nước trên các bề mặt.',
    },
    {
      step: '02',
      title: 'Hỗ trợ tách vết bẩn',
      description:
        'Các chất hoạt động bề mặt có nguồn gốc thực vật làm giảm sức căng bề mặt của nước, hòa tan lớp dầu mỡ và bao quanh bụi bẩn đã được làm bong ra trước đó.',
    },
    {
      step: '03',
      title: 'Cuốn trôi và làm sạch toàn diện',
      description:
        'Nước trong quá trình lau rửa giúp cuốn trôi các thành phần bụi bẩn, trả lại bề mặt sạch sẽ. Tinh dầu thực vật sẽ tỏa hương thơm tự nhiên tạo mùi dễ chịu.',
    },
  ],
};

export const ECO_ENZYME_PROCESS_DATA = {
  eyebrow: 'QUY TRÌNH LÊN MEN',
  title: 'Từ vỏ dứa đến chiến binh sinh học',
  subtitle:
    'Thông qua quá trình ngâm ủ và lên men tự nhiên cùng đường và nước trong khoảng 3 tháng, nguyên liệu ban đầu dần chuyển hóa thành chế phẩm sinh học, trở thành nền tảng cho các giải pháp làm sạch của thương hiệu FUWA3E.',
  heroImageUrl: '/images/home/rebirth-story.webp',
  stages: [
    {
      day: '01',
      label: 'CHUẨN BỊ',
      title: 'Tuyển chọn và ngâm ủ',
      description:
        'Phụ phẩm vỏ dứa được thu gom sau quá trình chế biến nông sản. Sau đó, được phân loại và làm sạch nhằm loại bỏ những phần không đạt yêu cầu. Vỏ dứa tươi sau sơ chế được đặt trong các bồn ngâm ủ kín gió. Đường trong vỏ cung cấp năng lượng cho các chủng nấm men và vi khuẩn tự nhiên hoạt động. Việc ngăn không khí giúp loại bỏ oxy, nhờ đó các vi sinh vật có lợi phát triển mạnh và đảm bảo vỏ dứa không bị hư hỏng. Trong suốt thời gian này, các bồn ngâm ủ được khuấy đảo và kiểm tra thường xuyên nhằm theo dõi quá trình lên men, duy trì điều kiện sản xuất phù hợp.',
    },
    {
      day: '30',
      label: 'CHUYỂN HÓA',
      title: 'Vi sinh vật bản địa kích hoạt lên men',
      description:
        'Sau 30 ngày ngâm ủ, hệ vi sinh vật có lợi chuyển hóa đường tự nhiên và vỏ dứa thành phức hợp axit hữu cơ cùng các enzyme sinh học Amylases, Pectinases, Proteases và Cellulases.',
    },
    {
      day: '60',
      label: 'CHÍN MUỒI',
      title: 'Ổn định độ pH và hoạt tính sinh học',
      description:
        'Ở mốc 60 ngày, dịch chiết Eco-Enzyme bước vào giai đoạn ổn định độ pH tự nhiên, hương dứa lên men dịu nhẹ và đạt hoạt lực phân giải vết bẩn hữu cơ tối ưu.',
    },
    {
      day: '90',
      label: 'ĐẾN TAY BẠN',
      title: 'Lọc tinh, phối trộn và chiết rót chuẩn ISO',
      description:
        'Dịch Eco-Enzyme chín muồi sau 90 ngày được lọc tinh nhiều tầng, cân bằng pH, phối trộn cùng chất hoạt động bề mặt gốc thực vật và tinh dầu tự nhiên trước khi kiểm định HACCP & ISO 9001:2015.',
    },
  ] satisfies FermentationStage[],
  qualityChecks: [
    {
      title: 'Kiểm soát nguyên liệu đầu vào',
      description:
        '100% vỏ dứa tươi thu gom sau chế biến nông sản tại Thanh Hóa, phân loại sạch kỹ trước khi ngâm ủ.',
    },
    {
      title: 'Đo pH & hoạt tính định kỳ',
      description:
        'Mỗi bồn ủ được gắn mã lô, khuấy đảo và kiểm tra độ pH suốt 90 ngày lên men tự nhiên.',
    },
    {
      title: 'Kiểm nghiệm vi sinh trước đóng chai',
      description:
        'Đạt chuẩn an toàn da liễu và hệ thống quản lý chất lượng HACCP Codex 2020 & ISO 9001:2015.',
    },
  ],
};
