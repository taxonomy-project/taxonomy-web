// Temporary types derived manually from supabase/migrations. Replace using the Cloud CLI.
import type { DataScope } from './environment';
import type { EventName, TrafficSource } from './analytics';
import type { OrderStatus, ProductSummary } from './orders';

type Table<
  Row extends Record<string, unknown>,
  Defaults extends keyof Row = never,
> = {
  Row: Row;
  Insert: Omit<Row, Defaults> & Partial<Pick<Row, Defaults>>;
  Update: Partial<Row>;
  Relationships: [];
};

type ProductRow = ProductSummary & {
  category_id: string | null;
  published: boolean;
  image_path: string | null;
  ingredients: string;
  instructions: string;
  gallery_paths?: string[];
  function_codes?: string[];
  sold_label?: string;
  rating?: number;
  review_count?: number;
  highlights?: string[];
  is_best_seller?: boolean;
  faqs?: Array<{ question: string; answer: string }>;
};
type VariantRow = {
  id: string;
  product_id: string;
  name: string;
  available: boolean;
  price: number | null;
  original_price?: number | null;
  volume?: string;
  scent?: string;
};
type ProductReviewRow = {
  id: string;
  product_id: string;
  reviewer_name: string;
  rating: number;
  title: string;
  body: string;
  created_at: string;
};
type ProductQuestionRow = {
  id: string;
  product_id: string;
  asker_name: string;
  question: string;
  answer: string;
  created_at: string;
};
type FormAttemptRow = {
  data_scope: DataScope;
  id: string;
  visitor_id: string;
  session_id: string;
  product_id: string;
  checkout_products: string[] | null;
  opened_at: string;
  started_at: string | null;
  submitted_at: string | null;
};
export type CheckoutLine = {
  product_id: string;
  variant_id: string;
  product_name: string;
  variant_name: string;
  quantity: number;
  unit_price: number;
};
type OrderRow = {
  checkout_items: CheckoutLine[] | null;
  subtotal: number | null;
  discount_amount: number | null;
  total: number | null;
  voucher_code: string | null;
  customer_id: string | null;
  id: string;
  data_scope: DataScope;
  idempotency_key: string;
  product_id: string;
  variant_id: string;
  product_name: string;
  variant_name: string;
  quantity: number;
  customer_name: string;
  phone: string;
  email: string | null;
  address: string;
  note: string | null;
  status: OrderStatus;
  form_attempt_id: string | null;
  created_at: string;
  updated_at: string;
};
export type PublishedEntry = {
  id: string;
  data_scope: DataScope;
  kind: 'article' | 'page' | 'menu' | 'banner' | 'seo';
  title: string;
  path: string;
  category: string;
  parent: string;
  og_title: string;
  og_description: string;
  description: string;
  body: string;
  image: string;
  alt: string;
  position: number;
  published: boolean;
  updated_at: string;
  tags?: string[];
  read_time_minutes?: number;
  author?: string;
  published_label?: string;
};
type AnalyticsRow = {
  data_scope: DataScope;
  id: string;
  name: EventName;
  visitor_id: string;
  session_id: string;
  source: TrafficSource;
  product_id: string | null;
  form_attempt_id: string | null;
  page: string | null;
  cta_id: string | null;
  occurred_at: string;
};

export type Database = {
  public: {
    Tables: {
      categories: Table<{ id: string; slug: string; name: string }, 'id'>;
      products: Table<
        ProductRow,
        | 'id'
        | 'category_id'
        | 'published'
        | 'description'
        | 'is_sample'
        | 'image_path'
        | 'ingredients'
        | 'instructions'
      >;
      product_variants: Table<
        VariantRow,
        'id' | 'available' | 'price' | 'original_price' | 'volume' | 'scent'
      >;
      product_reviews: Table<
        ProductReviewRow,
        'id' | 'rating' | 'title' | 'created_at'
      >;
      product_questions: Table<
        ProductQuestionRow,
        'id' | 'answer' | 'created_at'
      >;
      admin_roles: Table<{ name: string }>;
      admin_role_permissions: Table<{ role_name: string; permission: string }>;
      admin_user_roles: Table<{ user_id: string; role_name: string }>;
      orders: Table<
        OrderRow,
        | 'id'
        | 'email'
        | 'note'
        | 'status'
        | 'form_attempt_id'
        | 'checkout_items'
        | 'subtotal'
        | 'discount_amount'
        | 'total'
        | 'voucher_code'
        | 'customer_id'
        | 'created_at'
        | 'updated_at'
      >;
      form_attempts: Table<
        FormAttemptRow,
        'checkout_products' | 'opened_at' | 'started_at' | 'submitted_at'
      >;
      analytics_events: Table<
        AnalyticsRow,
        'occurred_at' | 'product_id' | 'form_attempt_id' | 'page' | 'cta_id'
      >;
    };
    Views: Record<never, never>;
    Functions: {
      save_catalog_product: {
        Args: { payload: Record<string, unknown> };
        Returns: string;
      };
      remove_catalog_product: { Args: { target: string }; Returns: boolean };
      admin_analytics: {
        Args: {
          requested_scope: DataScope;
          first_day: string;
          last_day: string;
        };
        Returns: unknown;
      };
      published_content: {
        Args: {
          requested_scope: DataScope;
          requested_kind: PublishedEntry['kind'];
        };
        Returns: PublishedEntry[];
      };
      admin_directory: {
        Args: Record<never, never>;
        Returns: {
          id: string;
          email: string;
          full_name: string;
          locked: boolean;
          roles: string[];
        }[];
      };
      admin_roles_list: {
        Args: Record<never, never>;
        Returns: {
          name: string;
          label: string;
          permissions: string[];
          member_count: number;
        }[];
      };
      save_admin_role: {
        Args: {
          target_name: string;
          display_label: string;
          granted_permissions: string[];
        };
        Returns: boolean;
      };
      delete_admin_role: {
        Args: { target_name: string };
        Returns: boolean;
      };
      set_admin_access: {
        Args: {
          target_email: string;
          display_name: string;
          new_role: string;
          disabled: boolean;
          expected_id?: string;
        };
        Returns: boolean;
      };
      has_permission: {
        Args: { requested_permission: string };
        Returns: boolean;
      };
      update_order_status: {
        Args: {
          requested_id: string;
          requested_scope: DataScope;
          requested_status: OrderStatus;
        };
        Returns: boolean;
      };
      record_checkout_open: {
        Args: {
          scope: DataScope;
          event_id: string;
          visitor: string;
          session_id: string;
          source: TrafficSource;
          products: string[];
          attempt: string;
        };
        Returns: boolean;
      };
      record_event: {
        Args: {
          scope: DataScope;
          event_id: string;
          event_name: EventName;
          visitor: string;
          session_id: string;
          source: TrafficSource;
          product?: string;
          attempt?: string;
          page_name?: string;
          cta?: string;
        };
        Returns: boolean;
      };
      checkout_with_attempt: {
        Args: Database['public']['Functions']['checkout_cart']['Args'] & {
          attempt: string;
          visitor: string;
          visit_session: string;
        };
        Returns: unknown;
      };
      checkout_cart: {
        Args: {
          requested_scope: DataScope;
          buyer: string;
          request_key: string;
          shipping: Record<string, string>;
          lines: Omit<CheckoutLine, 'product_name' | 'variant_name'>[];
          expected_total: number;
          voucher?: string;
        };
        Returns: unknown;
      };
      register_order: {
        Args: {
          scope: DataScope;
          request_key: string;
          product: string;
          variant: string;
          units: number;
          full_name: string;
          phone_number: string;
          email_address: string;
          delivery_address: string;
          customer_note: string;
          attempt?: string;
          visitor?: string;
          session_id?: string;
          source?: TrafficSource;
        };
        Returns: unknown;
      };
    };
    Enums: {
      data_scope: DataScope;
      order_status: OrderStatus;
      event_name: EventName;
      traffic_source: TrafficSource;
    };
    CompositeTypes: Record<never, never>;
  };
};
