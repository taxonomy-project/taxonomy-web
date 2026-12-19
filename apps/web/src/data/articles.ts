import type {
  Article,
  ArticleCategorySlug,
  ArticleContentBlock,
  ArticleHeading,
  ArticleSubcategorySlug,
} from './types';
import {
  createPlaceholderImage,
  type PlaceholderTone,
} from '../lib/placeholder-image';
import { ROUTES, type BlogCategoryRouteSlug } from '../lib/routes';

export interface BlogCategoryCardMeta {
  slug: BlogCategoryRouteSlug;
  title: string;
  description: string;
  href: string;
  imageUrl: string;
}

export interface BlogSubcategoryMeta {
  slug: ArticleSubcategorySlug;
  label: string;
  parent: ArticleCategorySlug;
}

export const BLOG_CATEGORY_LABELS: Record<BlogCategoryRouteSlug, string> = {
  'tat-ca': 'Tất cả bài viết',
  'cam-nang': 'Cẩm nang sản phẩm tẩy rửa',
  'meo-vat': 'Mẹo vệ sinh nhà cửa',
  'tin-tuc': 'Tin tức - Sự kiện',
};

export const BLOG_SUBCATEGORIES: BlogSubcategoryMeta[] = [
  {
    slug: 'san-pham-tay-rua',
    label: 'Sản phẩm tẩy rửa',
    parent: 'cam-nang',
  },
  {
    slug: 'danh-gia-an-toan',
    label: 'Đánh giá an toàn',
    parent: 'cam-nang',
  },
  {
    slug: 'meo-ve-sinh-nha-bep',
    label: 'Mẹo vệ sinh nhà bếp',
    parent: 'meo-vat',
  },
  {
    slug: 'meo-don-dep-nha-cua',
    label: 'Mẹo dọn dẹp nhà cửa',
    parent: 'meo-vat',
  },
  {
    slug: 'meo-giat-giu',
    label: 'Mẹo giặt giũ và chăm sóc quần áo',
    parent: 'meo-vat',
  },
  {
    slug: 'tin-tuc-su-kien',
    label: 'Tin tức - Sự kiện',
    parent: 'tin-tuc',
  },
];

export const BLOG_CATEGORY_CARDS: BlogCategoryCardMeta[] = [
  {
    slug: 'tat-ca',
    title: 'Tất cả bài viết',
    description:
      'Trọn bộ 32 bài cẩm nang, mẹo vệ sinh xanh và tin tức cập nhật mới nhất từ cộng đồng FUWA3E.',
    href: ROUTES.BLOG_ALL,
    imageUrl: createPlaceholderImage({
      label: 'Tất cả 32 bài viết',
      subtitle: 'Kho kiến thức sống xanh',
      width: 720,
      height: 360,
      tone: 'yellow',
    }),
  },
  {
    slug: 'cam-nang',
    title: 'Cẩm nang sản phẩm tẩy rửa',
    description:
      'Hướng dẫn đọc bảng thành phần, phân biệt tẩy rửa sinh học và đánh giá an toàn chuẩn khoa học.',
    href: ROUTES.BLOG_CATEGORY('cam-nang'),
    imageUrl: createPlaceholderImage({
      label: 'Cẩm nang sản phẩm tẩy rửa',
      subtitle: '12 bài chuyên sâu',
      width: 720,
      height: 360,
      tone: 'green',
    }),
  },
  {
    slug: 'meo-vat',
    title: 'Mẹo vệ sinh nhà cửa',
    description:
      '18 bí quyết thực tế giữ gian bếp sạch mùi, sàn nhà sáng bóng và quần áo bền đẹp không hóa chất.',
    href: ROUTES.BLOG_CATEGORY('meo-vat'),
    imageUrl: createPlaceholderImage({
      label: 'Mẹo vệ sinh nhà cửa',
      subtitle: '18 mẹo ứng dụng ngay',
      width: 720,
      height: 360,
      tone: 'cream',
    }),
  },
  {
    slug: 'tin-tuc',
    title: 'Tin tức - Sự kiện',
    description:
      'Cập nhật hành trình tái sinh vỏ dứa, mở rộng hơn 200 trạm Refill và các hoạt động vì cộng đồng.',
    href: ROUTES.BLOG_CATEGORY('tin-tuc'),
    imageUrl: createPlaceholderImage({
      label: 'Tin tức - Sự kiện',
      subtitle: 'Hành trình FUWA3E',
      width: 720,
      height: 360,
      tone: 'yellow',
    }),
  },
];

interface RawArticleSeed {
  id: string;
  slug: string;
  title: string;
  category: ArticleCategorySlug;
  subcategory: ArticleSubcategorySlug;
  publishedAt: string;
  readTimeMinutes: number;
  isFeatured?: boolean;
  excerpt: string;
  focusTopic: string;
  keyPoints: string[];
  practicalTips: string[];
  calloutText: string;
}

const SUBCATEGORY_LABEL_MAP: Record<ArticleSubcategorySlug, string> = {
  'san-pham-tay-rua': 'Sản phẩm tẩy rửa',
  'danh-gia-an-toan': 'Đánh giá an toàn',
  'meo-ve-sinh-nha-bep': 'Mẹo vệ sinh nhà bếp',
  'meo-don-dep-nha-cua': 'Mẹo dọn dẹp nhà cửa',
  'meo-giat-giu': 'Mẹo giặt giũ và chăm sóc quần áo',
  'tin-tuc-su-kien': 'Tin tức - Sự kiện',
};

const CATEGORY_TONE_MAP: Record<ArticleCategorySlug, PlaceholderTone> = {
  'cam-nang': 'green',
  'meo-vat': 'yellow',
  'tin-tuc': 'cream',
};

function buildArticle(seed: RawArticleSeed): Article {
  const categoryLabel = BLOG_CATEGORY_LABELS[seed.category];
  const subcategoryLabel = SUBCATEGORY_LABEL_MAP[seed.subcategory];
  const tone = CATEGORY_TONE_MAP[seed.category];

  const headings: ArticleHeading[] = [
    {
      id: 'tong-quan',
      label: `1. Vì sao cần hiểu đúng về ${seed.focusTopic}?`,
      level: 1,
    },
    {
      id: 'phan-tich-chi-tiet',
      label: '2. Những tiêu chí và cơ chế cốt lõi cần nắm',
      level: 1,
    },
    {
      id: 'luu-y-thuc-te',
      label: 'Điểm khác biệt của giải pháp Eco-Enzyme',
      level: 2,
    },
    {
      id: 'huong-dan-ap-dung',
      label: '3. Cách áp dụng hiệu quả trong sinh hoạt gia đình',
      level: 1,
    },
    { id: 'ket-luan', label: '4. Gợi ý lựa chọn tối ưu từ FUWA3E', level: 1 },
  ];

  const blocks: ArticleContentBlock[] = [
    {
      type: 'paragraph',
      text: seed.excerpt,
    },
    {
      type: 'heading',
      id: 'tong-quan',
      level: 2,
      text: `1. Vì sao cần hiểu đúng về ${seed.focusTopic}?`,
    },
    {
      type: 'paragraph',
      text: `Trong sinh hoạt hằng ngày, các sản phẩm tẩy rửa tiếp xúc trực tiếp với da tay, bề mặt ăn uống, sàn nhà và quần áo của cả gia đình. Hiểu rõ bản chất của ${seed.focusTopic} giúp bạn tránh chọn nhầm chế phẩm chứa hóa chất tổng hợp nồng độ cao gây khô da hoặc tồn dư mùi khó chịu.`,
    },
    {
      type: 'image',
      src: createPlaceholderImage({
        label: seed.title,
        subtitle: `${subcategoryLabel} • FUWA3E`,
        width: 960,
        height: 540,
        tone,
      }),
      alt: seed.title,
      caption: `Minh họa chủ đề ${seed.focusTopic} theo chuẩn an toàn sinh học FUWA3E.`,
    },
    {
      type: 'heading',
      id: 'phan-tich-chi-tiet',
      level: 2,
      text: '2. Những tiêu chí và cơ chế cốt lõi cần nắm',
    },
    {
      type: 'paragraph',
      text: 'Thay vì chỉ nhìn vào cảm giác nhiều bọt hay mùi hương đậm, người tiêu dùng hiện đại nên đánh giá sản phẩm dựa trên bảng thành phần minh bạch, độ dịu nhẹ pH và khả năng phân hủy sinh học sau khi xả thải:',
    },
    {
      type: 'list',
      items: seed.keyPoints,
    },
    {
      type: 'heading',
      id: 'luu-y-thuc-te',
      level: 3,
      text: 'Điểm khác biệt của giải pháp Eco-Enzyme',
    },
    {
      type: 'paragraph',
      text: 'Dịch chiết Eco-Enzyme lên men 90 ngày từ vỏ dứa chứa đồng bộ các nhóm enzyme Amylase, Protease, Lipase và Pectinase. Nhờ cơ chế phân cắt chọn lọc vết bẩn hữu cơ, chế phẩm sinh học giúp làm sạch sâu mà không bào mòn bề mặt hay làm mất độ ẩm tự nhiên của làn da.',
    },
    {
      type: 'heading',
      id: 'huong-dan-ap-dung',
      level: 2,
      text: '3. Cách áp dụng hiệu quả trong sinh hoạt gia đình',
    },
    {
      type: 'list',
      items: seed.practicalTips,
    },
    {
      type: 'callout',
      title: 'Lưu ý từ chuyên gia FUWA3E',
      text: seed.calloutText,
    },
    {
      type: 'heading',
      id: 'ket-luan',
      level: 2,
      text: '4. Gợi ý lựa chọn tối ưu từ FUWA3E',
    },
    {
      type: 'paragraph',
      text: 'Bạn có thể bắt đầu từ dung tích nhỏ 100ml–500ml để trải nghiệm cảm giác sạch thoáng tự nhiên, sau đó tối ưu chi phí bằng can lớn 2L–3.8L hoặc mang vỏ chai cũ đến hơn 200 trạm Refill FUWA3E trên toàn quốc.',
    },
  ];

  return {
    id: seed.id,
    slug: seed.slug,
    title: seed.title,
    excerpt: seed.excerpt,
    category: seed.category,
    categoryLabel,
    subcategory: seed.subcategory,
    subcategoryLabel,
    author: 'Ban Biên Tập FUWA3E',
    publishedAt: seed.publishedAt,
    readTimeMinutes: seed.readTimeMinutes,
    imageUrl: createPlaceholderImage({
      label: seed.title,
      subtitle: `${subcategoryLabel} • ${seed.publishedAt}`,
      width: 800,
      height: 640,
      tone,
    }),
    isFeatured: seed.isFeatured,
    headings,
    blocks,
  };
}

// Đủ 32 bài viết khớp 100% tiêu đề thật từ gdrive-deliver-manifest.json & Figma Page 3:
// - Cẩm nang (12): Sản phẩm tẩy rửa (6) + Đánh giá an toàn (6)
// - Mẹo vặt (18): Mẹo dọn dẹp nhà cửa (6) + Mẹo giặt giũ (6) + Mẹo vệ sinh nhà bếp (6)
// - Tin tức - Sự kiện (2)
const RAW_ARTICLE_SEEDS: RawArticleSeed[] = [
  // === TIN TỨC - SỰ KIỆN (2 bài — Featured đầu tiên) ===
  {
    id: 'art-tt-01',
    slug: 'eco-enzyme-vo-dua-fuwa3e-hanh-trinh-tai-sinh-phu-pham-ben-vung',
    title: 'Eco-Enzyme vỏ dứa FUWA3E: Hành trình tái sinh phụ phẩm bền vững',
    category: 'tin-tuc',
    subcategory: 'tin-tuc-su-kien',
    publishedAt: '18/12/2026',
    readTimeMinutes: 6,
    isFeatured: true,
    excerpt:
      'Từ hàng trăm tấn vỏ dứa bị bỏ lại sau mỗi mùa chế biến nông sản tại Thanh Hóa, FUWA3E đã chuẩn hóa quy trình lên men 90 ngày để kiến tạo hệ sinh thái tẩy rửa sinh học an lành cho gia đình Việt.',
    focusTopic: 'hành trình tái sinh vỏ dứa thành Eco-Enzyme',
    keyPoints: [
      'Thu gom vỏ dứa tươi trực tiếp từ vùng nguyên liệu Thanh Hóa, tạo thêm nguồn thu cho người nông dân.',
      'Chuẩn hóa thời gian lên men 90 ngày dưới hệ thống kiểm soát chất lượng ISO 9001:2015 và HACCP.',
      'Chế phẩm sau sử dụng tiếp tục làm sạch đường ống và phân hủy sinh học an toàn cho nguồn nước.',
    ],
    practicalTips: [
      'Ưu tiên lựa chọn chế phẩm tẩy rửa sinh học có chứng nhận độc lập như The Vegan Society và HVNCLC.',
      'Tái sử dụng vỏ chai bằng cách tham gia nạp đầy tại hệ thống trạm Refill gần nhà.',
      'Chia sẻ thói quen phân loại và giảm hóa chất độc hại ngay từ gian bếp gia đình.',
    ],
    calloutText:
      'Mỗi can sản phẩm FUWA3E được sử dụng tương ứng với hàng trăm gam vỏ dứa nông nghiệp được tái sinh thay vì thải bỏ ra bãi rác.',
  },
  {
    id: 'art-tt-02',
    slug: 'refill-fuwa3e-hanh-trinh-song-xanh-voi-hon-200-tram-dong-day',
    title: 'Refill FUWA3E: Hành trình sống xanh với hơn 200 trạm đong đầy',
    category: 'tin-tuc',
    subcategory: 'tin-tuc-su-kien',
    publishedAt: '15/12/2026',
    readTimeMinutes: 5,
    excerpt:
      'Mạng lưới hơn 200 trạm Refill FUWA3E trải dài khắp các tỉnh thành giúp người tiêu dùng tiết kiệm đến 20–30% chi phí và cắt giảm hàng chục nghìn vỏ chai nhựa dùng một lần.',
    focusTopic: 'mô hình trạm đong đầy Refill FUWA3E',
    keyPoints: [
      'Khách hàng chỉ cần mang chai sạch sẵn có tại nhà tới trạm Refill để đong đúng dung tích cần dùng.',
      'Chất lượng sản phẩm tại trạm Refill đồng nhất 100% với hàng đóng chai niêm phong tại nhà máy.',
      'Góp phần thiết thực giảm rác thải nhựa bao bì trong ngành hàng chăm sóc nhà cửa.',
    ],
    practicalTips: [
      'Tráng sạch và để ráo hoàn toàn vỏ chai trước khi mang tới trạm đong đầy.',
      'Ghi chú tên sản phẩm lên thân chai để tránh nhầm lẫn giữa nước rửa chén, nước lau sàn và nước giặt.',
      'Liên hệ hotline 0326.891.257 để tra cứu địa chỉ trạm Refill gần khu vực sinh sống nhất.',
    ],
    calloutText:
      'Chỉ cần giữ lại 1 vỏ chai nhựa và Refill 10 lần trong năm, gia đình bạn đã giảm ngay 10 chai nhựa dùng một lần ra môi trường.',
  },

  // === CẨM NANG: SẢN PHẨM TẨY RỬA (6 bài) ===
  {
    id: 'art-cn-01',
    slug: 'cach-doc-nhan-thanh-phan-san-pham-fuwa3e-bio-chuan-xac',
    title: 'Cách đọc nhãn thành phần sản phẩm FUWA3E Bio chuẩn xác',
    category: 'cam-nang',
    subcategory: 'san-pham-tay-rua',
    publishedAt: '12/12/2026',
    readTimeMinutes: 5,
    excerpt:
      'Hướng dẫn từng bước đọc danh sách thành phần INCI, phân biệt hoạt chất gốc thực vật với chất tẩy rửa dầu mỏ để chọn đúng sản phẩm an toàn cho gia đình.',
    focusTopic: 'cách đọc nhãn thành phần chế phẩm sinh học',
    keyPoints: [
      'Thành phần đứng đầu bảng chiếm tỷ lệ cao nhất — ở FUWA3E luôn là dịch chiết Eco-Enzyme vỏ dứa lên men tự nhiên.',
      'Nhận diện chất hoạt động bề mặt dịu nhẹ gốc thực vật như Coco Glucoside, Decyl Glucoside thay vì SLS/SLES mạnh.',
      'Kiểm tra mục hương liệu: tinh dầu thiên nhiên (cam, sả chanh, bạc hà) khác hoàn toàn hương liệu tổng hợp (Fragrance/Parfum).',
    ],
    practicalTips: [
      'Luôn lật mặt sau chai kiểm tra số lô, ngày sản xuất và thông tin đơn vị chịu trách nhiệm pháp lý.',
      'Ưu tiên sản phẩm không chứa chất tạo màu nhân tạo, Paraben và chất tẩy quang học.',
      'So sánh nồng độ sử dụng thực tế trên mỗi lần rửa/giặt thay vì chỉ nhìn vào thể tích chai.',
    ],
    calloutText:
      'Minh bạch bảng thành phần là tiêu chuẩn quan trọng nhất để phân biệt sản phẩm sinh học thật với các khẩu hiệu tiếp thị xanh.',
  },
  {
    id: 'art-cn-02',
    slug: 'san-pham-than-thien-moi-truong-fuwa3e-bio-co-gi-dac-biet',
    title: 'Sản phẩm thân thiện môi trường FUWA3E Bio có gì đặc biệt?',
    category: 'cam-nang',
    subcategory: 'san-pham-tay-rua',
    publishedAt: '10/12/2026',
    readTimeMinutes: 5,
    excerpt:
      'Khám phá 4 điểm khác biệt cốt lõi làm nên thương hiệu chế phẩm sinh học FUWA3E Bio: công nghệ lên men 90 ngày, chứng nhận thuần chay và khả năng làm sạch đường ống.',
    focusTopic: 'điểm đặc biệt của dòng sản phẩm FUWA3E Bio',
    keyPoints: [
      'Ứng dụng công nghệ lên men sinh học 90 ngày từ vỏ dứa thay vì pha trộn hóa chất tẩy mạnh.',
      'Đạt đồng thời chứng nhận quốc tế The Vegan Society, ISO 9001:2015 và HACCP Codex 2020.',
      'Giảm lượng nước xả tráng và hỗ trợ khử mùi cống rãnh sau khi sử dụng.',
    ],
    practicalTips: [
      'Dùng đúng liều lượng khuyến nghị trên nắp để phát huy tối đa hiệu quả phân giải của enzyme.',
      'Kết hợp đồng bộ các dòng rửa chén, lau sàn và giặt giũ để giữ môi trường sống ít hóa chất nhất.',
      'Bảo quản nơi thoáng mát, tránh ánh nắng gay gắt để duy trì hoạt tính enzyme ổn định.',
    ],
    calloutText:
      'Một sản phẩm thân thiện môi trường thật sự phải an toàn từ khâu nguyên liệu đầu vào, quá trình sử dụng cho tới giọt nước thải cuối cùng.',
  },
  {
    id: 'art-cn-03',
    slug: 'co-che-lam-sach-cua-xa-phong-va-nuoc-rua-tay-y-te-khac-gi',
    title: 'Cơ chế làm sạch của xà phòng và nước rửa tay y tế khác gì?',
    category: 'cam-nang',
    subcategory: 'san-pham-tay-rua',
    publishedAt: '08/12/2026',
    readTimeMinutes: 5,
    excerpt:
      'So sánh khoa học giữa xà phòng sinh học hằng ngày và dung dịch sát khuẩn y tế để dùng đúng lúc, bảo vệ hàng rào độ ẩm tự nhiên của làn da.',
    focusTopic: 'cơ chế làm sạch của xà phòng và nước rửa tay y tế',
    keyPoints: [
      'Xà phòng sinh học hoạt động bằng cách nhũ hóa và cuốn trôi bụi bẩn, dầu mỡ cùng vi khuẩn bám trên da.',
      'Nước rửa tay y tế chứa cồn hoặc hoạt chất diệt khuẩn mạnh phù hợp môi trường bệnh viện nhưng dễ gây khô da nếu lạm dụng hằng ngày.',
      'Rửa tay đúng kỹ thuật 20 giây với nước rửa tay Eco-Enzyme dịu nhẹ đủ sạch an toàn cho sinh hoạt gia đình.',
    ],
    practicalTips: [
      'Dùng nước rửa tay sinh học dịu nhẹ hằng ngày tại nhà, đặc biệt cho trẻ nhỏ trước khi ăn.',
      'Không rửa tay bằng nước quá nóng vì sẽ làm mất lớp lipid bảo vệ tự nhiên của da.',
      'Thoa kem dưỡng nhẹ nếu bạn phải rửa tay nhiều lần trong mùa hanh khô.',
    ],
    calloutText:
      'Làm sạch đúng cách quan trọng hơn việc dùng chất diệt khuẩn thật mạnh vốn có thể phá vỡ hệ vi sinh có lợi trên da tay.',
  },
  {
    id: 'art-cn-04',
    slug: 'da-tay-bi-kho-chon-nuoc-rua-tay-duong-am-cho-da-nhay-cam',
    title: 'Da tay bị khô: Chọn nước rửa tay dưỡng ẩm cho da nhạy cảm',
    category: 'cam-nang',
    subcategory: 'san-pham-tay-rua',
    publishedAt: '06/12/2026',
    readTimeMinutes: 4,
    excerpt:
      'Nguyên nhân khiến da tay bong tróc, nứt nẻ khi rửa tay thường xuyên và 4 tiêu chí chọn nước rửa tay sinh học giữ ẩm dịu nhẹ từ FUWA3E.',
    focusTopic: 'chọn nước rửa tay dưỡng ẩm cho da nhạy cảm',
    keyPoints: [
      'Tránh sản phẩm chứa chất tẩy gốc sulfate mạnh, hương liệu tổng hợp và chất bảo quản dễ gây kích ứng.',
      'Ưu tiên công thức có Glycerin thực vật và nền Eco-Enzyme cân bằng độ pH thân thiện với da.',
      'Dạng bọt tạo sẵn giúp giảm ma sát cơ học và tiết kiệm lượng dung dịch mỗi lần rửa.',
    ],
    practicalTips: [
      'Đặt chai nước rửa tay dạng bọt FUWA3E tại bồn rửa mặt và gian bếp để cả nhà sử dụng tiện lợi.',
      'Lau khô tay nhẹ nhàng bằng khăn bông sạch sau khi rửa thay vì để nước tự bay hơi gây khô da.',
      'Chọn nước rửa chén dịu nhẹ song song vì tiếp xúc hóa chất rửa bát cũng là nguyên nhân hàng đầu gây á sừng.',
    ],
    calloutText:
      'Làn da nhạy cảm phản hồi rất nhanh: chỉ sau 1–2 tuần chuyển sang tẩy rửa sinh học, cảm giác căng rát da tay sẽ giảm rõ rệt.',
  },
  {
    id: 'art-cn-05',
    slug: 'cach-lam-enzyme-tu-vo-dua-va-5-cong-thuc-tay-rua-tu-nhien',
    title: 'Cách làm enzyme từ vỏ dứa và 5 công thức tẩy rửa tự nhiên',
    category: 'cam-nang',
    subcategory: 'san-pham-tay-rua',
    publishedAt: '04/12/2026',
    readTimeMinutes: 6,
    excerpt:
      'Tìm hiểu tỷ lệ vàng 1:3:10 khi tự ủ Eco-Enzyme từ vỏ dứa tại nhà, những rủi ro thường gặp và 5 ứng dụng làm sạch tự nhiên an toàn.',
    focusTopic: 'cách làm enzyme từ vỏ dứa và ứng dụng tẩy rửa',
    keyPoints: [
      'Công thức cơ bản gồm 1 phần đường nâu : 3 phần vỏ dứa tươi : 10 phần nước sạch ủ kín trong 90 ngày.',
      'Tháng đầu tiên cần mở nắp xả khí định kỳ để tránh phồng chai do khí sinh học tạo thành.',
      'So với tự ủ thủ công, Eco-Enzyme chuẩn nhà máy FUWA3E được lọc tinh, kiểm nghiệm vi sinh và phối hoạt chất tối ưu hơn cho rửa chén/giặt giũ.',
    ],
    practicalTips: [
      'Pha loãng Eco-Enzyme tự ủ để tưới cây, thông cống hoặc khử mùi thùng rác.',
      'Không dùng hũ thủy tinh đóng nắp cứng khi tự ủ vì áp suất khí lên men có thể làm vỡ hũ.',
      'Với nhu cầu rửa bát đĩa và ngâm rau củ hằng ngày, nên chọn sản phẩm đã chuẩn hóa HACCP của FUWA3E.',
    ],
    calloutText:
      'Tự ủ Eco-Enzyme tại nhà là trải nghiệm sống xanh thú vị, còn với các bề mặt tiếp xúc thực phẩm, sản phẩm kiểm định chất lượng sẽ đảm bảo an toàn ổn định hơn.',
  },
  {
    id: 'art-cn-06',
    slug: 'phu-pham-nong-nghiep-va-4-cach-dung-baking-soda-tay-rua-tai-nha',
    title: 'Phụ phẩm nông nghiệp và 4 cách dùng baking soda tẩy rửa tại nhà',
    category: 'cam-nang',
    subcategory: 'san-pham-tay-rua',
    publishedAt: '02/12/2026',
    readTimeMinutes: 5,
    excerpt:
      'Kết hợp thông minh phụ phẩm nông nghiệp lên men và baking soda cho 4 khu vực dễ bám bẩn nhất trong nhà mà không cần tới hóa chất tẩy công nghiệp.',
    focusTopic: 'tận dụng phụ phẩm nông nghiệp và baking soda làm sạch',
    keyPoints: [
      'Baking soda có tính kiềm nhẹ hỗ trợ trung hòa mùi hôi và tạo độ ma sát mịn khi cọ rửa vết cháy khét.',
      'Không nên trộn trực tiếp giấm/axit với baking soda rồi cất trong chai kín vì phản ứng sủi bọt sẽ làm giảm hiệu quả và tăng áp suất.',
      'Kết hợp lau dọn định kỳ bằng chế phẩm Eco-Enzyme giúp giữ bề mặt sạch lâu và hạn chế bám cặn trở lại.',
    ],
    practicalTips: [
      'Khử mùi tủ lạnh: đặt chén nhỏ baking soda ở ngăn mát và thay mới mỗi tháng.',
      'Làm sạch đáy nồi cháy: rắc baking soda với chút nước ấm, ngâm 15 phút rồi rửa lại bằng nước rửa chén FUWA3E.',
      'Thông thoát bồn rửa bếp: dùng định kỳ dung dịch enzyme sinh học vào buổi tối giúp phân giải cặn mỡ.',
    ],
    calloutText:
      'Tận dụng nguyên liệu tự nhiên kết hợp chế phẩm sinh học chuẩn hóa là bộ đôi giúp ngôi nhà sạch bền vững mà chi phí rất hợp lý.',
  },

  // === CẨM NANG: ĐÁNH GIÁ AN TOÀN (6 bài) ===
  {
    id: 'art-dg-01',
    slug: 'cach-doc-gia-fuwa3e-theo-dung-tich-combo-va-giai-phap-nap-lai',
    title: 'Cách đọc giá FUWA3E theo dung tích, combo và giải pháp nạp lại',
    category: 'cam-nang',
    subcategory: 'danh-gia-an-toan',
    publishedAt: '30/11/2026',
    readTimeMinutes: 5,
    excerpt:
      'Bài toán so sánh chi phí thực tế trên từng ml giữa chai nhỏ trải nghiệm, can tiết kiệm 3.8L, Combo ưu đãi và đong đầy Refill để mua thông minh nhất.',
    focusTopic: 'tối ưu chi phí theo dung tích và giải pháp Refill FUWA3E',
    keyPoints: [
      'Chai 100ml–500ml phù hợp khách hàng lần đầu trải nghiệm hoặc mang đi du lịch.',
      'Can lớn 2L–3.8L giúp tiết kiệm 25–35% đơn giá trên mỗi lít cho gia đình dùng thường xuyên.',
      'Mua theo Combo hoặc Refill tại trạm còn tiết kiệm hơn nữa và giảm tối đa lượng nhựa thải.',
    ],
    practicalTips: [
      'Tính chi phí theo số lần sử dụng thực tế vì chế phẩm đậm đặc enzyme dùng rất dôi.',
      'Đăng ký tài khoản mới để nhận ngay voucher 5% cho đơn hàng đầu tiên.',
      'Gộp đơn từ 1.500.000đ cùng người thân để hưởng miễn phí vận chuyển toàn quốc.',
    ],
    calloutText:
      'Dùng sản phẩm sinh học không hề đắt khi bạn chọn đúng dung tích can tiết kiệm hoặc Refill định kỳ.',
  },
  {
    id: 'art-dg-02',
    slug: 'mua-fuwa3e-o-dau-cach-kiem-tra-kenh-chinh-hang-va-diem-refill',
    title: 'Mua FUWA3E ở đâu? Cách kiểm tra kênh chính hãng và điểm refill',
    category: 'cam-nang',
    subcategory: 'danh-gia-an-toan',
    publishedAt: '28/11/2026',
    readTimeMinutes: 4,
    excerpt:
      'Tổng hợp hệ thống kênh phân phối chính thức của FUWA3E, dấu hiệu nhận biết hàng chính hãng và cách tìm trạm Refill uy tín gần bạn.',
    focusTopic: 'mua FUWA3E chính hãng và tra cứu trạm Refill',
    keyPoints: [
      'Kênh chính thức gồm website FUWA3E, gian hàng Shopee Mall/Lazada Mall và hơn 200 đại lý/trạm Refill ủy quyền.',
      'Kiểm tra tem nhãn đầy đủ thông tin Công ty TNHH FUWA Biotech, số GPĐKKD, số lô và hạn dùng.',
      'Cảnh giác với các trang mạo danh bán phá giá bất thường hoặc yêu cầu chuyển khoản đặt cọc cá nhân.',
    ],
    practicalTips: [
      'Đặt hàng trực tiếp trên website để đảm bảo hàng mới xuất xưởng và hưởng đầy đủ chính sách đổi trả 7 ngày.',
      'Lưu hotline chính thức 0326.891.257 để xác minh đại lý khi cần.',
      'Kiểm tra niêm phong nắp chai và tình trạng ngoại quan ngay khi nhận hàng.',
    ],
    calloutText:
      'Chỉ mua từ kênh phân phối chính hãng để đảm bảo hoạt tính sinh học tươi mới và nhận trọn vẹn bảo hành chất lượng từ nhà sản xuất.',
  },
  {
    id: 'art-dg-03',
    slug: 'fuwa3e-khac-gi-cach-nhan-dien-greenwashing-bang-du-lieu',
    title: 'FUWA3E khác gì? Cách nhận diện greenwashing bằng dữ liệu',
    category: 'cam-nang',
    subcategory: 'danh-gia-an-toan',
    publishedAt: '26/11/2026',
    readTimeMinutes: 6,
    excerpt:
      'Greenwashing (tẩy xanh giả tạo) ngày càng tinh vi trên bao bì tiêu dùng. Đây là 5 câu hỏi dữ liệu giúp bạn kiểm chứng một sản phẩm có thật sự sinh học hay không.',
    focusTopic: 'nhận diện greenwashing bằng dữ liệu kiểm chứng',
    keyPoints: [
      'Nhãn chỉ in hình chiếc lá hoặc chữ “Eco/Organic” nhưng không công khai đầy đủ bảng thành phần là dấu hiệu cảnh báo đầu tiên.',
      'Kiểm tra chứng nhận từ bên thứ ba độc lập (The Vegan Society, ISO 9001:2015, HACCP) thay vì tem tự thiết kế.',
      'Xem xét cả vòng đời bao bì: thương hiệu xanh thật sự luôn có giải pháp can lớn hoặc trạm Refill giảm nhựa.',
    ],
    practicalTips: [
      'Đọc kỹ tỷ lệ nguyên liệu có nguồn gốc tự nhiên và phương pháp sản xuất công bố trên website hãng.',
      'Đặt câu hỏi trực tiếp cho bộ phận CSKH về phiếu kiểm nghiệm lô sản phẩm nếu bạn còn băn khoăn.',
      'Ưu tiên thương hiệu có nhà máy, địa chỉ pháp nhân và lịch sử hoạt động minh bạch.',
    ],
    calloutText:
      'FUWA3E chào đón mọi câu hỏi kiểm chứng về thành phần và giấy kiểm định — sự minh bạch là nền tảng của niềm tin bền vững.',
  },
  {
    id: 'art-dg-04',
    slug: 'fuwa3e-co-tot-khong-doc-giay-kiem-dinh-chat-luong-san-pham',
    title: 'FUWA3E có tốt không? Đọc giấy kiểm định chất lượng sản phẩm',
    category: 'cam-nang',
    subcategory: 'danh-gia-an-toan',
    publishedAt: '24/11/2026',
    readTimeMinutes: 5,
    excerpt:
      'Giải mã các chỉ số quan trọng trên phiếu kiểm nghiệm an toàn vi sinh, kim loại nặng, độ pH và tiêu chuẩn HACCP/ISO của chế phẩm sinh học FUWA3E.',
    focusTopic: 'đọc hiểu giấy kiểm định chất lượng FUWA3E',
    keyPoints: [
      'Chỉ tiêu vi sinh vật gây hại và kim loại nặng đều đạt ngưỡng an toàn cho phép theo tiêu chuẩn hiện hành.',
      'Độ pH cân bằng dịu nhẹ giúp bảo vệ da tay khi sử dụng thường xuyên mà vẫn giữ hiệu lực làm sạch.',
      'Quy trình sản xuất kiểm soát theo ISO 9001:2015 và HACCP Codex 2020 bảo đảm chất lượng đồng nhất.',
    ],
    practicalTips: [
      'Tham khảo mục Chứng nhận trên website để xem tổng quan 5 chứng nhận trọng yếu của FUWA3E.',
      'Đối chiếu đúng nhu cầu sử dụng (rửa tay, rửa chén máy, giặt đồ lót...) để đạt trải nghiệm hài lòng nhất.',
      'Đọc đánh giá thực tế từ khách hàng có cùng nhu cầu (da nhạy cảm, nhà có bé nhỏ).',
    ],
    calloutText:
      'Chất lượng của FUWA3E được chứng minh song song bằng cả hồ sơ kiểm định khoa học lẫn hàng trăm nghìn gia đình tin dùng mỗi ngày.',
  },
  {
    id: 'art-dg-05',
    slug: 'nuoc-giat-fuwa3e-doc-thanh-phan-nuoc-giat-theo-nhu-cau',
    title: 'Nước giặt FUWA3E: Đọc thành phần nước giặt theo nhu cầu',
    category: 'cam-nang',
    subcategory: 'danh-gia-an-toan',
    publishedAt: '22/11/2026',
    readTimeMinutes: 5,
    excerpt:
      'Phân biệt 3 dòng nước giặt sinh học FUWA3E (Hương cam, Hương bạc hà và Giặt đồ lót) theo bảng thành phần để chọn đúng cho từng loại vải và thành viên gia đình.',
    focusTopic: 'chọn nước giặt FUWA3E theo thành phần và nhu cầu',
    keyPoints: [
      'Nước giặt hương cam & bạc hà: nền Eco-Enzyme ít bọt, dùng tốt cho cả máy giặt cửa trước, cửa trên và giặt tay.',
      'Nước giặt đồ lót chuyên biệt: tăng cường enzyme phân giải vết bẩn sinh học, dịu nhẹ cho vùng da nhạy cảm.',
      'Không chứa chất tẩy trắng quang học nên bền màu vải và không gây kích ứng da em bé.',
    ],
    practicalTips: [
      'Với vết bẩn cứng đầu ở cổ áo, thoa trực tiếp một lượng nhỏ nước giặt và ngâm 10–15 phút trước khi giặt.',
      'Chọn hương cam ấm dịu cho đồ gia đình hoặc hương bạc hà thanh mát cho quần áo thể thao.',
      'Định lượng vừa đủ theo số kg quần áo để máy giặt vận hành sạch và bền lâu.',
    ],
    calloutText:
      'Chọn đúng loại nước giặt theo từng nhóm quần áo giúp sợi vải bền đẹp gấp đôi và an toàn tuyệt đối cho làn da.',
  },
  {
    id: 'art-dg-06',
    slug: 'fuwa3e-home-care-gom-nhung-gi-chon-theo-chuan-an-toan-sinh-hoc',
    title: 'FUWA3E Home Care gồm những gì? Chọn theo chuẩn an toàn sinh học',
    category: 'cam-nang',
    subcategory: 'danh-gia-an-toan',
    publishedAt: '20/11/2026',
    readTimeMinutes: 5,
    excerpt:
      'Bản đồ trọn bộ 14 sản phẩm chăm sóc nhà cửa FUWA3E Home Care chia theo 3 khu vực Nhà cửa – Nhà bếp – Hàng ngày giúp bạn lên danh sách mua sắm khoa học.',
    focusTopic: 'hệ sinh thái 14 sản phẩm FUWA3E Home Care',
    keyPoints: [
      'Nhóm Vệ sinh nhà cửa (4 SP): Nước lau sàn, Lau đa năng, Nước lau bàn thờ, Vệ sinh nhà tắm & toilet.',
      'Nhóm Vệ sinh nhà bếp (5 SP): Nước rửa chén, Gel rửa chén máy, Muối rửa chén, Hỗ trợ xả & làm bóng, Ngâm rửa thực phẩm.',
      'Nhóm Vệ sinh hàng ngày (5 SP): Nước rửa tay, Rửa tay dạng bọt, Nước giặt đồ lót, Nước giặt hương cam và hương bạc hà.',
    ],
    practicalTips: [
      'Nếu mới chuyển đổi sang lối sống xanh, hãy bắt đầu từ 3 sản phẩm tiếp xúc nhiều nhất: nước rửa chén, nước lau sàn và nước giặt.',
      'Tận dụng bộ lọc 7 công dụng trên trang Sản phẩm để chọn đúng sản phẩm cho từng vấn đề cụ thể.',
      'Ưu tiên Combo tiết kiệm khi cần thay mới đồng bộ cho cả gian bếp hoặc nhà mới.',
    ],
    calloutText:
      'Trọn bộ 14 sản phẩm FUWA3E Home Care đáp ứng đủ mọi nhu cầu làm sạch trong gia đình trên cùng một nền tảng sinh học an lành.',
  },

  // === MẸO VẶT: MẸO DỌN DẸP NHÀ CỬA (6 bài) ===
  {
    id: 'art-nc-01',
    slug: 'thanh-phan-nuoc-lau-san-cach-doc-nhan-de-chon-loai-an-toan',
    title: 'Thành phần nước lau sàn: Cách đọc nhãn để chọn loại an toàn',
    category: 'meo-vat',
    subcategory: 'meo-don-dep-nha-cua',
    publishedAt: '18/11/2026',
    readTimeMinutes: 5,
    excerpt:
      'Sàn nhà là bề mặt rộng nhất và tiếp xúc trực tiếp với bàn chân trần của cả nhà. Đọc đúng nhãn nước lau sàn giúp tránh tồn dư hóa chất bay hơi trong không gian kín.',
    focusTopic: 'thành phần nước lau sàn an toàn cho gia đình',
    keyPoints: [
      'Hạn chế nước lau sàn chứa hương liệu tổng hợp nồng gắt, formaldehyde hoặc chất tẩy clo dễ gây kích ứng hô hấp.',
      'Ưu tiên thành phần có Eco-Enzyme kết hợp tinh dầu thiên nhiên giúp khử mùi và nhanh khô.',
      'Kiểm tra độ tương thích với sàn gỗ, gạch men và đá tự nhiên để không làm mờ bề mặt.',
    ],
    practicalTips: [
      'Pha đúng tỷ lệ 1 nắp nước lau sàn với 1 xô nước sạch (khoảng 3–5 lít) để sàn sạch bóng không nhờn rít.',
      'Mở cửa thông thoáng 10 phút sau khi lau nhà để không khí trong lành hơn.',
      'Giặt sạch và phơi khô đầu cây lau nhà sau mỗi lần dùng để tránh vi khuẩn gây mùi.',
    ],
    calloutText:
      'Gia đình có trẻ nhỏ tập bò hoặc thú cưng càng nên ưu tiên nước lau sàn sinh học không cần tráng lại bằng nước.',
  },
  {
    id: 'art-nc-02',
    slug: 'nuoc-lau-san-sinh-hoc-giai-phap-lam-sach-an-toan-cho-ca-gia-dinh',
    title: 'Nước lau sàn sinh học: Giải pháp làm sạch an toàn cho cả gia đình',
    category: 'meo-vat',
    subcategory: 'meo-don-dep-nha-cua',
    publishedAt: '16/11/2026',
    readTimeMinutes: 4,
    excerpt:
      'Vì sao hàng nghìn gia đình trẻ chuyển sang nước lau sàn sinh học FUWA3E: sạch nhanh vết dầu mỡ, khô thoáng tức thì và thơm dịu hương tinh dầu tự nhiên.',
    focusTopic: 'lợi ích của nước lau sàn sinh học',
    keyPoints: [
      'Enzyme sinh học phân giải vết bẩn đồ ăn, dấu chân và mùi hôi thú cưng trên sàn hiệu quả.',
      'Không để lại màng trơn trượt, an toàn cho người lớn tuổi và trẻ nhỏ chạy nhảy.',
      'Hương sả chanh và vỏ dứa lên men tự nhiên mang lại cảm giác thư thái, dễ chịu.',
    ],
    practicalTips: [
      'Quét hoặc hút bụi khô trước khi lau ướt để tránh kéo vết cát làm xước sàn gỗ.',
      'Với vết bám cứng đầu ở khu vực bàn ăn, chấm một ít nước lau sàn nguyên chất lên khăn ẩm rồi lau sạch.',
      'Đổ nước lau sàn đã dùng xuống cống thoát sàn giúp hỗ trợ khử mùi đường ống.',
    ],
    calloutText:
      'Nước lau sàn sinh học mang lại cảm giác sạch mộc mạc — chạm chân xuống sàn thấy khô ráo và mát dịu ngay lập tức.',
  },
  {
    id: 'art-nc-03',
    slug: 'nuoc-lau-san-chanh-sa-cach-chon-loai-an-toan-ho-tro-duoi-muoi',
    title: 'Nước lau sàn chanh sả: Cách chọn loại an toàn, hỗ trợ đuổi muỗi',
    category: 'meo-vat',
    subcategory: 'meo-don-dep-nha-cua',
    publishedAt: '14/11/2026',
    readTimeMinutes: 4,
    excerpt:
      'Phân biệt tinh dầu sả chanh thiên nhiên với hương liệu tổng hợp để chọn nước lau sàn vừa thơm mát, an toàn hô hấp vừa hỗ trợ xua đuổi muỗi vào mùa mưa.',
    focusTopic: 'nước lau sàn tinh dầu chanh sả hỗ trợ đuổi muỗi',
    keyPoints: [
      'Tinh dầu sả chanh tự nhiên chứa Citral và Geraniol giúp xua đuổi muỗi và côn trùng nhỏ theo cơ chế tự nhiên.',
      'Mùi hương tinh dầu thật bay hơi dịu nhẹ, không gây đau đầu hay lưu mùi hóa học gắt sau nhiều giờ.',
      'Kết hợp cùng nền Eco-Enzyme giúp giữ sàn sạch khuẩn mà vẫn thân thiện với vật nuôi.',
    ],
    practicalTips: [
      'Lau nhà vào cuối buổi chiều — thời điểm muỗi hoạt động mạnh — để phát huy tốt hương tinh dầu sả chanh.',
      'Chú ý lau kỹ các góc khuất dưới gầm bàn, gần cửa ra vào và khu vực ẩm thấp.',
      'Kết hợp giữ nhà khô ráo, không để nước đọng trong chậu cây để phòng muỗi toàn diện.',
    ],
    calloutText:
      'Tinh dầu sả chanh tự nhiên mang hương thơm thanh sạch, khác hẳn cảm giác hắc nồng của hương liệu công nghiệp.',
  },
  {
    id: 'art-nc-04',
    slug: 'dung-dich-ve-sinh-nha-tam-5-sai-lam-tay-rua-can-tranh-ngay',
    title: 'Dung dịch vệ sinh nhà tắm: 5 sai lầm tẩy rửa cần tránh ngay',
    category: 'meo-vat',
    subcategory: 'meo-don-dep-nha-cua',
    publishedAt: '12/11/2026',
    readTimeMinutes: 5,
    excerpt:
      'Trộn lẫn chất tẩy axit và clo hay cọ rửa trong phòng tắm đóng kín cửa có thể sinh khí độc nguy hiểm. Tránh ngay 5 sai lầm phổ biến này để vệ sinh nhà tắm an toàn.',
    focusTopic: 'sai lầm cần tránh khi vệ sinh nhà tắm và toilet',
    keyPoints: [
      'Tuyệt đối không trộn chất tẩy chứa clo với dung dịch axit mạnh vì sẽ sinh khí độc gây tổn thương đường hô hấp.',
      'Không đóng kín cửa phòng tắm khi dùng chất tẩy mùi nồng; luôn bật quạt thông gió.',
      'Tránh dùng hóa chất ăn mòn mạnh lên vòi sen inox và gạch men vì lâu ngày sẽ làm xỉn màu, bong lớp men.',
    ],
    practicalTips: [
      'Chuyển sang dung dịch vệ sinh nhà tắm & toilet sinh học FUWA3E không mùi hắc, không ăn mòn bề mặt.',
      'Xịt đều dung dịch lên bồn cầu, vách kính và chờ 5–10 phút cho enzyme làm mềm cặn bám trước khi cọ nhẹ.',
      'Vệ sinh định kỳ 2 lần/tuần giúp mảng bám canxi không kịp tích tụ dày.',
    ],
    calloutText:
      'Phòng tắm là không gian kín — chọn dung dịch sinh học dịu nhẹ chính là cách bảo vệ lá phổi của cả gia đình.',
  },
  {
    id: 'art-nc-05',
    slug: 'nuoc-lau-san-loai-nao-thom-top-cac-loai-nuoc-lau-san-duoc-ua-chuong',
    title:
      'Nước lau sàn loại nào thơm? Top các loại nước lau sàn được ưa chuộng',
    category: 'meo-vat',
    subcategory: 'meo-don-dep-nha-cua',
    publishedAt: '10/11/2026',
    readTimeMinutes: 5,
    excerpt:
      'Gợi ý chọn mùi hương nước lau sàn dễ chịu cho từng không gian sống — từ hương sả chanh sảng khoái đến hương quế ấm áp cho không gian thờ cúng.',
    focusTopic: 'chọn mùi hương nước lau sàn dễ chịu và an toàn',
    keyPoints: [
      'Mùi thơm dễ chịu bền vững đến từ tinh dầu tự nhiên chứ không phải chất lưu hương hóa học bám dày trên sàn.',
      'Phòng khách & bếp hợp hương sả chanh hoặc cam ngọt thanh mát, khử mùi đồ ăn nhanh.',
      'Khu vực bàn thờ nên dùng riêng nước lau bàn thờ hương quế/trầm dịu nhẹ, trang trọng.',
    ],
    practicalTips: [
      'Chọn chai 1L khi muốn trải nghiệm mùi hương trước khi mua can 3.8L.',
      'Không pha quá liều lượng khuyến nghị vì không giúp thơm lâu hơn mà còn dễ gây bết sàn.',
      'Giữ khăn lau và xô nước thật sạch để hương tinh dầu tỏa tự nhiên nhất.',
    ],
    calloutText:
      'Một ngôi nhà thơm sạch lý tưởng là khi bước vào thấy không khí nhẹ nhàng, thoáng đãng và dễ thở.',
  },
  {
    id: 'art-nc-06',
    slug: 'nuoc-lau-san-nao-tot-top-dai-ly-nuoc-lau-san-uy-tin-hien-nay',
    title: 'Nước lau sàn nào tốt? Top đại lý nước lau sàn uy tín hiện nay',
    category: 'meo-vat',
    subcategory: 'meo-don-dep-nha-cua',
    publishedAt: '08/11/2026',
    readTimeMinutes: 5,
    excerpt:
      '4 tiêu chí đánh giá nước lau sàn tốt chuẩn gia đình và danh sách hệ thống phân phối, cửa hàng thực phẩm sạch, trạm Refill uy tín trên toàn quốc.',
    focusTopic: 'tiêu chí chọn nước lau sàn tốt và điểm mua uy tín',
    keyPoints: [
      'Sạch nhanh không nhờn rít, an toàn cho da nhạy cảm và không chứa hóa chất độc hại.',
      'Phù hợp đa dạng chất liệu sàn từ gạch bóng kiếng, sàn gỗ công nghiệp đến đá granite.',
      'Có hệ thống phân phối minh bạch, dễ mua lại hoặc Refill tiết kiệm.',
    ],
    practicalTips: [
      'Mua trực tiếp trên website FUWA3E hoặc các chuỗi cửa hàng thực phẩm hữu cơ đối tác.',
      'Kiểm tra đánh giá thực tế từ khách hàng đã mua về độ khô sàn và mùi hương.',
      'Tận dụng các chương trình combo nhà cửa để tiết kiệm chi phí định kỳ.',
    ],
    calloutText:
      'Chọn điểm bán uy tín giúp bạn luôn nhận được sản phẩm mới sản xuất với hoạt lực enzyme và mùi tinh dầu tươi nhất.',
  },

  // === MẸO VẶT: MẸO GIẶT GIŨ & CHĂM SÓC QUẦN ÁO (6 bài) ===
  {
    id: 'art-gg-01',
    slug: 'thanh-phan-nuoc-giat-huu-co-cach-nhan-biet-va-noi-mua-uy-tin',
    title: 'Thành phần nước giặt hữu cơ: Cách nhận biết và nơi mua uy tín',
    category: 'meo-vat',
    subcategory: 'meo-giat-giu',
    publishedAt: '06/11/2026',
    readTimeMinutes: 5,
    excerpt:
      'Làm sao nhận biết nước giặt hữu cơ/sinh học chuẩn thật giữa thị trường tràn lan nhãn mác? Nắm ngay 4 dấu hiệu nhận diện qua thành phần và chứng nhận.',
    focusTopic: 'nhận biết thành phần nước giặt hữu cơ chuẩn',
    keyPoints: [
      'Thành phần làm sạch chính từ Eco-Enzyme lên men thực vật và chất hoạt động bề mặt chiết xuất từ dừa/ngô.',
      'Không chứa chất tẩy trắng quang học (Optical Brighteners), chất tạo màu hay hương liệu nhân tạo nồng gắt.',
      'Có chứng nhận độc lập như The Vegan Society, kiểm định an toàn da liễu rõ ràng.',
    ],
    practicalTips: [
      'Kiểm tra lượng bọt vừa phải — nước giặt sinh học thật không tạo quá nhiều bọt xà phòng dày đặc.',
      'Phơi quần áo ở nơi có nắng nhẹ và gió thoáng để hương tinh dầu cam/bạc hà giữ tự nhiên.',
      'Mua tại website chính hãng hoặc trạm Refill FUWA3E để bảo đảm nguồn gốc.',
    ],
    calloutText:
      'Quần áo tiếp xúc với làn da 24/7 — chọn nước giặt sinh học an lành là khoản đầu tư trực tiếp cho sức khỏe cả nhà.',
  },
  {
    id: 'art-gg-02',
    slug: 'thanh-phan-nuoc-giat-khong-chat-tay-hoa-hoc-top-3-su-that-can-biet',
    title:
      'Thành phần nước giặt không chất tẩy hóa học: Top 3 sự thật cần biết',
    category: 'meo-vat',
    subcategory: 'meo-giat-giu',
    publishedAt: '04/11/2026',
    readTimeMinutes: 5,
    excerpt:
      'Nước giặt không chất tẩy hóa học có giặt sạch vết bẩn không? Giải đáp 3 sự thật khoa học về sức mạnh phân giải vết bẩn của enzyme sinh học.',
    focusTopic: 'sự thật về nước giặt không chất tẩy hóa học',
    keyPoints: [
      'Sự thật 1: Enzyme Protease và Lipase phân giải vết mồ hôi, dầu mỡ và thức ăn hiệu quả mà không làm mục sợi vải.',
      'Sự thật 2: Ít bọt giúp giảm cặn xà phòng bám trong lồng giặt và hạn chế mùi ẩm mốc.',
      'Sự thật 3: Không dùng chất tẩy quang học giúp quần áo giữ đúng màu sắc tự nhiên bền lâu hơn.',
    ],
    practicalTips: [
      'Xử lý vết bẩn mới càng sớm càng tốt bằng cách chấm trực tiếp nước giặt enzyme lên vết bẩn 10 phút trước khi giặt.',
      'Phân loại đồ trắng và đồ màu để giữ quần áo luôn tươi mới.',
      'Không nhồi nhét quá tải lồng giặt để dung dịch enzyme luân chuyển đều qua từng thớ vải.',
    ],
    calloutText:
      'Sạch sâu không đồng nghĩa với tẩy bào mòn — công nghệ enzyme giữ quần áo sạch thơm mà vẫn mềm mại tự nhiên.',
  },
  {
    id: 'art-gg-03',
    slug: 'nuoc-giat-do-lot-4-luu-y-quan-trong-bao-ve-suc-khoe-vung-nhay-cam',
    title: 'Nước giặt đồ lót: 4 lưu ý quan trọng bảo vệ sức khỏe vùng nhạy cảm',
    category: 'meo-vat',
    subcategory: 'meo-giat-giu',
    publishedAt: '02/11/2026',
    readTimeMinutes: 4,
    excerpt:
      'Đồ lót cần dung dịch giặt chuyên biệt dịu nhẹ, sạch vết bẩn sinh học mà không lưu cặn hóa chất. Ghi nhớ 4 nguyên tắc chăm sóc đồ lót chuẩn khoa học.',
    focusTopic: 'chọn và dùng nước giặt đồ lót an toàn',
    keyPoints: [
      'Giặt riêng đồ lót ngay trong ngày thay vì gom chung với quần áo mặc ngoài.',
      'Chọn nước giặt đồ lót Eco-Enzyme có độ pH dịu nhẹ, không hương liệu hóa học và dễ xả sạch bọt.',
      'Enzyme Protease hỗ trợ xử lý nhanh vết bẩn sinh học mà không cần vò mạnh làm giãn sợi vải.',
    ],
    practicalTips: [
      'Ngâm đồ lót với 5–10ml nước giặt đồ lót FUWA3E trong nước mát khoảng 10 phút rồi vò nhẹ và xả sạch.',
      'Không dùng nước quá nóng giặt vết bẩn gốc đạm vì nhiệt cao sẽ làm protein bám chặt vào sợi vải.',
      'Phơi nơi khô ráo, có ánh nắng tự nhiên và thay mới đồ lót định kỳ 3–6 tháng.',
    ],
    calloutText:
      'Dùng đúng nước giặt đồ lót sinh học giúp bảo vệ sức khỏe vùng nhạy cảm và giữ phom dáng vải bền đẹp lâu hơn.',
  },
  {
    id: 'art-gg-04',
    slug: 'nuoc-giat-cua-truoc-cach-chon-chuan-it-bot-sach-sau-ben-may',
    title: 'Nước giặt cửa trước: Cách chọn chuẩn ít bọt, sạch sâu, bền máy',
    category: 'meo-vat',
    subcategory: 'meo-giat-giu',
    publishedAt: '30/10/2026',
    readTimeMinutes: 5,
    excerpt:
      'Máy giặt lồng ngang dùng ít nước hơn máy cửa trên nên cực kỳ kỵ nước giặt quá nhiều bọt. Đây là cách chọn nước giặt sinh học chuẩn giúp sạch sâu và tăng tuổi thọ máy.',
    focusTopic: 'chọn nước giặt ít bọt cho máy giặt cửa trước',
    keyPoints: [
      'Quá nhiều bọt làm cảm biến máy giặt báo lỗi, tràn bọt vào bo mạch và để lại cặn xà phòng trên gioăng cao su.',
      'Nước giặt sinh học FUWA3E có công thức ít bọt tự nhiên, hòa tan nhanh ngay cả với chu trình giặt nước lạnh.',
      'Enzyme còn hỗ trợ hạn chế đóng cặn bùn xà phòng bên trong lồng giặt sau thời gian dài sử dụng.',
    ],
    practicalTips: [
      'Đổ nước giặt đúng ngăn quy định (thường là ngăn ký hiệu II) và đúng liều lượng theo lượng đồ.',
      'Mở hé cửa máy giặt sau khi giặt xong để gioăng cao su khô thoáng, không sinh nấm mốc.',
      'Chạy chế độ vệ sinh lồng giặt định kỳ mỗi tháng 1 lần.',
    ],
    calloutText:
      'Nước giặt sinh học ít bọt vừa tiết kiệm nước xả vừa là bí quyết giúp máy giặt cửa trước vận hành êm ái suốt nhiều năm.',
  },
  {
    id: 'art-gg-05',
    slug: 'thanh-phan-nuoc-giat-xa-2-bi-mat-nhan-hang-khong-muon-ban-biet',
    title: 'Thành phần nước giặt xả: 2 bí mật nhãn hàng không muốn bạn biết',
    category: 'meo-vat',
    subcategory: 'meo-giat-giu',
    publishedAt: '28/10/2026',
    readTimeMinutes: 5,
    excerpt:
      'Vì sao mùi thơm đậm kéo dài nhiều ngày không hẳn là dấu hiệu quần áo sạch hơn? Tìm hiểu cơ chế hạt lưu hương nhân tạo và chất làm mềm phủ sợi vải.',
    focusTopic: 'thành phần nước giặt xả và cơ chế lưu hương',
    keyPoints: [
      'Bí mật 1: Chất làm mềm vải tổng hợp tạo lớp màng phủ trên sợi vải, dùng quá nhiều có thể làm giảm độ thấm hút của khăn tắm và đồ thể thao.',
      'Bí mật 2: Hạt lưu hương tổng hợp bám trên vải có thể gây khó chịu cho người bị viêm mũi dị ứng hoặc trẻ nhỏ.',
      'Nước giặt sinh học sử dụng tinh dầu tự nhiên giúp sợi vải thông thoáng, mềm mại tự nhiên và dễ chịu khi mặc.',
    ],
    practicalTips: [
      'Giảm dần thói quen dùng nhiều nước xả vải đậm mùi cho khăn mặt, ga gối và đồ trẻ em.',
      'Phơi đồ ngay sau khi máy giặt kết thúc để quần áo không bị ám mùi ẩm.',
      'Ưu tiên nước giặt hương cam hoặc bạc hà thiên nhiên của FUWA3E để áo quần sạch thơm nhẹ nhàng.',
    ],
    calloutText:
      'Quần áo thật sự sạch sẽ mang mùi nắng gió tự nhiên và sự mềm mại thông thoáng của chính sợi vải.',
  },
  {
    id: 'art-gg-06',
    slug: 'cach-giat-quan-ao-tre-em-bang-nuoc-giat-sinh-hoc-an-toan-cho-da-be',
    title: 'Cách giặt quần áo trẻ em bằng nước giặt sinh học an toàn cho da bé',
    category: 'meo-vat',
    subcategory: 'meo-giat-giu',
    publishedAt: '26/10/2026',
    readTimeMinutes: 4,
    excerpt:
      'Làn da trẻ sơ sinh và trẻ nhỏ mỏng manh gấp nhiều lần người lớn. Hướng dẫn quy trình giặt đồ cho bé sạch vết sữa, thức ăn mà không gây kích ứng.',
    focusTopic: 'giặt quần áo trẻ em an toàn bằng nước giặt sinh học',
    keyPoints: [
      'Chọn nước giặt không chất tẩy quang học, không hương liệu nhân tạo và dễ xả sạch hoàn toàn.',
      'Enzyme Protease trong nước giặt FUWA3E xử lý vết sữa trớ và đồ ăn dặm hiệu quả mà vẫn giữ cotton mềm mại.',
      'Giặt riêng đồ em bé khỏi quần áo mặc ngoài đường của người lớn trong năm đầu đời.',
    ],
    practicalTips: [
      'Ngâm sơ vết sữa bằng nước mát trước khi cho vào máy ở chế độ giặt nhẹ (Delicate/Baby Care).',
      'Tránh dùng chất tẩy trắng clo cho tã vải và khăn sữa của bé.',
      'Phơi đồ bé dưới nắng sáng để diệt khuẩn tự nhiên và giúp vải thơm thoáng.',
    ],
    calloutText:
      'Bảo vệ làn da bé bắt đầu từ việc loại bỏ tồn dư hóa chất giặt tẩy trên từng chiếc khăn sữa và bộ đồ mặc hằng ngày.',
  },

  // === MẸO VẶT: MẸO VỆ SINH NHÀ BẾP (6 bài) ===
  {
    id: 'art-nb-01',
    slug: 'nuoc-rua-chen-cho-may-rua-chen-chon-sao-de-sach-an-toan',
    title: 'Nước rửa chén cho máy rửa chén: Chọn sao để sạch, an toàn?',
    category: 'meo-vat',
    subcategory: 'meo-ve-sinh-nha-bep',
    publishedAt: '24/10/2026',
    readTimeMinutes: 5,
    excerpt:
      'Dùng đúng bộ 3 chuyên dụng cho máy rửa chén (Gel rửa chén + Muối làm mềm nước + Nước hỗ trợ xả & làm bóng) để chén đĩa sáng bóng và không mùi hóa chất.',
    focusTopic: 'chọn dung dịch rửa chén cho máy rửa chén',
    keyPoints: [
      'Tuyệt đối không dùng nước rửa chén rửa tay cho vào máy rửa chén vì bọt tràn có thể làm hỏng máy.',
      'Gel rửa chén sinh học FUWA3E tan nhanh ngay cả ở chu trình rửa nhanh, không để lại cặn bột trắng.',
      'Kết hợp muối làm mềm nước và nước làm bóng giúp ly thủy tinh trong veo và bảo vệ thanh đốt của máy.',
    ],
    practicalTips: [
      'Gạt sạch thức ăn thừa lớn trước khi xếp chén đĩa úp nghiêng vào giàn máy.',
      'Định lượng gel linh hoạt theo độ bẩn và số lượng chén đĩa (15–25ml/lần rửa).',
      'Vệ sinh lưới lọc đáy máy mỗi tuần để máy luôn thơm tho và thoát nước tốt.',
    ],
    calloutText:
      'Trọn bộ 3 sản phẩm máy rửa chén sinh học FUWA3E giúp bạn mở cửa máy ra mà không còn cảm giác hắc mùi hóa chất công nghiệp.',
  },
  {
    id: 'art-nb-02',
    slug: 'gel-rua-bat-loai-nao-tot-cach-chon-chuan-cho-khi-hau-am-vn',
    title: 'Gel rửa bát loại nào tốt? Cách chọn chuẩn cho khí hậu ẩm VN',
    category: 'meo-vat',
    subcategory: 'meo-ve-sinh-nha-bep',
    publishedAt: '22/10/2026',
    readTimeMinutes: 5,
    excerpt:
      'Khí hậu nóng ẩm tại Việt Nam dễ khiến viên rửa bát dạng nén bị chảy ẩm, vón cục. Tìm hiểu lý do gel rửa chén sinh học đang là lựa chọn tối ưu hơn.',
    focusTopic: 'chọn gel rửa bát phù hợp khí hậu ẩm Việt Nam',
    keyPoints: [
      'Dạng gel đóng chai kín nắp hoàn toàn không bị hút ẩm, vón cục trong mùa nồm ẩm.',
      'Dễ dàng điều chỉnh liều lượng cho mẻ rửa ít đồ (chế độ Half Load) giúp tiết kiệm đáng kể so với viên nén cố định.',
      'Tan tức thì trong nước, không trầy xước hoa văn trên gốm sứ và ly thủy tinh cao cấp.',
    ],
    practicalTips: [
      'Đậy chặt nắp chai gel sau mỗi lần châm vào khay máy rửa chén.',
      'Kết hợp nước hỗ trợ xả & làm bóng FUWA3E để bát đĩa khô ráo nhanh hơn trong mùa mưa ẩm.',
      'Kiểm tra mức muối làm mềm nước trên bảng điều khiển máy định kỳ hàng tháng.',
    ],
    calloutText:
      'Gel rửa chén sinh học FUWA3E vừa linh hoạt liều lượng, không sợ ẩm mốc vừa an toàn cho bát đĩa của cả gia đình.',
  },
  {
    id: 'art-nb-03',
    slug: 'nuoc-rua-rau-cu-va-7-meo-khu-mui-tanh-ca-nhanh-tai-bep',
    title: 'Nước rửa rau củ và 7 mẹo khử mùi tanh cá nhanh tại bếp',
    category: 'meo-vat',
    subcategory: 'meo-ve-sinh-nha-bep',
    publishedAt: '20/10/2026',
    readTimeMinutes: 5,
    excerpt:
      'Mùi tanh cá bám lâu trên thớt, dao và chén đĩa luôn làm nhiều gia đình đau đầu. Áp dụng ngay 7 mẹo khử mùi tự nhiên kết hợp Eco-Enzyme cực nhanh gọn.',
    focusTopic: 'khử mùi tanh cá và làm sạch thực phẩm tại bếp',
    keyPoints: [
      'Mùi tanh cá chủ yếu do các hợp chất amin và dầu cá bám trên bề mặt — enzyme sinh học phân giải nhóm hợp chất này rất hiệu quả.',
      'Kết hợp nguyên liệu sẵn có như gừng, chanh, muối hạt khi sơ chế cá để giảm mùi ngay từ đầu.',
      'Rửa thớt và bát đĩa dính mùi cá bằng nước rửa chén Eco-Enzyme nước mát trước khi tráng sạch.',
    ],
    practicalTips: [
      'Pha loãng nước ngâm rửa thực phẩm FUWA3E theo hướng dẫn để làm sạch rau củ và khử mùi tanh hải sản nhẹ nhàng.',
      'Dùng riêng thớt sống và thớt chín để tránh lây nhiễm chéo vi khuẩn.',
      'Vệ sinh bồn rửa bát bằng vài giọt nước rửa chén enzyme sau khi sơ chế cá để gian bếp luôn thơm sạch.',
    ],
    calloutText:
      'Không cần mùi hương liệu gắt để “át” mùi tanh — enzyme sinh học khử mùi tận gốc bằng cách phân giải chất gây mùi.',
  },
  {
    id: 'art-nb-04',
    slug: 'cach-dung-nuoc-rua-rau-cu-va-3-nhom-giai-phap-khu-mui-tanh-ca',
    title: 'Cách dùng nước rửa rau củ và 3 nhóm giải pháp khử mùi tanh cá',
    category: 'meo-vat',
    subcategory: 'meo-ve-sinh-nha-bep',
    publishedAt: '18/10/2026',
    readTimeMinutes: 5,
    excerpt:
      'Hướng dẫn tỷ lệ pha, thời gian ngâm chuẩn cho từng loại rau ăn lá, củ quả và 3 nhóm giải pháp khử mùi tanh thực phẩm an toàn cho bữa cơm nhà.',
    focusTopic: 'cách dùng nước rửa rau củ chuẩn khoa học',
    keyPoints: [
      'Nhóm giải pháp cơ học: rửa dưới vòi nước chảy nhẹ kết hợp chà vỏ củ quả giúp loại bỏ đất cát bám ngoài.',
      'Nhóm giải pháp tự nhiên nhà bếp: gừng đập dập, nước vo gạo, chanh tươi hỗ trợ làm dịu mùi tanh khi sơ chế.',
      'Nhóm giải pháp sinh học: ngâm nhanh trong dung dịch nước ngâm rửa thực phẩm Eco-Enzyme giúp bóc tách bụi bẩn và lớp sáp bám bề mặt.',
    ],
    practicalTips: [
      'Không ngâm rau ăn lá quá lâu (chỉ nên ngâm 3–5 phút) để giữ trọn độ giòn và vitamin hòa tan trong nước.',
      'Luôn tráng lại rau củ 1–2 lần dưới vòi nước sạch sau bước ngâm.',
      'Rửa rau củ nguyên vẹn trước khi cắt nhỏ để hạn chế thất thoát dưỡng chất.',
    ],
    calloutText:
      'Ngâm đúng tỷ lệ và thời gian ngắn vừa làm sạch hiệu quả vừa giữ nguyên vị tươi ngon tự nhiên của thực phẩm.',
  },
  {
    id: 'art-nb-05',
    slug: 'nuoc-rua-rau-cu-enzyme-cach-ngam-rua-thuc-pham-sach-an-toan',
    title: 'Nước rửa rau củ enzyme: Cách ngâm rửa thực phẩm sạch an toàn',
    category: 'meo-vat',
    subcategory: 'meo-ve-sinh-nha-bep',
    publishedAt: '16/10/2026',
    readTimeMinutes: 4,
    excerpt:
      'So sánh rửa rau củ bằng nước muối loãng với dung dịch Eco-Enzyme chuyên dụng và quy trình 3 bước ngâm rửa thực phẩm an toàn đạt chuẩn HACCP.',
    focusTopic: 'quy trình ngâm rửa thực phẩm bằng nước rửa rau củ enzyme',
    keyPoints: [
      'Nước muối thông thường chủ yếu làm sạch tạp chất cơ học nhưng ít tác động lên lớp màng sáp hoặc cặn dầu bám trên vỏ quả.',
      'Nước ngâm rửa thực phẩm FUWA3E chiết xuất từ enzyme vỏ dứa và thành phần đạt chuẩn thực phẩm, không mùi hắc, không làm biến đổi vị rau quả.',
      'Quy trình sản xuất đạt HACCP Codex 2020 giúp an tâm sử dụng hằng ngày cho trái cây ăn sống và đồ ăn dặm của bé.',
    ],
    practicalTips: [
      'Bước 1: Xả sơ rau củ dưới nước sạch để trôi hết bùn đất.',
      'Bước 2: Pha 1 nắp dung dịch với 2–3 lít nước sạch, ngâm rau lá 3–5 phút hoặc trái cây có vỏ 5–10 phút.',
      'Bước 3: Vớt ra tráng lại bằng nước sạch và để ráo trước khi chế biến.',
    ],
    calloutText:
      'Một bước chuẩn bị nhỏ với nước ngâm rửa thực phẩm sinh học mang lại sự an tâm lớn cho mỗi bữa ăn của gia đình.',
  },
  {
    id: 'art-nb-06',
    slug: 'nuoc-rua-chen-khong-mui-giai-phap-diu-nhe-cho-da-nhay-cam',
    title: 'Nước rửa chén không mùi: Giải pháp dịu nhẹ cho da nhạy cảm',
    category: 'meo-vat',
    subcategory: 'meo-ve-sinh-nha-bep',
    publishedAt: '14/10/2026',
    readTimeMinutes: 4,
    excerpt:
      'Vì sao người bị viêm da cơ địa, mẹ bầu nghén mùi và gia đình có trẻ sơ sinh nên ưu tiên nước rửa chén không hương liệu hóa học từ FUWA3E?',
    focusTopic: 'nước rửa chén dịu nhẹ không hương liệu hóa học',
    keyPoints: [
      'Loại bỏ hương liệu tổng hợp giúp hạn chế tối đa nguy cơ kích ứng da và không để lại mùi lạ bám trên bình sữa, hộp nhựa hay chén gỗ.',
      'Nền Eco-Enzyme vỏ dứa cùng chất hoạt động bề mặt dịu nhẹ làm sạch dầu mỡ hiệu quả mà không rút cạn độ ẩm da tay.',
      'Tráng nước nhanh sạch nhờ công thức ít bọt, giảm đáng kể thời gian tay ngâm trong nước.',
    ],
    practicalTips: [
      'Dùng miếng rửa chén sạch và thay mới mỗi 2–3 tuần để tránh tích tụ vi khuẩn.',
      'Pha loãng một lượng nhỏ nước rửa chén vào bát nước ấm khi rửa nhiều chén đĩa dầu mỡ để tiết kiệm và sạch nhanh hơn.',
      'Nâng cấp lên can 3.8L hoặc Refill khi cả gia đình đã quen dùng lâu dài.',
    ],
    calloutText:
      'Chén đĩa sạch chuẩn là khi không còn dầu mỡ và cũng không còn bất kỳ mùi hóa chất nào lưu lại.',
  },
];

export const ARTICLES: Article[] = RAW_ARTICLE_SEEDS.map(buildArticle);
