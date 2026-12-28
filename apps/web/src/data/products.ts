import type {
  Product,
  ProductVariant,
  ProductFunctionCode,
  ProductCategorySlug,
} from './types';

const PRODUCT_IMAGE_MAP: Record<string, string> = {
  'nuoc-lau-san': '/images/products/nuoc-lau-san.webp',
  'lau-da-nang': '/images/products/lau-da-nang.webp',
  'nuoc-lau-ban-tho': '/images/products/nuoc-lau-ban-tho.webp',
  've-sinh-nha-tam-toilet': '/images/products/ve-sinh-nha-tam-va-toilet.webp',
  'nuoc-rua-chen': '/images/products/nuoc-rua-chen.webp',
  'gel-rua-chen-cho-may': '/images/products/gel-rua-chen.webp',
  'muoi-rua-chen-cho-may': '/images/products/muoi-rua-chen.webp',
  'nuoc-ho-tro-xa-lam-bong': '/images/products/nuoc-ho-tro-xa-va-lam-bong.webp',
  'nuoc-ngam-rua-thuc-pham': '/images/products/nuoc-ngam-rua-thuc-pham.webp',
  'nuoc-rua-tay': '/images/products/nuoc-rua-tay.webp',
  'nuoc-rua-tay-dang-bot': '/images/products/nuoc-rua-tay-dang-bot.webp',
  'nuoc-giat-huong-bac-ha': '/images/products/nuoc-giat-bo-hon.webp',
  'nuoc-giat-huong-cam': '/images/products/nuoc-giat-huu-co.webp',
  'nuoc-giat-do-lot': '/images/products/nuoc-giat-do-lot.webp',
};

const categories = {
  've-sinh-nha-cua': 'Vệ sinh nhà cửa',
  've-sinh-nha-bep': 'Vệ sinh nhà bếp',
  've-sinh-hang-ngay': 'Vệ sinh hàng ngày',
};

function size(
  volume: string,
  price: number,
  originalPrice?: number,
  scent?: string,
): ProductVariant {
  return {
    id: [volume, scent].filter(Boolean).join('-'),
    volume,
    scent,
    label: [volume, scent].filter(Boolean).join(' · '),
    price,
    originalPrice,
    inStock: true,
  };
}

// Giá khởi điểm và số đánh giá theo frame 93:950. Các lựa chọn thiếu trong cache dùng dữ liệu demo.
function product(
  slug: string,
  name: string,
  category: ProductCategorySlug,
  code: ProductFunctionCode,
  reviewCount: number,
  shortDescription: string,
  variants: ProductVariant[],
  isBestSeller = false,
): Product {
  const imageUrl =
    PRODUCT_IMAGE_MAP[slug] ?? '/images/products/nuoc-rua-chen.webp';
  const gallery = [imageUrl];
  return {
    id: slug,
    slug,
    name,
    category,
    categoryLabel: categories[category],
    shortDescription,
    functionCodes: [code],
    rating: 5,
    reviewCount,
    isBestSeller,
    variants,
    imageUrl,
    gallery,
    uspBadges: [
      { title: 'Thành phần tự nhiên' },
      { title: 'An toàn & lành tính' },
      { title: 'Thân thiện với môi trường' },
      { title: 'Giao hàng toàn quốc' },
    ],
    tabs: {
      info:
        shortDescription +
        ' Sản phẩm thuộc dòng ' +
        categories[category].toLocaleLowerCase('vi') +
        ' của FUWA3E.',
      ingredients:
        slug === 'muoi-rua-chen-cho-may'
          ? 'Muối chuyên dụng cho máy rửa chén.'
          : 'Xem danh sách thành phần chi tiết trên nhãn ' +
            name.toLocaleLowerCase('vi') +
            '.',
      usage:
        'Đọc hướng dẫn về liều lượng trên bao bì trước khi dùng. Đóng kín sau khi sử dụng và bảo quản nơi khô ráo.',
      reviewsSummary: reviewCount + ' lượt đánh giá · 5/5 sao',
      faq: [
        {
          question: 'Sản phẩm có những quy cách nào?',
          answer: variants.map((v) => v.label).join(', ') + '.',
        },
        {
          question: 'Tôi có thể chọn nhiều loại trong một đơn không?',
          answer:
            'Chọn từng loại, thêm vào giỏ rồi đánh dấu các sản phẩm muốn mua.',
        },
      ],
    },
  };
}
const home = 've-sinh-nha-cua',
  kitchen = 've-sinh-nha-bep',
  daily = 've-sinh-hang-ngay';
export const products: Product[] = [
  product(
    'nuoc-lau-san',
    'Nước lau sàn',
    home,
    'FNC-01',
    243,
    'Làm sạch bụi bẩn và vết bám trên sàn nhà.',
    [
      size('100ml', 19000, 23800, 'Hương cam'),
      size('100ml', 21000, 25000, 'Sả chanh'),
      size('1L', 98000, 118000, 'Hương cam'),
      size('1L', 105000, 125000, 'Sả chanh'),
    ],
    true,
  ),
  product(
    'lau-da-nang',
    'Lau đa năng',
    home,
    'FNC-01',
    293,
    'Dùng cho mặt bàn, kệ và các bề mặt trong nhà.',
    [size('100ml', 20000, 24000), size('500ml', 89000, 105000)],
    true,
  ),
  product(
    'nuoc-lau-ban-tho',
    'Nước lau bàn thờ',
    home,
    'FNC-01',
    293,
    'Lau bụi trên bề mặt bàn thờ và đồ thờ cúng.',
    [size('500ml', 155000, 186000)],
  ),
  product(
    've-sinh-nha-tam-toilet',
    'Vệ sinh nhà tắm và toilet',
    home,
    'FNC-02',
    293,
    'Làm sạch vết bám ở khu vực phòng tắm và bồn cầu.',
    [size('100ml', 20000, 24000), size('500ml', 95000)],
  ),
  product(
    'nuoc-rua-chen',
    'Nước rửa chén',
    kitchen,
    'FNC-03',
    250,
    'Rửa chén đĩa bằng tay, làm sạch dầu mỡ sau bữa ăn.',
    [
      size('100ml', 19000, 23800, 'Hương dứa'),
      size('500ml', 65000, 79000, 'Hương dứa'),
      size('500ml', 69000, 82000, 'Sả chanh'),
    ],
    true,
  ),
  product(
    'gel-rua-chen-cho-may',
    'Gel rửa chén cho máy',
    kitchen,
    'FNC-04',
    362,
    'Gel làm sạch chén đĩa trong chu trình rửa máy.',
    [size('1L', 175000, 180000), size('2L', 329000)],
  ),
  product(
    'muoi-rua-chen-cho-may',
    'Muối rửa chén cho máy',
    kitchen,
    'FNC-04',
    293,
    'Hỗ trợ hệ thống làm mềm nước của máy rửa chén.',
    [size('2kg', 165000, 186000)],
  ),
  product(
    'nuoc-ho-tro-xa-lam-bong',
    'Nước hỗ trợ xả và làm bóng',
    kitchen,
    'FNC-04',
    142,
    'Hỗ trợ tráng sạch và hạn chế vệt nước trên ly, chén.',
    [size('500ml', 140000, 155000)],
  ),
  product(
    'nuoc-ngam-rua-thuc-pham',
    'Nước ngâm rửa thực phẩm',
    kitchen,
    'FNC-05',
    196,
    'Dùng khi sơ chế rau củ và trái cây.',
    [size('100ml', 18000, 24000), size('500ml', 79000)],
  ),
  product(
    'nuoc-rua-tay',
    'Nước rửa tay',
    daily,
    'FNC-07',
    126,
    'Làm sạch tay trong sinh hoạt hằng ngày.',
    [
      size('500ml', 86000, 105000, 'Hương cam'),
      size('500ml', 89000, 105000, 'Bạc hà'),
    ],
  ),
  product(
    'nuoc-rua-tay-dang-bot',
    'Nước rửa tay dạng bọt',
    daily,
    'FNC-07',
    35,
    'Vòi tạo bọt tiện dùng cho cả gia đình.',
    [size('300ml', 98000, 119000)],
  ),
  product(
    'nuoc-giat-huong-bac-ha',
    'Nước giặt hương bạc hà',
    daily,
    'FNC-06',
    165,
    'Giặt sạch quần áo với hương bạc hà.',
    [size('100ml', 21000, 25000), size('500ml', 89000), size('3,5L', 415000)],
  ),
  product(
    'nuoc-giat-huong-cam',
    'Nước giặt hương cam',
    daily,
    'FNC-06',
    35,
    'Làm sạch và hỗ trợ làm mềm vải với hương cam.',
    [size('100ml', 20000, 24000), size('500ml', 86000), size('3,5L', 415000)],
  ),
  product(
    'nuoc-giat-do-lot',
    'Nước giặt đồ lót',
    daily,
    'FNC-06',
    35,
    'Giặt riêng đồ lót và các loại vải mỏng.',
    [size('500ml', 110000, 132000)],
  ),
];
