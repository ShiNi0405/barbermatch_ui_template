import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Calendar, Clock } from 'lucide-react-native';
import { AppointmentCard } from '@/components/AppointmentCard';
import { mockAppointments } from '@/data/mockData';

export default function BarberAppointmentsScreen() {
  const [selectedTab, setSelectedTab] = useState<'pending' | 'today' | 'all'>('pending');
  const [appointments] = useState(mockAppointments);

  const pendingAppointments = appointments.filter(apt => apt.status === 'requested');
  const todayAppointments = appointments.filter(apt => {
    const today = new Date().toDateString();
    const aptDate = new Date(apt.start_time).toDateString();
    return aptDate === today;
  });

  const getCurrentAppointments = () => {
    switch (selectedTab) {
      case 'pending':
        return pendingAppointments;
      case 'today':
        return todayAppointments;
      default:
        return appointments;
    }
  };

  const renderAppointment = ({ item }: { item: any }) => (
    <AppointmentCard
      appointment={item}
      userRole="barber"
      onAccept={() => console.log('Accept:', item.id)}
      onReject={() => console.log('Reject:', item.id)}
      onComplete={() => console.log('Complete:', item.id)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Calendar size={24} color="#3B82F6" />
        <Text style={styles.title}>Appointments</Text>
      </View>

      {/* Tab Selector */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'pending' && styles.activeTab]}
          onPress={() => setSelectedTab('pending')}
        >
          <Text style={[styles.tabText, selectedTab === 'pending' && styles.activeTabText]}>
            Pending ({pendingAppointments.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'today' && styles.activeTab]}
          onPress={() => setSelectedTab('today')}
        >
          <Text style={[styles.tabText, selectedTab === 'today' && styles.activeTabText]}>
            Today ({todayAppointments.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'all' && styles.activeTab]}
          onPress={() => setSelectedTab('all')}
        >
          <Text style={[styles.tabText, selectedTab === 'all' && styles.activeTabText]}>
            All ({appointments.length})
          </Text>
        </TouchableOpacity>
      </View>

      {getCurrentAppointments().length === 0 ? (
        <View style={styles.emptyState}>
          <Clock size={48} color="#D1D5DB" />
          <Text style={styles.emptyTitle}>
            {selectedTab === 'pending' 
              ? 'No pending appointments' 
              : selectedTab === 'today'
              ? 'No appointments today'
              : 'No appointments found'
            }
          </Text>
          <Text style={styles.emptySubtitle}>
            {selectedTab === 'pending' 
              ? 'All appointment requests have been handled' 
              : selectedTab === 'today'
              ? 'Enjoy your free time today!'
              : 'Your appointments will appear here'
            }
          </Text>
        </View>
      ) : (
        <FlatList
          data={getCurrentAppointments()}
          renderItem={renderAppointment}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginLeft: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#3B82F6',
  },
  tabText: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    color: '#6B7280',
    textAlign: 'center',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
});
