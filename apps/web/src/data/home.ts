import type { PressQuote } from '@taxonomy/ui';
import { ROUTES } from '../lib/routes';

export interface HomeCategoryBottle {
  slug: string;
  name: string;
  description: string;
  src: string;
  alt: string;
  href: string;
}

export interface HomeCategoryRow {
  slug: string;
  title: string;
  description: string;
  href: string;
  bottles: HomeCategoryBottle[];
}

export interface HomeCommitmentItem {
  id: string;
  iconUrl: string;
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
  imageUrl: string;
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
  commitments: HomeCommitmentItem[];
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

export const HOME_CATEGORY_ROWS: HomeCategoryRow[] = [
  {
    slug: 've-sinh-nha-cua',
    title: 'VỆ SINH NHÀ CỬA',
    description: 'Giải pháp làm sạch dành cho nhà cửa',
    href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-cua'),
    bottles: [
      {
        slug: 'nuoc-lau-san',
        name: 'Nước lau sàn Fuwa3e',
        description:
          'Làm sạch hiệu quả vết bẩn ngăn ngừa vi khuẩn, đuổi muỗi tối ưu.',
        src: '/images/home/categories/nlssc-500ml.webp',
        alt: 'Nước lau sàn sả chanh FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-cua'),
      },
      {
        slug: 'lau-da-nang',
        name: 'Lau đa năng Fuwa3e',
        description: 'Làm sạch vết bẩn dầu mỡ giúp sáng bóng các loại bề mặt.',
        src: '/images/home/categories/ldn-500ml.webp',
        alt: 'Lau đa năng FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-cua'),
      },
      {
        slug: 'nuoc-lau-ban-tho',
        name: 'Nước lau bàn thờ Fuwa3e',
        description: 'Làm sạch bụi bẩn, xịt thơm và khử mùi ấm mức dịu nhẹ.',
        src: '/images/home/categories/lbt-500ml.webp',
        alt: 'Nước lau bàn thờ FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-cua'),
      },
      {
        slug: 've-sinh-nha-tam-toilet',
        name: 'Vệ sinh nhà tắm và toilet Fuwa3e',
        description:
          'Làm sạch mảng bám, vết hoen ố, khử mùi hôi toilet hiệu quả.',
        src: '/images/home/categories/vsnt-500ml.webp',
        alt: 'Vệ sinh nhà tắm & toilet FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-cua'),
      },
    ],
  },
  {
    slug: 've-sinh-nha-bep',
    title: 'VỆ SINH NHÀ BẾP',
    description: 'Giải pháp làm sạch dành cho căn bếp',
    href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-bep'),
    bottles: [
      {
        slug: 'muoi-rua-chen-cho-may',
        name: 'Muối rửa chén cho máy Fuwa3e',
        description: 'Làm mềm nước cứng, hạn chế cặn vôi bảo vệ máy rửa chén.',
        src: '/images/home/categories/muoi-rua-chen.webp',
        alt: 'Muối rửa chén FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-bep'),
      },
      {
        slug: 'nuoc-rua-chen',
        name: 'Nước rửa chén Fuwa3e',
        description: 'Làm sạch dầu mỡ, khử mùi tanh, lành tính dịu nhẹ da tay.',
        src: '/images/home/categories/nrc-500ml.webp',
        alt: 'Nước rửa chén FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-bep'),
      },
      {
        slug: 'gel-rua-chen-cho-may',
        name: 'Gel rửa chén cho máy Fuwa3e',
        description: 'Làm sạch chén dĩa, vết dầu mỡ hiệu quả hạn chế đóng cặn.',
        src: '/images/home/categories/grccm-500ml.webp',
        alt: 'Gel rửa chén cho máy FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-bep'),
      },
      {
        slug: 'nuoc-ho-tro-xa-lam-bong',
        name: 'Nước hỗ trợ xả và làm bóng Fuwa3e',
        description: 'Giúp chén dĩa nhanh khô, sáng bóng và giảm vết nước.',
        src: '/images/home/categories/lam-bong.webp',
        alt: 'Nước hỗ trợ xả và làm bóng FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-bep'),
      },
      {
        slug: 'nuoc-ngam-rua-thuc-pham',
        name: 'Nước ngâm rửa thực phẩm Fuwa3e',
        description:
          'Hỗ trợ làm sạch bụi bẩn, tạp chất bề mặt rau củ quả tươi.',
        src: '/images/home/categories/nrtp-1l.webp',
        alt: 'Nước ngâm rửa thực phẩm FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-nha-bep'),
      },
    ],
  },
  {
    slug: 've-sinh-hang-ngay',
    title: 'VỆ SINH HÀNG NGÀY',
    description: 'Giải pháp chăm sóc dành cho cơ thể',
    href: ROUTES.PRODUCT_CATEGORY('ve-sinh-hang-ngay'),
    bottles: [
      {
        slug: 'nuoc-rua-tay',
        name: 'Nước rửa tay Fuwa3e',
        description: 'Làm sạch dịu nhẹ, bảo vệ làn da tay mỗi ngày.',
        src: '/images/home/categories/nrt-300ml.webp',
        alt: 'Nước rửa tay FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-hang-ngay'),
      },
      {
        slug: 'nuoc-rua-tay-dang-bot',
        name: 'Nước rửa tay dạng bọt Fuwa3e',
        description: 'Làm sạch da tay bằng bọt mịn, hỗ trợ dưỡng ẩm dịu nhẹ.',
        src: '/images/home/categories/nrtdb-500ml.webp',
        alt: 'Nước rửa tay dạng bọt FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-hang-ngay'),
      },
      {
        slug: 'nuoc-giat-do-lot',
        name: 'Nước giặt đồ lót Fuwa3e',
        description: 'Làm sạch vết bẩn sinh học, khử mùi và chăm sóc đồ lót.',
        src: '/images/home/categories/ngdl-500ml.webp',
        alt: 'Nước giặt đồ lót FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-hang-ngay'),
      },
      {
        slug: 'nuoc-giat-huong-cam',
        name: 'Nước giặt Fuwa3e Hương cam',
        description:
          'Làm sạch vết bẩn trên quần áo, hương cam dịu nhẹ dễ chịu.',
        src: '/images/home/categories/nghc-3-5l.webp',
        alt: 'Nước giặt hương cam 3.5L FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-hang-ngay'),
      },
      {
        slug: 'nuoc-giat-huong-bac-ha',
        name: 'Nước giặt Fuwa3e Hương bạc hà',
        description:
          'Làm sạch sâu, lưu hương bạc hà the mát, phù hợp cả da nhạy cảm.',
        src: '/images/home/categories/ngbh-3-5l.webp',
        alt: 'Nước giặt hương bạc hà 3.5L FUWA3E',
        href: ROUTES.PRODUCT_CATEGORY('ve-sinh-hang-ngay'),
      },
    ],
  },
];

export const HOME_CONTENT: HomeContentData = {
  hero: {
    brandMark: 'FUWA3E',
    eyebrow: 'KHỞI NGUỒN TỪ ĐỒI DỨA XỨ THANH',
    slogan: 'Sạch sâu từ vỏ dứa\nAn toàn cho cả nhà',
    description:
      'Làm sạch hiệu quả, dịu nhẹ với da tay, an toàn cho sức khỏe và hệ sinh thái thông qua công nghệ eco-enzyme lên men từ vỏ dứa. FUWA3E là thương hiệu làm sạch từ vỏ dứa đầu tiên của Việt Nam, được tin dùng tại Mỹ và nhiều quốc gia.',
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
    heroImageUrl: '/images/home/hero-banner.webp',
  },
  commitments: [
    {
      id: 'commit-ferment',
      iconUrl: '/images/home/commit-nature.webp',
      number: '01',
      title: 'Có nguồn gốc từ thiên nhiên',
      description:
        'Eco-Enzyme được lên men tự nhiên từ vỏ dứa kết hợp với tinh dầu thiên nhiên.',
    },
    {
      id: 'commit-eco',
      iconUrl: '/images/home/commit-eco.webp',
      number: '02',
      title: 'Thân thiện với môi trường',
      description: 'Cam kết không gây ô nhiễm môi trường',
    },
    {
      id: 'commit-safe',
      iconUrl: '/images/home/commit-safe.webp',
      number: '03',
      title: 'An toàn cho sức khỏe',
      description: 'An toàn sinh học, không gây hại cho da tay',
    },
    {
      id: 'commit-refill',
      iconUrl: '/images/home/commit-community.webp',
      number: '04',
      title: 'Chia sẻ lợi ích xã hội',
      description:
        'Thúc đẩy kinh tế tuần hoàn và nâng cao nhận thức cộng đồng về môi trường',
    },
  ],
  ecoEnzyme: {
    badge: 'SỨC MẠNH CỦA ENZYMES',
    title: 'Điều gì làm nên sự khác biệt của eco-enzymes?',
    description:
      'Quá trình lên men vỏ dứa tạo ra phức hợp làm sạch có nguồn gốc sinh học, chứa enzyme và các axit hữu cơ. Các thành phần này phân giải chất bẩn hữu cơ, loại bỏ mùi khó chịu và làm sạch nhẹ nhàng. Kết hợp cùng chất hoạt động bề mặt có nguồn gốc thực vật, sản phẩm giúp cuốn trôi các vết bẩn cứng đầu, mang lại hiệu quả làm sạch toàn diện.',
    bullets: [
      'Phân giải dầu mỡ, tinh bột và mảng bám protein ở cấp độ phân tử.',
      'Giảm lượng nước xả tráng cần dùng nhờ ít bọt và dễ hòa tan.',
      'An toàn cho cả gia đình có trẻ nhỏ, mẹ bầu và thú cưng.',
    ],
    ctaLabel: 'Khám phá quy trình lên men',
    ctaHref: ROUTES.ECO_ENZYME_PROCESS,
    imageUrl: '/images/home/eco-enzyme.webp',
  },
  certifications: [
    {
      id: 'hvnclc',
      shortName: 'HVNCLC',
      fullName: 'HÀNG VIỆT NAM CHẤT LƯỢNG CAO',
      year: '',
      href: `${ROUTES.ABOUT_CERTIFICATIONS}#hvnclc`,
      imageUrl: '/images/certifications/hvnclc.webp',
    },
    {
      id: 'vegan',
      shortName: 'VEGAN',
      fullName: 'THE VEGAN SOCIETY',
      year: '',
      href: `${ROUTES.ABOUT_CERTIFICATIONS}#vegan`,
      imageUrl: '/images/certifications/vegan.webp',
    },
    {
      id: 'ocop',
      shortName: 'OCOP',
      fullName: 'OCOP 4 SAO',
      year: '2020 - 2021',
      href: `${ROUTES.ABOUT_CERTIFICATIONS}#ocop`,
      imageUrl: '/images/certifications/ocop.webp',
    },
    {
      id: 'haccp',
      shortName: 'HACCP',
      fullName: 'HACCP CODEX 2020',
      year: '(CXC 1-1969)',
      href: `${ROUTES.ABOUT_CERTIFICATIONS}#haccp`,
      imageUrl: '/images/certifications/haccp.webp',
    },
    {
      id: 'iso-9001',
      shortName: 'ISO 9001',
      fullName: 'ISO 9001:2015',
      year: '',
      href: `${ROUTES.ABOUT_CERTIFICATIONS}#iso-9001`,
      imageUrl: '/images/certifications/iso-9001.webp',
    },
  ],
  rebirthStory: {
    eyebrow: 'ĐÃI “RÁC” TÌM VÀNG Ở NHỮNG CÁNH ĐỒNG THANH HÓA',
    title: 'Hành trình tái sinh\ntừ vỏ dứa',
    description:
      'Thay vì để vỏ dứa trở thành chất thải, FUWA3E lựa chọn trao cho chúng một vòng đời mới bằng công nghệ eco-enzyme, tạo ra giải pháp làm sạch hiệu quả và góp phần thúc đẩy kinh tế tuần hoàn.',
    highlights: [
      { value: '500+ tấn', label: 'Vỏ dứa được tái sinh mỗi năm' },
      {
        value: '63 tỉnh thành',
        label: 'Hệ thống đại lý & khách hàng tin dùng',
      },
      { value: '3E', label: 'Enzyme • Ecosystem • Earth' },
    ],
    ctaLabel: 'Tìm hiểu thêm',
    ctaHref: ROUTES.ABOUT_STORY,
    imageUrl: '/images/home/rebirth-story.webp',
  },
  pressQuotes: [
    {
      source: 'VTV1',
      quote:
        'Giúp người tiêu dùng vừa có thêm một lựa chọn xanh với chi phí ở mức hợp lý đồng thời góp phần hướng tới một lối sống xanh, thân thiện với môi trường',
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
