import { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

/**
 * Retrieves the current user session from Supabase.
 * 
 * This function checks if a user is currently logged in by fetching the session
 * from the local storage (managed by Supabase Auth).
 * 
 * @returns {Promise<{ user: User | null, session: Session | null }>} 
 *          An object containing the user and session, or nulls if not logged in or on error.
 */
export async function getCurrentUserSession(): Promise<{ user: User | null, session: Session | null }> {
    try {
        // Attempt to retrieve the current session
        const { data, error } = await supabase.auth.getSession();

        // Check for errors during retrieval
        if (error) {
            console.error('Error retrieving session:', error.message);
            return { user: null, session: null };
        }

        // If no session exists, data.session will be null
        if (!data.session) {
            console.log('No active session found. User is likely not logged in.');
            return { user: null, session: null };
        }

        // Log success for debugging purposes
        console.log('Session retrieved successfully for user:', data.session.user.email);

        // Return the session and user object
        return { user: data.session.user, session: data.session };

    } catch (err) {
        // Handle any unexpected errors
        console.error('Unexpected error in getCurrentUserSession:', err);
        return { user: null, session: null };
    }
}

/**
 * Signs in a user with email and password.
 */
export async function signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });
    return { data, error };
}

/**
 * Signs up a new user with email, password, and metadata.
 */
export async function signUp(email: string, password: string, fullName: string) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: fullName,
            },
        },
    });
    return { data, error };
}

// Example Usage in a React Native Screen:
/*
import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { getCurrentUserSession } from '../services/authService';
import { User } from '@supabase/supabase-js';

export default function ProfileScreen() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const checkUser = async () => {
      const { user, session } = await getCurrentUserSession();
      if (user) {
        setUser(user);
        console.log('User is logged in:', user.id);
      } else {
        console.log('User is not logged in. Redirect to login?');
      }
    };

    checkUser();
  }, []);

  return (
    <View>
      <Text>Current User: {user ? user.email : 'Guest'}</Text>
    </View>
  );
}
*/
