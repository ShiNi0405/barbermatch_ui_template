import React, { createContext, useContext, useEffect, useState } from 'react';
import { Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { getCurrentUserSession } from '../services/authService';

// 1. Define the shape of our context
type AuthContextType = {
    session: Session | null;
    isLoading: boolean;
};

// 2. Create the context with default values
const AuthContext = createContext<AuthContextType>({
    session: null,
    isLoading: true,
});

// 3. Custom hook to access the context
export const useAuth = () => useContext(AuthContext);

// 4. Provider component
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // A. Initial Load: Get session once on startup
        const initializeAuth = async () => {
            try {
                const { session: initialSession } = await getCurrentUserSession();
                setSession(initialSession);
            } catch (error) {
                console.error('AuthContext: Error initializing session:', error);
            } finally {
                setIsLoading(false);
            }
        };

        initializeAuth();

        // B. Listener: Keep session updated (sign in, sign out, token refresh)
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, newSession) => {
            setSession(newSession);
            setIsLoading(false);
        });

        // Cleanup subscription on unmount
        return () => subscription.unsubscribe();
    }, []);

    return (
        <AuthContext.Provider value={{ session, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};
