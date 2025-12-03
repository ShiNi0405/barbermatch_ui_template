import { supabase } from '../lib/supabase';

export interface UserProfile {
    id: string;
    email: string;
    role: 'customer' | 'barber';
    name?: string;
}

/**
 * Fetches the user profile from the public.users table.
 * @param userId The UUID of the user.
 * @returns The user profile or null if not found.
 */
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
    try {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', userId)
            .single();

        if (error) {
            console.error('Error fetching user profile:', error);
            return null;
        }

        return data as UserProfile;
    } catch (error) {
        console.error('Unexpected error fetching user profile:', error);
        return null;
    }
}

/**
 * Creates a new user profile in the public.users table.
 * @param profile The user profile data to insert.
 * @returns The error object if any, or null on success.
 */
export async function createUserProfile(profile: { id: string; email: string; role: string; name: string }) {
    try {
        const { error } = await supabase
            .from('users')
            .insert(profile);

        return { error };
    } catch (error) {
        console.error('Unexpected error creating user profile:', error);
        return { error };
    }
}
