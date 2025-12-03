import { supabase } from '../lib/supabase';

/**
 * Checks if a barber profile exists for the given user ID.
 * @param userId The UUID of the user.
 * @returns True if a barber profile exists, false otherwise.
 */
export async function checkBarberProfileExists(userId: string): Promise<boolean> {
    try {
        const { count, error } = await supabase
            .from('barbers')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', userId);

        if (error) {
            console.error('Error checking barber profile:', error);
            return false;
        }

        return count !== null && count > 0;
    } catch (error) {
        console.error('Unexpected error checking barber profile:', error);
        return false;
    }
}
