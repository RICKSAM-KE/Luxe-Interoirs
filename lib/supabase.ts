import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Create a dummy client if credentials are missing (for development)
const createSupabaseClient = () => {
    if (!supabaseUrl || !supabaseAnonKey) {
        console.warn('⚠️ Supabase credentials not found!');
        console.warn('📝 Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local');
        console.warn('📖 See SUPABASE_SETUP.md for instructions');

        // Return a dummy client that won't crash the app
        return createClient('https://placeholder.supabase.co', 'placeholder-key');
    }
    return createClient(supabaseUrl, supabaseAnonKey);
};

export const supabase = createSupabaseClient();

// Database types
export interface User {
    id: string;
    email: string;
    name: string;
    role: 'user' | 'admin';
    phone?: string;
    avatar_url?: string;
    created_at?: string;
    updated_at?: string;
}

export interface Address {
    id: string;
    user_id: string;
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    zip_code: string;
    country: string;
    is_default: boolean;
}

export interface Order {
    id: string;
    user_id: string;
    total: number;
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    items: any[];
    shipping_address: Address;
    created_at: string;
    updated_at: string;
}
