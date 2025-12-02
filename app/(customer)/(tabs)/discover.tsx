import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { BarberCard } from '@/components/BarberCard';
import { mockBarbers } from '@/data/mockData';

export default function DiscoverScreen() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<'map' | 'list'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredBarbers, setFilteredBarbers] = useState(mockBarbers);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setFilteredBarbers(mockBarbers);
    } else {
      const filtered = mockBarbers.filter(barber =>
        barber.salon_name.toLowerCase().includes(query.toLowerCase()) ||
        barber.address.toLowerCase().includes(query.toLowerCase()) ||
        barber.user.name.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredBarbers(filtered);
    }
  };

  const handleBarberPress = (barberId: string) => {
    router.push(`/profile/${barberId}`);
  };

  const handleDirections = (barber: any) => {
    // Mock directions functionality
    console.log('Opening directions to:', barber.salon_name);
  };

  const renderBarber = ({ item }: { item: any }) => (
    <BarberCard
      barber={item}
      onPress={() => handleBarberPress(item.id)}
      onDirections={() => handleDirections(item)}
      showDistance={true}
      style={styles.barberCard}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Header */}
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Text style={styles.searchPlaceholder}>🔍 Search barbers...</Text>
        </View>
        <View style={styles.viewToggle}>
          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'list' && styles.activeToggle]}
            onPress={() => setViewMode('list')}
          >
            <Text style={[styles.toggleText, viewMode === 'list' && styles.activeToggleText]}>
              List
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleButton, viewMode === 'map' && styles.activeToggle]}
            onPress={() => setViewMode('map')}
          >
            <Text style={[styles.toggleText, viewMode === 'map' && styles.activeToggleText]}>
              Map
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {viewMode === 'list' ? (
        <View style={styles.listContainer}>
          <View style={styles.resultsHeader}>
            <Text style={styles.resultsText}>
              {filteredBarbers.length} barber{filteredBarbers.length !== 1 ? 's' : ''} found
            </Text>
          </View>

          <FlatList
            data={filteredBarbers}
            renderItem={renderBarber}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </View>
      ) : (
        <View style={styles.mapContainer}>
          <Text style={styles.mapPlaceholder}>Map View Coming Soon</Text>
          <Text style={styles.mapSubtext}>
            {filteredBarbers.length} barber{filteredBarbers.length !== 1 ? 's' : ''} found
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  searchContainer: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  searchPlaceholder: {
    fontSize: 16,
    color: '#9CA3AF',
    fontFamily: 'Inter-Regular',
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center',
  },
  activeToggle: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#6B7280',
  },
  activeToggleText: {
    color: '#3B82F6',
  },
  listContainer: {
    flex: 1,
  },
  resultsHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#F8FAFC',
  },
  resultsText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  barberCard: {
    marginBottom: 16,
  },
  mapContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  mapPlaceholder: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
    fontFamily: 'Inter-Bold',
  },
  mapSubtext: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    fontFamily: 'Inter-Regular',
  },
});
