import type { PressQuote } from '@taxonomy/ui';
import { createPlaceholderImage } from '../lib/placeholder-image';
import { ROUTES } from '../lib/routes';

export interface HomeCategoryRow {
  slug: string;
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
