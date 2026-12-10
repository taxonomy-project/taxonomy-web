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
};
type VariantRow = {
  id: string;
  product_id: string;
  name: string;
  available: boolean;
};
type FormAttemptRow = {
  data_scope: DataScope;
  id: string;
  visitor_id: string;
  session_id: string;
  product_id: string;
  opened_at: string;
  started_at: string | null;
  submitted_at: string | null;
};
type OrderRow = {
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
      >;
      product_variants: Table<VariantRow, 'id' | 'available'>;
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
        | 'created_at'
        | 'updated_at'
      >;
      form_attempts: Table<
        FormAttemptRow,
        'opened_at' | 'started_at' | 'submitted_at'
      >;
      analytics_events: Table<
        AnalyticsRow,
        'occurred_at' | 'product_id' | 'form_attempt_id' | 'page' | 'cta_id'
      >;
    };
    Views: Record<never, never>;
    Functions: {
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
