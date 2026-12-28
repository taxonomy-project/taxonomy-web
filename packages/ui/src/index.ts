export { cn, formatVnd } from './utils';

// 1-5. Layout & Navigation
export {
  AnnouncementBar,
  type AnnouncementBarProps,
} from './components/layout/announcement-bar';
export {
  SiteNavbar,
  DEFAULT_NAV_ITEMS,
  type SiteNavbarProps,
  type NavItem,
  type NavColumn,
  type NavSubItem,
} from './components/layout/site-navbar';
export {
  SubNavBar,
  type SubNavBarProps,
  type SubNavItem,
  type SubNavTone,
} from './components/layout/sub-nav-bar';
export {
  SiteFooter,
  type SiteFooterProps,
} from './components/layout/site-footer';
export {
  Breadcrumb,
  Pagination,
  type BreadcrumbProps,
  type BreadcrumbItem,
  type PaginationProps,
} from './components/layout/breadcrumb-pagination';

// 6-9. Buttons, Headings, Forms & E-commerce Controls
export {
  FuwaButton,
  fuwaButtonClasses,
  type FuwaButtonProps,
  type FuwaButtonVariant,
  type FuwaButtonSize,
} from './components/controls/button';
export {
  SectionHeading,
  type SectionHeadingProps,
} from './components/controls/section-heading';
export {
  PillInput,
  PillTextarea,
  FuwaCheckbox,
  SearchInput,
  type PillInputProps,
  type PillTextareaProps,
  type FuwaCheckboxProps,
  type SearchInputProps,
} from './components/controls/form-controls';
export {
  QuantityStepper,
  VariantChip,
  PriceDisplay,
  RatingStars,
  type QuantityStepperProps,
  type VariantChipProps,
  type PriceDisplayProps,
  type RatingStarsProps,
} from './components/controls/ecommerce-controls';

// 10-16. Cards & Domain Modules
export {
  ProductCard,
  type ProductCardProps,
} from './components/cards/product-card';
export {
  ComboDealCard,
  type ComboDealCardProps,
} from './components/cards/combo-deal-card';
export {
  CustomerReviewCard,
  ReviewCarousel,
  type CustomerReviewCardProps,
  type ReviewCarouselProps,
  type CustomerReviewItem,
} from './components/cards/review-carousel';
export {
  ArticleCard,
  type ArticleCardProps,
} from './components/cards/article-card';
export {
  BlogCategoryCard,
  NeedPosterCard,
  type BlogCategoryCardProps,
  type NeedPosterCardProps,
} from './components/cards/category-cards';
export {
  UspBadgeCard,
  PromoCouponBanner,
  type UspBadgeCardProps,
  type PromoCouponBannerProps,
} from './components/cards/promo-usp-cards';
export {
  CartItemRow,
  type CartItemRowProps,
} from './components/cards/cart-item-row';

// 17-23. Overlays, Tabs & Interactive Widgets
export {
  ProductFilterOverlay,
  DEFAULT_FUNCTION_GROUPS,
  DEFAULT_PRICE_OPTIONS,
  type ProductFilterOverlayProps,
  type FilterGroup,
  type FilterOption,
} from './components/widgets/product-filter-overlay';
export {
  ProductInfoTabBar,
  DEFAULT_PDP_TABS,
  type ProductInfoTabBarProps,
  type ProductInfoTab,
} from './components/widgets/product-info-tab-bar';
export {
  CountdownTimer,
  type CountdownTimerProps,
} from './components/widgets/countdown-timer';
export {
  FermentationTimeline,
  DEFAULT_FERMENTATION_STAGES,
  type FermentationTimelineProps,
  type FermentationStage,
} from './components/widgets/fermentation-timeline';
export {
  PressQuoteSlider,
  DEFAULT_PRESS_QUOTES,
  type PressQuoteSliderProps,
  type PressQuote,
} from './components/widgets/press-quote-slider';
export {
  OrderSuccessModal,
  type OrderSuccessModalProps,
} from './components/widgets/order-success-modal';
export {
  ArticleTableOfContents,
  type ArticleTableOfContentsProps,
  type TocHeading,
} from './components/widgets/article-toc';
