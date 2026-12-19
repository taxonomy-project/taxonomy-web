import type { CustomerReviewItem, PressQuote } from '@taxonomy/ui';
import type { ComboDeal, Product } from './types';
import { createPlaceholderImage } from '../lib/placeholder-image';
import { ROUTES } from '../lib/routes';

export interface HomeCategoryRow {
  slug: 've-sinh-nha-cua' | 've-sinh-nha-bep' | 've-sinh-hang-ngay';
  indexLabel: string;
  title: string;
  description: string;
  highlights: string[];
  href: string;
  imageUrl: string;
}

export interface HomeCommitmentItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface HomeCertificationBadge {
  id: string;
  shortName: string;
  fullName: string;
  year: string;
  href: string;
}

export interface HomeReviewWithSlug extends CustomerReviewItem {
  productSlug: string;
}

export interface HomeContentData {
  hero: {
    brandMark: string;
    eyebrow: string;
    slogan: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    stats: Array<{ value: string; label: string }>;
    heroImageUrl: string;
  };
  categories: HomeCategoryRow[];
  commitments: HomeCommitmentItem[];
  bestSellers: Product[];
  ecoEnzyme: {
    badge: string;
    title: string;
    description: string;
    bullets: string[];
    ctaLabel: string;
    ctaHref: string;
    imageUrl: string;
  };
  certifications: HomeCertificationBadge[];
  reviews: HomeReviewWithSlug[];
  dealHot: {
    title: string;
    subtitle: string;
    countdownSeconds: number;
    combos: ComboDeal[];
  };
  rebirthStory: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: Array<{ value: string; label: string }>;
    ctaLabel: string;
    ctaHref: string;
    imageUrl: string;
  };
  pressQuotes: PressQuote[];
}

export const HOME_BEST_SELLERS: Product[] = [
  {
    id: 'prod-nuoc-rua-chen',
    slug: 'nuoc-rua-chen',
    name: 'NƯỚC RỬA CHÉN HỮU CƠ FUWA3E',
    category: 've-sinh-nha-bep',
    categoryLabel: 'Vệ sinh nhà bếp',
    shortDescription:
      'Làm sạch dầu mỡ nhanh bằng Eco-Enzyme vỏ dứa 90 ngày, dịu nhẹ và giữ ẩm cho da tay nhạy cảm.',
    imageUrl: createPlaceholderImage({
      label: 'Nước rửa chén FUWA3E',
      subtitle: 'Eco-Enzyme vỏ dứa • 500ml',
      width: 640,
      height: 640,
      tone: 'yellow',
    }),
    rating: 5,
    reviewCount: 362,
    isBestSeller: true,
    badge: 'Best seller',
    functionCodes: ['FNC-03'],
    variants: [
      {
        id: 'nrc-500ml',
        label: '500ml',
        volume: '500ml',
        scent: 'Tinh dầu cam',
        price: 78000,
        originalPrice: 95000,
        inStock: true,
      },
      {
        id: 'nrc-3800ml',
        label: '3.8L',
        volume: '3.8L',
        scent: 'Tinh dầu cam',
        price: 395000,
        originalPrice: 440000,
        inStock: true,
      },
    ],
  },
  {
    id: 'prod-nuoc-lau-san',
    slug: 'nuoc-lau-san',
    name: 'NƯỚC LAU SÀN SINH HỌC FUWA3E',
    category: 've-sinh-nha-cua',
    categoryLabel: 'Vệ sinh nhà cửa',
    shortDescription:
      'Sạch bóng sàn gỗ và gạch men, khô nhanh không nhờn rít, hương sả chanh thiên nhiên hỗ trợ đuổi muỗi.',
    imageUrl: createPlaceholderImage({
      label: 'Nước lau sàn FUWA3E',
      subtitle: 'Tinh dầu sả chanh • 1L',
      width: 640,
      height: 640,
      tone: 'green',
    }),
    rating: 5,
    reviewCount: 293,
    isBestSeller: true,
    badge: 'Best seller',
    functionCodes: ['FNC-01'],
    variants: [
      {
        id: 'nls-1l',
        label: '1L',
        volume: '1L',
        scent: 'Sả chanh',
        price: 98000,
        originalPrice: 118000,
        inStock: true,
      },
    ],
  },
  {
    id: 'prod-nuoc-giat-cam',
    slug: 'nuoc-giat-huong-cam',
    name: 'NƯỚC GIẶT SINH HỌC HƯƠNG CAM',
    category: 've-sinh-hang-ngay',
    categoryLabel: 'Vệ sinh hàng ngày',
    shortDescription:
      'Công thức ít bọt chuẩn máy cửa trước và giặt tay, đánh bay vết bẩn sinh học mà vẫn mềm sợi vải.',
    imageUrl: createPlaceholderImage({
      label: 'Nước giặt hương cam',
      subtitle: 'Ít bọt • Bền màu vải • 2L',
      width: 640,
      height: 640,
      tone: 'cream',
    }),
    rating: 5,
    reviewCount: 248,
    isBestSeller: true,
    badge: 'Best seller',
    functionCodes: ['FNC-06'],
    variants: [
      {
        id: 'ngc-2l',
        label: '2L',
        volume: '2L',
        scent: 'Tinh dầu cam',
        price: 185000,
        originalPrice: 215000,
        inStock: true,
      },
    ],
  },
];

export const HOME_COMBO_DEALS: ComboDeal[] = [
  {
    id: 'combo-nha-bep-xanh',
    slug: 'combo-nha-bep-xanh',
    title: 'COMBO NHÀ BẾP XANH',
    price: 219000,
    originalPrice: 268000,
    priceRangeText: '219.000đ',
    description:
      'Trọn bộ chăm sóc gian bếp sạch dầu mỡ và an toàn thực phẩm hằng ngày cho gia đình 4 người.',
    savingsAmount: 49000,
    optionA: 'Nước rửa chén 500ml + Ngâm rửa thực phẩm 500ml',
    optionB: 'Gel rửa chén máy 500ml + Muối rửa chén 1.5kg',
    giftText: '01 Nước rửa tay sinh học 100ml hương cam trị giá 35.000đ',
    imageUrl: createPlaceholderImage({
      label: 'Combo Nhà Bếp Xanh',
      subtitle: 'Tiết kiệm 49.000đ + Quà tặng',
      width: 720,
      height: 420,
      tone: 'yellow',
    }),
  },
  {
    id: 'combo-cham-soc-toan-dien',
    slug: 'combo-cham-soc-toan-dien',
    title: 'COMBO SẠCH SÂU TOÀN DIỆN',
    price: 369000,
    originalPrice: 445000,
    priceRangeText: '369.000đ',
    description:
      'Giải pháp tẩy rửa sinh học trọn gói từ sàn nhà, phòng bếp đến quần áo — không hóa chất độc hại.',
    savingsAmount: 76000,
    optionA: 'Lau sàn 1L + Rửa chén 500ml + Giặt hương cam 2L',
    optionB: 'Lau đa năng 500ml + Tẩy toilet 500ml + Giặt bạc hà 2L',
    giftText: '01 Nước giặt đồ lót Eco-Enzyme 100ml + Túi vải FUWA3E',
    imageUrl: createPlaceholderImage({
      label: 'Combo Sạch Sâu Toàn Diện',
      subtitle: 'Tiết kiệm 76.000đ + Quà tặng',
      width: 720,
      height: 420,
      tone: 'green',
    }),
  },
];

export const HOME_CONTENT: HomeContentData = {
  hero: {
    brandMark: 'FUWA3E',
    eyebrow: 'ECO-ENZYME LÊN MEN 90 NGÀY TỪ VỎ DỨA THANH HÓA',
    slogan: 'Sạch sâu từ vỏ dứa — An toàn cho cả nhà',
    description:
      'Chế phẩm tẩy rửa sinh học thế hệ mới kết hợp hệ enzyme tự nhiên cùng tinh dầu thực vật. Làm sạch hiệu quả, dịu nhẹ cho da nhạy cảm và góp phần làm sạch nguồn nước sinh hoạt.',
    primaryCta: {
      label: 'MUA NGAY',
      href: ROUTES.PRODUCTS,
    },
    secondaryCta: {
      label: 'TÌM HIỂU ECO-ENZYME',
      href: ROUTES.ECO_ENZYME_ORIGIN,
    },
    stats: [
      { value: '90 ngày', label: 'Lên men tự nhiên từ vỏ dứa' },
      { value: '200+', label: 'Trạm Refill sống xanh toàn quốc' },
      { value: '100%', label: 'Không hương liệu & phẩm màu tổng hợp' },
    ],
    heroImageUrl: createPlaceholderImage({
      label: 'FUWA3E Eco-Enzyme',
      subtitle: 'Enzyme • Ecosystem • Earth',
      width: 960,
      height: 760,
      tone: 'yellow',
    }),
  },
  categories: [
    {
      slug: 've-sinh-nha-cua',
      indexLabel: '01',
      title: 'Vệ sinh nhà cửa',
      description:
        'Giữ sàn nhà, bề mặt nội thất và không gian sinh hoạt sạch thoáng, khô nhanh và an toàn khi trẻ nhỏ vui chơi trực tiếp trên sàn.',
      highlights: [
        'Nước lau sàn',
        'Lau đa năng',
        'Nước lau bàn thờ',
        'Vệ sinh nhà tắm & toilet',
      ],
      href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-cua'),
      imageUrl: createPlaceholderImage({
        label: 'Vệ sinh nhà cửa',
        subtitle: '4 sản phẩm Eco-Enzyme',
        width: 640,
        height: 420,
        tone: 'green',
      }),
    },
    {
      slug: 've-sinh-nha-bep',
      indexLabel: '02',
      title: 'Vệ sinh nhà bếp',
      description:
        'Phân giải dầu mỡ nhanh chóng cho cả rửa tay lẫn máy rửa chén, kết hợp dung dịch ngâm rửa thực phẩm giúp bữa ăn gia đình trọn an tâm.',
      highlights: [
        'Nước rửa chén',
        'Gel rửa chén máy',
        'Muối rửa chén',
        'Hỗ trợ xả & làm bóng',
        'Ngâm rửa thực phẩm',
      ],
      href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-bep'),
      imageUrl: createPlaceholderImage({
        label: 'Vệ sinh nhà bếp',
        subtitle: '5 sản phẩm Eco-Enzyme',
        width: 640,
        height: 420,
        tone: 'yellow',
      }),
    },
    {
      slug: 've-sinh-hang-ngay',
      indexLabel: '03',
      title: 'Vệ sinh hàng ngày',
      description:
        'Chăm sóc da tay và từng sợi vải bằng hoạt chất làm sạch nguồn gốc thực vật, không lưu hóa chất gây kích ứng hay khô ráp.',
      highlights: [
        'Nước rửa tay',
        'Rửa tay dạng bọt',
        'Nước giặt đồ lót',
        'Nước giặt hương cam',
        'Nước giặt hương bạc hà',
      ],
      href: ROUTES.PRODUCT_CATEGORY('ve-sinh-hang-ngay'),
      imageUrl: createPlaceholderImage({
        label: 'Vệ sinh hàng ngày',
        subtitle: '5 sản phẩm Eco-Enzyme',
        width: 640,
        height: 420,
        tone: 'cream',
      }),
    },
  ],
  commitments: [
    {
      id: 'commit-ferment',
      number: '01',
      title: '90 ngày lên men chuẩn hóa',
      description:
        'Thu gom vỏ dứa tươi từ nông trại Thanh Hóa, lên men tự nhiên đủ 90 ngày để đạt hoạt lực enzyme ổn định.',
    },
    {
      id: 'commit-safe',
      number: '02',
      title: 'Dịu nhẹ cho da nhạy cảm',
      description:
        'Không chất tạo màu, không hương liệu hóa học, không Paraben hay chất tẩy trắng quang học gây hại da tay.',
    },
    {
      id: 'commit-eco',
      number: '03',
      title: 'Làm sạch cả đường ống nước',
      description:
        'Hệ vi sinh và enzyme tiếp tục phân giải cặn hữu cơ trong đường ống, giảm mùi hôi cống rãnh và hạn chế ô nhiễm nguồn nước.',
    },
    {
      id: 'commit-refill',
      number: '04',
      title: 'Kinh tế tuần hoàn & Refill',
      description:
        'Hơn 200 trạm đong đầy trên toàn quốc giúp tái sử dụng vỏ chai và cắt giảm hàng chục tấn rác thải nhựa mỗi năm.',
    },
  ],
  bestSellers: HOME_BEST_SELLERS,
  ecoEnzyme: {
    badge: 'SỨC MẠNH CỦA ECO-ENZYMES',
    title: 'Khi thiên nhiên tự giải quyết vết bẩn cứng đầu',
    description:
      'Eco-Enzyme là dung dịch sinh học giàu các nhóm enzyme tự nhiên (Amylase, Protease, Lipase, Pectinase) sinh ra từ quá trình lên men vỏ dứa. Thay vì bào mòn bề mặt bằng hóa chất mạnh, enzyme cắt nhỏ liên kết dầu mỡ và vết bẩn hữu cơ để nước cuốn trôi nhẹ nhàng.',
    bullets: [
      'Phân giải dầu mỡ, tinh bột và mảng bám protein ở cấp độ phân tử.',
      'Giảm lượng nước xả tráng cần dùng nhờ ít bọt và dễ hòa tan.',
      'An toàn cho cả gia đình có trẻ nhỏ, mẹ bầu và thú cưng.',
    ],
    ctaLabel: 'KHÁM PHÁ CƠ CHẾ ENZYME',
    ctaHref: ROUTES.ECO_ENZYME_ORIGIN,
    imageUrl: createPlaceholderImage({
      label: 'Cơ chế Eco-Enzyme',
      subtitle: 'Amylase • Protease • Lipase • Pectinase',
      width: 780,
      height: 580,
      tone: 'green',
    }),
  },
  certifications: [
    {
      id: 'hvnclc',
      shortName: 'HVNCLC',
      fullName: 'Hàng Việt Nam Chất Lượng Cao',
      year: '2023 – 2026',
      href: `${ROUTES.ABOUT_CERTIFICATIONS}#hvnclc`,
    },
    {
      id: 'vegan',
      shortName: 'VEGAN',
      fullName: 'The Vegan Society (UK)',
      year: 'Thuần chay quốc tế',
      href: `${ROUTES.ABOUT_CERTIFICATIONS}#vegan`,
    },
    {
      id: 'ocop',
      shortName: 'OCOP',
      fullName: 'One Commune One Product',
      year: 'Sản phẩm tiêu biểu 4 sao',
      href: `${ROUTES.ABOUT_CERTIFICATIONS}#ocop`,
    },
    {
      id: 'haccp',
      shortName: 'HACCP',
      fullName: 'HACCP Codex 2020',
      year: 'Kiểm soát an toàn quy trình',
      href: `${ROUTES.ABOUT_CERTIFICATIONS}#haccp`,
    },
    {
      id: 'iso-9001',
      shortName: 'ISO 9001',
      fullName: 'ISO 9001:2015',
      year: 'Quản lý chất lượng quốc tế',
      href: `${ROUTES.ABOUT_CERTIFICATIONS}#iso-9001`,
    },
  ],
  // Audit Fix §6.3 (docs/design.md): Review Card #1 dùng giá sale 98.000đ và giá gốc 118.000đ
  reviews: [
    {
      id: 'review-1',
      productSlug: 'nuoc-lau-san',
      productName: 'NƯỚC LAU SÀN SINH HỌC FUWA3E',
      price: 98000,
      originalPrice: 118000,
      imageUrl: createPlaceholderImage({
        label: 'Nước lau sàn 1L',
        subtitle: '98.000đ (Gốc 118.000đ)',
        width: 400,
        height: 400,
        tone: 'green',
      }),
      reviewTitle: 'SÀN SẠCH THOÁNG, BÉ CHƠI TRÊN SÀN RẤT AN TÂM',
      reviewBody:
        'Nhà mình có em bé mới tập bò nên rất kỹ chuyện nước lau sàn. Chuyển sang FUWA3E thấy sàn khô nhanh, không hề dính chân, mùi sả chanh dịu nhẹ tự nhiên chứ không nồng hắc như loại hóa chất trước đây.',
      rating: 5,
      reviewerName: 'Chị Minh Anh — TP. Hồ Chí Minh',
    },
    {
      id: 'review-2',
      productSlug: 'nuoc-rua-chen',
      productName: 'NƯỚC RỬA CHÉN HỮU CƠ FUWA3E',
      price: 78000,
      originalPrice: 95000,
      imageUrl: createPlaceholderImage({
        label: 'Nước rửa chén 500ml',
        subtitle: '78.000đ (Gốc 95.000đ)',
        width: 400,
        height: 400,
        tone: 'yellow',
      }),
      reviewTitle: 'DA TAY KHÔNG CÒN BONG TRÓC VÀO MÙA HANH KHÔ',
      reviewBody:
        'Trước kia mỗi lần rửa bát xong là da tay mình đỏ rát phải đeo găng suốt. Dùng nước rửa chén enzyme dứa của FUWA3E hơn nửa năm nay, dầu mỡ vẫn trôi sạch mà tay mềm hẳn, tráng nước rất nhanh sạch.',
      rating: 5,
      reviewerName: 'Chị Thảo Nguyên — Hà Nội',
    },
    {
      id: 'review-3',
      productSlug: 'gel-rua-chen-cho-may',
      productName: 'GEL RỬA CHÉN CHO MÁY FUWA3E',
      price: 165000,
      originalPrice: 186000,
      imageUrl: createPlaceholderImage({
        label: 'Gel rửa chén máy',
        subtitle: '165.000đ (Gốc 186.000đ)',
        width: 400,
        height: 400,
        tone: 'cream',
      }),
      reviewTitle: 'CHÉN ĐĨA SÁNG BÓNG, KHÔNG BỊ MÙI HÓA CHẤT TRONG MÁY',
      reviewBody:
        'Dùng cho máy rửa chén Bosch rất hợp, không bị đọng cặn trắng ở ly thủy tinh và mở cửa máy ra chỉ thấy mùi thơm thoang thoảng dễ chịu. Mình toàn mang can đi Refill ở trạm gần nhà rất tiết kiệm.',
      rating: 5,
      reviewerName: 'Anh Quốc Bảo — Đà Nẵng',
    },
  ],
  dealHot: {
    title: 'Deal HOT!!!',
    subtitle:
      'Ưu đãi combo tiết kiệm dành riêng cho gian bếp và tổ ấm xanh — số lượng quà tặng có hạn.',
    countdownSeconds: 2 * 86400 + 14 * 3600 + 36 * 60 + 25,
    combos: HOME_COMBO_DEALS,
  },
  rebirthStory: {
    eyebrow: 'HÀNH TRÌNH TÁI SINH TỪ PHỤ PHẨM NÔNG NGHIỆP',
    title: 'Đãi “rác” tìm vàng trên những cánh đồng dứa Thanh Hóa',
    description:
      'Khởi đầu từ trăn trở trước hàng trăm tấn vỏ dứa bị bỏ lại sau mỗi mùa chế biến nông sản, FUWA3E biến phụ phẩm tưởng chừng bỏ đi thành chế phẩm sinh học lành tính — tạo thêm thu nhập cho nông dân và bảo vệ hệ sinh thái nước.',
    highlights: [
      { value: '500+ tấn', label: 'Vỏ dứa được tái sinh mỗi năm' },
      {
        value: '63 tỉnh thành',
        label: 'Hệ thống đại lý & khách hàng tin dùng',
      },
      { value: '3E', label: 'Enzyme • Ecosystem • Earth' },
    ],
    ctaLabel: 'ĐỌC CÂU CHUYỆN THƯƠNG HIỆU',
    ctaHref: ROUTES.ABOUT_STORY,
    imageUrl: createPlaceholderImage({
      label: 'Hành trình tái sinh vỏ dứa',
      subtitle: 'FUWA Biotech • Từ 2019',
      width: 820,
      height: 540,
      tone: 'yellow',
    }),
  },
  pressQuotes: [
    {
      source: 'VTV1',
      quote:
        'FUWA3E biến hàng trăm tấn vỏ dứa mỗi năm thành chế phẩm tẩy rửa sinh học an toàn, mở ra hướng kinh tế tuần hoàn bền vững tại Việt Nam.',
    },
    {
      source: 'VnExpress',
      quote:
        'Hành trình đãi “rác” tìm vàng ở những cánh đồng dứa Thanh Hóa đã đưa sản phẩm Việt đạt chứng nhận quốc tế The Vegan Society.',
    },
    {
      source: 'Tuổi Trẻ',
      quote:
        'Mô hình hơn 200 trạm Refill FUWA3E giúp người tiêu dùng giảm đáng kể rác thải nhựa dùng một lần trong sinh hoạt hàng ngày.',
    },
    {
      source: 'Thanh Niên',
      quote:
        'Chế phẩm lên men tự nhiên 90 ngày không chỉ làm sạch hiệu quả mà còn góp phần làm sạch đường ống và nguồn nước sinh hoạt.',
    },
    {
      source: 'Forbes Vietnam',
      quote:
        'Một doanh nghiệp xanh tiêu biểu giải bài toán phụ phẩm nông nghiệp bằng công nghệ sinh học gần gũi với mọi gia đình.',
    },
    {
      source: 'Cafebiz',
      quote:
        'Chiến binh trái cây FUWA3E chinh phục người dùng nhờ bảng thành phần minh bạch và trải nghiệm dịu nhẹ cho da nhạy cảm.',
    },
    {
      source: 'VietnamNet',
      quote:
        'Từ dự án khởi nghiệp xã hội đến giải thưởng Human Act Prize và ClimateLaunchpad, FUWA3E khẳng định vị thế hàng Việt chất lượng cao.',
    },
  ],
};
