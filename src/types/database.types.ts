export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: { Args: { extensions?: Json; operationName?: string; query?: string; variables?: Json }; Returns: Json }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      app_settings: {
        Row: {
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          value: string
        }
        Update: {
          key?: string
          value?: string
        }
        Relationships: []
      }
      history: {
        Row: {
          created_at: string
          id: string
          multiplier: number
          new_points: number
          operation_type: Database["public"]["Enums"]["operation_type"]
          previous_points: number
          store_id: string
          transaction_amount: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          multiplier?: number
          new_points: number
          operation_type: Database["public"]["Enums"]["operation_type"]
          previous_points: number
          store_id: string
          transaction_amount: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          multiplier?: number
          new_points?: number
          operation_type?: Database["public"]["Enums"]["operation_type"]
          previous_points?: number
          store_id?: string
          transaction_amount?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "history_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string | null
          email: string | null
          id: string
          name: string | null
          role: Database["public"]["Enums"]["role"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: string
          name?: string | null
          role?: Database["public"]["Enums"]["role"]
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string
          name?: string | null
          role?: Database["public"]["Enums"]["role"]
        }
        Relationships: []
      }
      promotions: {
        Row: {
          created_at: string
          ends_at: string
          id: string
          multiplier: number
          starts_at: string
          store_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at: string
          id?: string
          multiplier: number
          starts_at: string
          store_id: string
        }
        Update: {
          created_at?: string
          ends_at?: string
          id?: string
          multiplier?: number
          starts_at?: string
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promotions_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_log: {
        Row: {
          change: number
          created_at: string
          id: string
          reward_id: string
          store_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          change: number
          created_at?: string
          id?: string
          reward_id: string
          store_id: string
          user_id: string
        }
        Update: {
          change?: number
          created_at?: string
          id?: string
          reward_id?: string
          store_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_log_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "rewards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_log_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_log_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reward_progress: {
        Row: {
          created_at: string
          id: string
          purchases: number
          reward_id: string
          store_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          purchases?: number
          reward_id: string
          store_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          purchases?: number
          reward_id?: string
          store_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reward_progress_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "rewards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reward_progress_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reward_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      rewards: {
        Row: {
          config: NonNullable<Json>
          cost_points: boolean
          created_at: string
          description: string
          id: string
          is_one_time: boolean
          picture: string | null
          status: Database["public"]["Enums"]["reward_status"]
          store_id: string
          title: string
          type: Database["public"]["Enums"]["reward_types"]
        }
        ComputedFields: never
        Insert: {
          config: NonNullable<Json>
          cost_points: boolean
          created_at?: string
          description: string
          id?: string
          is_one_time?: boolean
          picture?: string | null
          status: Database["public"]["Enums"]["reward_status"]
          store_id: string
          title: string
          type: Database["public"]["Enums"]["reward_types"]
        }
        Update: {
          config?: NonNullable<Json>
          cost_points?: boolean
          created_at?: string
          description?: string
          id?: string
          is_one_time?: boolean
          picture?: string | null
          status?: Database["public"]["Enums"]["reward_status"]
          store_id?: string
          title?: string
          type?: Database["public"]["Enums"]["reward_types"]
        }
        Relationships: [
          {
            foreignKeyName: "reward_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      stores: {
        Row: {
          created_at: string
          id: string
          image_url: string
          name: string
          owner_id: string
          picture: string | null
          timezone: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url?: string
          name: string
          owner_id: string
          picture?: string | null
          timezone?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          name?: string
          owner_id?: string
          picture?: string | null
          timezone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "stores_owner_id_fkey1"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_rewards: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          from_wheel: boolean
          id: string
          reward_id: string
          status: Database["public"]["Enums"]["user_reward_status"]
          store_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          config: NonNullable<Json>
          created_at?: string
          from_wheel?: boolean
          id?: string
          reward_id: string
          status?: Database["public"]["Enums"]["user_reward_status"]
          store_id: string
          user_id: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          from_wheel?: boolean
          id?: string
          reward_id?: string
          status?: Database["public"]["Enums"]["user_reward_status"]
          store_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_rewards_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "rewards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_rewards_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_rewards_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_stores: {
        Row: {
          created_at: string
          id: string
          points: number
          store_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          points?: number
          store_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          points?: number
          store_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_stores_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_stores_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      wheel_slices: {
        Row: {
          created_at: string
          id: string
          points: number | null
          reward_id: string | null
          store_id: string
          weekly_limit: number | null
          weight: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          points?: number | null
          reward_id?: string | null
          store_id: string
          weekly_limit?: number | null
          weight: number
        }
        Update: {
          created_at?: string
          id?: string
          points?: number | null
          reward_id?: string | null
          store_id?: string
          weekly_limit?: number | null
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "wheel_slices_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "rewards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wheel_slices_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      wheel_spins: {
        Row: {
          created_at: string
          given_at: string | null
          id: string
          points: number | null
          reward_id: string | null
          slice_id: string | null
          store_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          given_at?: string | null
          id?: string
          points?: number | null
          reward_id?: string | null
          slice_id?: string | null
          store_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          given_at?: string | null
          id?: string
          points?: number | null
          reward_id?: string | null
          slice_id?: string | null
          store_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wheel_spins_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "rewards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wheel_spins_slice_id_fkey"
            columns: ["slice_id"]
            isOneToOne: false
            referencedRelation: "wheel_slices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wheel_spins_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wheel_spins_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_purchase: { Args: { p_reward_id: string; p_user_id: string }; Returns: number }
      end_promotion: { Args: { p_promotion_id: string }; Returns: undefined }
      get_cost_points_required_types: { Args: Record<PropertyKey, never>; Returns: string[] }
      get_store_stats: {
        Args: { p_store_id: string }
        Returns: {
          customers: number
          points_given: number
          rewards_given: number
        }[]
      }
      give_reward: { Args: { p_reward_id: string; p_user_id: string }; Returns: string }
      give_wheel_prize: { Args: { p_spin_id: string }; Returns: string }
      is_one_time_reward_used: { Args: { p_reward_id: string; p_user_id: string }; Returns: boolean }
      is_store_owner: { Args: { p_store_id: string }; Returns: boolean }
      remove_purchase: { Args: { p_reward_id: string; p_user_id: string }; Returns: number }
      spin_wheel: { Args: { p_ignore_wait?: boolean; p_store_id: string }; Returns: Json }
      update_points_with_history: {
        Args: {
          p_operation_type: Database["public"]["Enums"]["operation_type"]
          p_store_id: string
          p_transaction_amount: number
          p_user_id: string
        }
        Returns: Json
      }
      validate_numeric_value: { Args: { key: string; value: number }; Returns: undefined }
      validate_string_value: { Args: { key: string; value: string }; Returns: undefined }
    }
    Enums: {
      operation_type: "add" | "subtract" | "reward_redemption" | "wheel_bonus"
      reward_status: "active" | "paused"
      reward_types: "BUY_N_GET_1" | "DISCOUNT_PERCENTAGE" | "DISCOUNT_FIX" | "FREE_ITEM" | "FREE_ITEM_WITH_PURCHASE"
      role: "user" | "admin"
      user_reward_status: "redeemed" | "canceled" | "used"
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
    keyof (DefaultSchema["Tables"] & DefaultSchema["Views"]) | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      operation_type: ["add", "subtract", "reward_redemption", "wheel_bonus"],
      reward_status: ["active", "paused"],
      reward_types: ["BUY_N_GET_1", "DISCOUNT_PERCENTAGE", "DISCOUNT_FIX", "FREE_ITEM", "FREE_ITEM_WITH_PURCHASE"],
      role: ["user", "admin"],
      user_reward_status: ["redeemed", "canceled", "used"],
    },
  },
} as const
