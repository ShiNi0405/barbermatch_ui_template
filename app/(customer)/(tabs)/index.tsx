import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Sparkles, Heart } from 'lucide-react-native';
import { BarberCard } from '@/components/BarberCard';
import { mockBarbers, mockUserProfile } from '@/data/mockData';

export default function CustomerHomeScreen() {
  const router = useRouter();
  const [favouriteBarbers, setFavouriteBarbers] = useState(mockBarbers.slice(0, 2)); // First 2 as favorites

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello, {mockUserProfile.name}</Text>
          <Text style={styles.subGreeting}>Ready for your next great look?</Text>
        </View>

        <TouchableOpacity
          style={styles.aiButton}
          onPress={() => router.push('/ai/tryout')}
        >
          <Sparkles size={24} color="#FFFFFF" />
          <Text style={styles.aiButtonText}>Create your look with AI hairstyle</Text>
        </TouchableOpacity>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Heart size={20} color="#3B82F6" />
            <Text style={styles.sectionTitle}>Your Favourite Barbers</Text>
          </View>

          {favouriteBarbers.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No favourite barbers yet</Text>
              <Text style={styles.emptySubtext}>
                Discover barbers and save your favourites
              </Text>
              <TouchableOpacity
                style={styles.discoverButton}
                onPress={() => router.push('/(customer)/(tabs)/discover')}
              >
                <Text style={styles.discoverButtonText}>Explore Barbers</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.barbersScroll}
            >
              {favouriteBarbers.map((barber) => (
                <BarberCard
                  key={barber.id}
                  barber={barber}
                  onPress={() => router.push(`/profile/${barber.id}`)}
                  style={styles.barberCard}
                />
              ))}
            </ScrollView>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  aiButton: {
    backgroundColor: '#3B82F6',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  aiButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginLeft: 8,
  },
  section: {
    marginTop: 32,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginLeft: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginBottom: 16,
  },
  discoverButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  discoverButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
  },
  barbersScroll: {
    paddingRight: 20,
  },
  barberCard: {
    width: 200,
    marginRight: 16,
  },
});
