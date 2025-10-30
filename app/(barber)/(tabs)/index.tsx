import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LayoutDashboard, Clock, Calendar, Scissors, Image as ImageIcon } from 'lucide-react-native';
import { AppointmentCard } from '@/components/AppointmentCard';
import { mockAppointments, mockBarberProfile } from '@/data/mockData';

export default function BarberDashboardScreen() {
  const router = useRouter();
  const [appointments] = useState(mockAppointments);

  const pendingAppointments = appointments.filter(apt => apt.status === 'requested');
  const todayAppointments = appointments.filter(apt => {
    const today = new Date().toDateString();
    const aptDate = new Date(apt.start_time).toDateString();
    return aptDate === today && apt.status === 'confirmed';
  });

  const handleAppointmentAction = (id: string, status: string) => {
    console.log(`Appointment ${id} ${status}`);
  };

  const renderPendingAppointment = ({ item }: { item: any }) => (
    <AppointmentCard
      appointment={item}
      userRole="barber"
      onAccept={() => handleAppointmentAction(item.id, 'confirmed')}
      onReject={() => handleAppointmentAction(item.id, 'cancelled')}
      style={styles.appointmentCard}
    />
  );

  const renderTodayAppointment = ({ item }: { item: any }) => (
    <AppointmentCard
      appointment={item}
      userRole="barber"
      onComplete={() => handleAppointmentAction(item.id, 'completed')}
      style={styles.appointmentCard}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <LayoutDashboard size={24} color="#3B82F6" />
          <Text style={styles.title}>Dashboard</Text>
        </View>

        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeText}>Welcome back!</Text>
          <Text style={styles.salonName}>{mockBarberProfile.salon_name}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Clock size={20} color="#F97316" />
            <Text style={styles.sectionTitle}>Pending Requests</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{pendingAppointments.length}</Text>
            </View>
          </View>

          {pendingAppointments.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No pending requests</Text>
            </View>
          ) : (
            <FlatList
              data={pendingAppointments.slice(0, 3)}
              renderItem={renderPendingAppointment}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Calendar size={20} color="#10B981" />
            <Text style={styles.sectionTitle}>Today's Schedule</Text>
          </View>

          {todayAppointments.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No appointments today</Text>
            </View>
          ) : (
            <FlatList
              data={todayAppointments}
              renderItem={renderTodayAppointment}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          )}
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.quickActionsTitle}>Quick Actions</Text>
          
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => router.push('/(barber)/(tabs)/services')}
            >
              <Scissors size={24} color="#3B82F6" />
              <Text style={styles.actionText}>Manage Services</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => router.push('/(barber)/(tabs)/profile')}
            >
              <ImageIcon size={24} color="#3B82F6" />
              <Text style={styles.actionText}>Manage Portfolio</Text>
            </TouchableOpacity>
          </View>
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
  welcomeCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  welcomeText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginBottom: 4,
  },
  salonName: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginLeft: 8,
    flex: 1,
  },
  badge: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 24,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    textAlign: 'center',
  },
  emptyState: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  appointmentCard: {
    marginBottom: 12,
  },
  quickActions: {
    marginHorizontal: 20,
  },
  quickActionsTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  actionText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginTop: 8,
    textAlign: 'center',
  },
});
