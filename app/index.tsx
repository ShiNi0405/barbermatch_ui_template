import { useEffect } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { useRouter } from 'expo-router';

export default function IndexScreen() {
  const router = useRouter();

  useEffect(() => {
    // Simulate loading and redirect to role selection
    const timer = setTimeout(() => {
      router.replace('/role-selection');
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={{ 
      flex: 1, 
      justifyContent: 'center', 
      alignItems: 'center', 
      backgroundColor: '#fff' 
    }}>
      <ActivityIndicator size="large" color="#3B82F6" />
      <Text style={{ 
        marginTop: 16, 
        fontSize: 16, 
        color: '#666',
        fontFamily: 'Inter-Regular'
      }}>
        Loading BarberMatch...
      </Text>
    </View>
  );
}
