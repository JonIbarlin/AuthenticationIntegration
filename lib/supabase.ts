import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { AppState, AppStateStatus } from "react-native";
import "react-native-url-polyfill/auto";

class SupabaseService {
  private static instance: SupabaseService;
  private readonly client: SupabaseClient;

  private constructor() {
    const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error(
        "Missing Supabase environment variables. Copy .env.example to .env and fill in EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.",
      );
    }

    this.client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    });

    this.registerAppStateListener();
  }

  public static getInstance(): SupabaseService {
    if (!SupabaseService.instance) {
      SupabaseService.instance = new SupabaseService();
    }
    return SupabaseService.instance;
  }

  public getClient(): SupabaseClient {
    return this.client;
  }

  private registerAppStateListener(): void {
    AppState.addEventListener("change", (state: AppStateStatus) => {
      if (state === "active") {
        this.client.auth.startAutoRefresh();
      } else {
        this.client.auth.stopAutoRefresh();
      }
    });
  }
}

export const supabase = SupabaseService.getInstance().getClient();
