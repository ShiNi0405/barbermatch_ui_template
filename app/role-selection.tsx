import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Scissors, User } from 'lucide-react-native';
import { getCurrentUserSession } from '../services/authService';
import { createUserProfile } from '../api/userApi';

export default function RoleSelectionScreen() {
  const [selectedRole, setSelectedRole] = useState<'customer' | 'barber' | null>(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const params = useLocalSearchParams();
  const passedName = params.name as string;

  const handleRoleSelection = async () => {
    if (!selectedRole) return;

    setLoading(true);

    try {
      // 1. Get Current User
      const { user } = await getCurrentUserSession();

      if (!user) {
        throw new Error('No authenticated user found. Please sign in again.');
      }

      // 2. Determine Name (from params, metadata, or email)
      const nameToSave = passedName || user.user_metadata?.full_name || user.email?.split('@')[0] || 'User';

      // 3. Insert into public.users
      const { error: insertError } = await createUserProfile({
        id: user.id,
        email: user.email!,
        role: selectedRole,
        name: nameToSave
      });

      if (insertError) {
        // Handle duplicate key error (if user already exists)
        if (insertError.code === '23505') { // Unique violation
          console.log("User profile already exists, proceeding...");
        } else {
          throw insertError;
        }
      }

      // 4. Redirect
      if (selectedRole === 'customer') {
        router.replace('/(customer)');
      } else {
        router.replace('/(barber)');
      }

    } catch (error: any) {
      console.error('Role selection error:', error);
      Alert.alert('Error', 'Failed to save role: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Choose Your Role</Text>
        <Text style={styles.subtitle}>How would you like to use BarberMatch?</Text>

        <TouchableOpacity
          style={[
            styles.roleCard,
            selectedRole === 'customer' && styles.roleCardSelected
          ]}
          onPress={() => setSelectedRole('customer')}
        >
          <User size={48} color={selectedRole === 'customer' ? '#3B82F6' : '#6B7280'} />
          <Text style={[
            styles.roleTitle,
            selectedRole === 'customer' && styles.roleTextSelected
          ]}>
            Customer
          </Text>
          <Text style={styles.roleDescription}>
            Find and book appointments with local barbers
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.roleCard,
            selectedRole === 'barber' && styles.roleCardSelected
          ]}
          onPress={() => setSelectedRole('barber')}
        >
          <Scissors size={48} color={selectedRole === 'barber' ? '#3B82F6' : '#6B7280'} />
          <Text style={[
            styles.roleTitle,
            selectedRole === 'barber' && styles.roleTextSelected
          ]}>
            Barber
          </Text>
          <Text style={styles.roleDescription}>
            Manage your business and connect with customers
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedRole && styles.continueButtonDisabled
          ]}
          onPress={handleRoleSelection}
          disabled={!selectedRole || loading}
        >
          <Text style={styles.continueButtonText}>
            {loading ? 'Setting up...' : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 48,
  },
  roleCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
  },
  roleCardSelected: {
    borderColor: '#3B82F6',
    backgroundColor: '#EFF6FF',
  },
  roleTitle: {
    fontSize: 20,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginTop: 16,
    marginBottom: 8,
  },
  roleTextSelected: {
    color: '#3B82F6',
  },
  roleDescription: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
  },
  continueButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    padding: 16,
    marginTop: 32,
  },
  continueButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    textAlign: 'center',
  },
});
