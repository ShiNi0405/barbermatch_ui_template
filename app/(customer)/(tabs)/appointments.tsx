import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Calendar, Clock, X, RefreshCw } from 'lucide-react-native';
import { AppointmentCard } from '@/components/AppointmentCard';
import {
  readCustomerAppointments,
  updateAppointment,
  deleteAppointment,
  Appointment
} from '@/api/appointments';
import { useAuth } from '@/context/AuthContext';

export default function CustomerAppointmentsScreen() {
  const { session } = useAuth();
  const [selectedTab, setSelectedTab] = useState<'upcoming' | 'past'>('upcoming');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, [session]);

  const fetchAppointments = async () => {
    if (!session?.user) return;

    setLoading(true);
    // Explicitly passing userId to the API layer
    const { data, error } = await readCustomerAppointments(session.user.id);

    if (data) {
      setAppointments(data);
    } else if (error) {
      console.error("Failed to fetch appointments:", error);
      Alert.alert("Error", "Could not load appointments.");
    }
    setLoading(false);
  };

  const handleCancelAppointment = (appointmentId: string) => {
    console.log(`[Tracking] Cancel button pressed for appointment: ${appointmentId}`);
    Alert.alert(
      "Cancel Appointment",
      "Are you sure you want to cancel this appointment?",
      [
        { text: "No", style: "cancel" },
        {
          text: "Yes, Cancel",
          style: "destructive",
          onPress: async () => {
            console.log(`[Tracking] Attempting to delete appointment: ${appointmentId}`);
            const { error } = await deleteAppointment(appointmentId);
            if (error) {
              console.error(`[Tracking] Failed to cancel appointment: ${appointmentId}`, error);
              Alert.alert("Error", "Failed to cancel appointment.");
            } else {
              console.log(`[Tracking] Successfully cancelled appointment: ${appointmentId}`);
              Alert.alert("Success", "Appointment cancelled.");
              fetchAppointments(); // Refresh list
            }
          }
        }
      ]
    );
  };

  const handleRescheduleAppointment = (appointmentId: string) => {
    console.log(`[Tracking] Reschedule button pressed for appointment: ${appointmentId}`);
    // For now, we'll just simulate a reschedule by updating the status or time
    // In a real app, this would open a date picker
    Alert.alert(
      "Reschedule",
      "This feature is in development. (Simulating update)",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Simulate Reschedule",
          onPress: async () => {
            console.log(`[Tracking] Attempting to reschedule appointment: ${appointmentId}`);
            // Example: Move to "tomorrow" (just a status update for demo)
            const { error } = await updateAppointment(appointmentId, { status: 'rescheduled' });
            if (error) {
              console.error(`[Tracking] Failed to reschedule appointment: ${appointmentId}`, error);
              Alert.alert("Error", "Failed to reschedule.");
            } else {
              console.log(`[Tracking] Successfully rescheduled appointment: ${appointmentId}`);
              Alert.alert("Success", "Appointment rescheduled.");
              fetchAppointments();
            }
          }
        }
      ]
    );
  };

  const upcomingAppointments = appointments.filter(apt =>
    apt.status === 'confirmed' || apt.status === 'requested' || apt.status === 'rescheduled'
  );
  const pastAppointments = appointments.filter(apt =>
    apt.status === 'completed' || apt.status === 'cancelled'
  );

  const currentAppointments = selectedTab === 'upcoming' ? upcomingAppointments : pastAppointments;

  const renderAppointment = ({ item }: { item: Appointment }) => (
    <View style={styles.cardContainer}>
      <AppointmentCard
        appointment={item}
        userRole="customer"
        style={styles.appointmentCard}
      />
      {selectedTab === 'upcoming' && (
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.actionButton, styles.cancelButton]}
            onPress={() => handleCancelAppointment(item.id)}
          >
            <X size={16} color="#EF4444" />
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.rescheduleButton]}
            onPress={() => handleRescheduleAppointment(item.id)}
          >
            <RefreshCw size={16} color="#3B82F6" />
            <Text style={styles.rescheduleButtonText}>Reschedule</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Calendar size={24} color="#3B82F6" />
        <Text style={styles.title}>My Appointments</Text>
      </View>

      {/* Tab Selector */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'upcoming' && styles.activeTab]}
          onPress={() => setSelectedTab('upcoming')}
        >
          <Text style={[styles.tabText, selectedTab === 'upcoming' && styles.activeTabText]}>
            Upcoming ({upcomingAppointments.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'past' && styles.activeTab]}
          onPress={() => setSelectedTab('past')}
        >
          <Text style={[styles.tabText, selectedTab === 'past' && styles.activeTabText]}>
            Past ({pastAppointments.length})
          </Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loadingState}>
          <ActivityIndicator size="large" color="#3B82F6" />
        </View>
      ) : currentAppointments.length === 0 ? (
        <View style={styles.emptyState}>
          <Clock size={48} color="#D1D5DB" />
          <Text style={styles.emptyTitle}>
            {selectedTab === 'upcoming' ? 'No upcoming appointments' : 'No past appointments'}
          </Text>
          <Text style={styles.emptySubtitle}>
            {selectedTab === 'upcoming'
              ? 'Book an appointment with your favorite barber'
              : 'Your completed appointments will appear here'
            }
          </Text>
        </View>
      ) : (
        <FlatList
          data={currentAppointments}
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
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#3B82F6',
  },
  tabText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#6B7280',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  cardContainer: {
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  appointmentCard: {
    marginBottom: 0, // Reset margin since it's inside cardContainer
    borderWidth: 0, // Remove border from inner card
  },
  actionButtons: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 6,
  },
  cancelButton: {
    borderRightWidth: 1,
    borderRightColor: '#F3F4F6',
  },
  rescheduleButton: {
    // 
  },
  cancelButtonText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#EF4444',
  },
  rescheduleButtonText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#3B82F6',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  loadingState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
