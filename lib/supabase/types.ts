// Generated via Supabase MCP `generate_typescript_types` against the live
// piedmont-leads project schema. Regenerate after any migration.

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      budget_bands: {
        Row: {
          band_label: string
          id: string
          min_value_cents: number
          sort_order: number
          trade_id: string
        }
        Insert: {
          band_label: string
          id?: string
          min_value_cents: number
          sort_order: number
          trade_id: string
        }
        Update: {
          band_label?: string
          id?: string
          min_value_cents?: number
          sort_order?: number
          trade_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "budget_bands_trade_id_fkey"
            columns: ["trade_id"]
            isOneToOne: false
            referencedRelation: "trades"
            referencedColumns: ["id"]
          },
        ]
      }
      buyer_filters: {
        Row: {
          buyer_id: string
          daily_cap: number | null
          id: string
          is_active: boolean
          last_delivered_at: string | null
          min_budget_band_id: string
          served_zip_prefixes: string[]
          trade_id: string
        }
        Insert: {
          buyer_id: string
          daily_cap?: number | null
          id?: string
          is_active?: boolean
          last_delivered_at?: string | null
          min_budget_band_id: string
          served_zip_prefixes?: string[]
          trade_id: string
        }
        Update: {
          buyer_id?: string
          daily_cap?: number | null
          id?: string
          is_active?: boolean
          last_delivered_at?: string | null
          min_budget_band_id?: string
          served_zip_prefixes?: string[]
          trade_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "buyer_filters_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "buyers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "buyer_filters_min_budget_band_id_fkey"
            columns: ["min_budget_band_id"]
            isOneToOne: false
            referencedRelation: "budget_bands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "buyer_filters_trade_id_fkey"
            columns: ["trade_id"]
            isOneToOne: false
            referencedRelation: "trades"
            referencedColumns: ["id"]
          },
        ]
      }
      buyers: {
        Row: {
          auth_user_id: string
          company_name: string
          contact_name: string | null
          created_at: string
          credit_balance_cents: number
          email: string
          free_leads_remaining: number
          id: string
          is_active: boolean
          license_number: string | null
          license_verified_at: string | null
          license_verified_manually: boolean
          payment_method_needs_reauth: boolean
          phone: string | null
          stripe_customer_id: string | null
          stripe_payment_method_id: string | null
        }
        Insert: {
          auth_user_id: string
          company_name: string
          contact_name?: string | null
          created_at?: string
          credit_balance_cents?: number
          email: string
          free_leads_remaining?: number
          id?: string
          is_active?: boolean
          license_number?: string | null
          license_verified_at?: string | null
          license_verified_manually?: boolean
          payment_method_needs_reauth?: boolean
          phone?: string | null
          stripe_customer_id?: string | null
          stripe_payment_method_id?: string | null
        }
        Update: {
          auth_user_id?: string
          company_name?: string
          contact_name?: string | null
          created_at?: string
          credit_balance_cents?: number
          email?: string
          free_leads_remaining?: number
          id?: string
          is_active?: boolean
          license_number?: string | null
          license_verified_at?: string | null
          license_verified_manually?: boolean
          payment_method_needs_reauth?: boolean
          phone?: string | null
          stripe_customer_id?: string | null
          stripe_payment_method_id?: string | null
        }
        Relationships: []
      }
      lead_disputes: {
        Row: {
          buyer_id: string
          category: string
          credit_cents: number | null
          id: string
          lead_id: string
          resolution_note: string | null
          resolved_at: string | null
          status: string
          submitted_at: string
          window_expires_at: string
        }
        Insert: {
          buyer_id: string
          category: string
          credit_cents?: number | null
          id?: string
          lead_id: string
          resolution_note?: string | null
          resolved_at?: string | null
          status?: string
          submitted_at?: string
          window_expires_at: string
        }
        Update: {
          buyer_id?: string
          category?: string
          credit_cents?: number | null
          id?: string
          lead_id?: string
          resolution_note?: string | null
          resolved_at?: string | null
          status?: string
          submitted_at?: string
          window_expires_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_disputes_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "buyers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_disputes_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          budget_band_id: string
          consent_certificate_id: string
          consent_ip: string | null
          consent_tcpa: boolean
          consent_timestamp: string
          consent_user_agent: string | null
          created_at: string
          email: string
          full_name: string
          honeypot_tripped: boolean
          id: string
          ip_address: string | null
          phone: string
          pii_purge_at: string | null
          rejection_reason: string | null
          request_id: string
          routing_status: string
          score: number
          sold_price_cents: number | null
          sold_to_buyer_id: string | null
          source_page: string | null
          status: string
          stripe_charge_id: string | null
          stripe_idempotency_key: string | null
          timeline: string
          trade_details: Json
          trade_id: string
          user_agent: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          zip: string
        }
        Insert: {
          budget_band_id: string
          consent_certificate_id?: string
          consent_ip?: string | null
          consent_tcpa: boolean
          consent_timestamp: string
          consent_user_agent?: string | null
          created_at?: string
          email: string
          full_name: string
          honeypot_tripped?: boolean
          id?: string
          ip_address?: string | null
          phone: string
          pii_purge_at?: string | null
          rejection_reason?: string | null
          request_id: string
          routing_status?: string
          score?: number
          sold_price_cents?: number | null
          sold_to_buyer_id?: string | null
          source_page?: string | null
          status?: string
          stripe_charge_id?: string | null
          stripe_idempotency_key?: string | null
          timeline: string
          trade_details?: Json
          trade_id: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          zip: string
        }
        Update: {
          budget_band_id?: string
          consent_certificate_id?: string
          consent_ip?: string | null
          consent_tcpa?: boolean
          consent_timestamp?: string
          consent_user_agent?: string | null
          created_at?: string
          email?: string
          full_name?: string
          honeypot_tripped?: boolean
          id?: string
          ip_address?: string | null
          phone?: string
          pii_purge_at?: string | null
          rejection_reason?: string | null
          request_id?: string
          routing_status?: string
          score?: number
          sold_price_cents?: number | null
          sold_to_buyer_id?: string | null
          source_page?: string | null
          status?: string
          stripe_charge_id?: string | null
          stripe_idempotency_key?: string | null
          timeline?: string
          trade_details?: Json
          trade_id?: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          zip?: string
        }
        Relationships: [
          {
            foreignKeyName: "leads_budget_band_id_fkey"
            columns: ["budget_band_id"]
            isOneToOne: false
            referencedRelation: "budget_bands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_sold_to_buyer_id_fkey"
            columns: ["sold_to_buyer_id"]
            isOneToOne: false
            referencedRelation: "buyers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_trade_id_fkey"
            columns: ["trade_id"]
            isOneToOne: false
            referencedRelation: "trades"
            referencedColumns: ["id"]
          },
        ]
      }
      served_areas: {
        Row: {
          id: string
          trade_id: string
          zip: string
        }
        Insert: {
          id?: string
          trade_id: string
          zip: string
        }
        Update: {
          id?: string
          trade_id?: string
          zip?: string
        }
        Relationships: [
          {
            foreignKeyName: "served_areas_trade_id_fkey"
            columns: ["trade_id"]
            isOneToOne: false
            referencedRelation: "trades"
            referencedColumns: ["id"]
          },
        ]
      }
      stripe_webhook_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          payload: Json
          processed_at: string | null
          stripe_event_id: string
        }
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          payload: Json
          processed_at?: string | null
          stripe_event_id: string
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          payload?: Json
          processed_at?: string | null
          stripe_event_id?: string
        }
        Relationships: []
      }
      submission_attempts: {
        Row: {
          created_at: string
          id: string
          ip_address: string
        }
        Insert: {
          created_at?: string
          id?: string
          ip_address: string
        }
        Update: {
          created_at?: string
          id?: string
          ip_address?: string
        }
        Relationships: []
      }
      trade_pricing: {
        Row: {
          budget_band_id: string
          id: string
          price_cents: number
          trade_id: string
        }
        Insert: {
          budget_band_id: string
          id?: string
          price_cents: number
          trade_id: string
        }
        Update: {
          budget_band_id?: string
          id?: string
          price_cents?: number
          trade_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trade_pricing_budget_band_id_fkey"
            columns: ["budget_band_id"]
            isOneToOne: false
            referencedRelation: "budget_bands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "trade_pricing_trade_id_fkey"
            columns: ["trade_id"]
            isOneToOne: false
            referencedRelation: "trades"
            referencedColumns: ["id"]
          },
        ]
      }
      trades: {
        Row: {
          created_at: string
          id: string
          min_budget_cents: number
          name: string
          priority: number
          slug: string
        }
        Insert: {
          created_at?: string
          id?: string
          min_budget_cents: number
          name: string
          priority?: number
          slug: string
        }
        Update: {
          created_at?: string
          id?: string
          min_budget_cents?: number
          name?: string
          priority?: number
          slug?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_lead_for_buyer: {
        Args: {
          p_business_tz?: string
          p_buyer_id: string
          p_lead_id: string
          p_trade_id: string
        }
        Returns: boolean
      }
      release_lead_claim: { Args: { p_lead_id: string }; Returns: undefined }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
