import { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { getCurrentUserSession } from '../services/authService';
import { getUserProfile } from '../api/userApi';
import { checkBarberProfileExists } from '../api/barberApi';

export default function IndexScreen() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  const [statusMessage, setStatusMessage] = useState('Checking session...');

  useEffect(() => {
    checkAuthAndRedirect();
  }, []);

  const checkAuthAndRedirect = async () => {
    try {
      // 1. Check Session
      const { user, session } = await getCurrentUserSession();

      if (!user || !session) {
        console.log('No session found, redirecting to Auth');
        router.replace('/auth');
        return;
      }

      setStatusMessage('Verifying user profile...');

      // 2. Fetch User Profile to get Role
      const userProfile = await getUserProfile(user.id);

      if (!userProfile) {
        console.error('User logged in but no profile found in public.users');
        // Fallback: Redirect to role selection or auth if profile is missing
        // For now, let's send them to role selection to potentially fix it
        router.replace('/role-selection');
        return;
      }

      // 3. Redirect based on Role
      if (userProfile.role === 'customer') {
        router.replace('/(customer)'); // Expo Router will handle the index route of the group
      } else if (userProfile.role === 'barber') {
        setStatusMessage('Checking barber profile...');
        const hasProfile = await checkBarberProfileExists(user.id);

        if (hasProfile) {
          router.replace('/(barber)'); // Redirect to barber dashboard
        } else {
          // If user is a barber but has no profile, they need onboarding
          // Assuming /barber/onboarding exists or mapping to a suitable route
          // If onboarding doesn't exist yet, we might send them to dashboard or a specific setup page
          console.log('New barber detected, redirecting to onboarding');
          // router.replace('/(barber)/onboarding'); 
          // Since onboarding route might not exist in your file list yet, 
          // I'll default to the barber group, but ideally this should be onboarding.
          router.replace('/(barber)');
        }
      } else {
        // Unknown role
        console.warn('Unknown role:', userProfile.role);
        router.replace('/role-selection');
      }

    } catch (error) {
      console.error('Auth check failed:', error);
      router.replace('/auth');
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#3B82F6" />
      <Text style={styles.text}>{statusMessage}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
    fontFamily: 'Inter-Regular',
  },
});
