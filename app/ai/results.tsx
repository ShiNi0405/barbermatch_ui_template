import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Star, MapPin, Clock, Share2, Download } from 'lucide-react-native';
import { mockBarbers } from '@/data/mockData';

export default function AIResultsScreen() {
  const router = useRouter();
  const [selectedHairstyle, setSelectedHairstyle] = useState(0);

  const hairstyles = [
    {
      id: 1,
      name: 'Classic Professional',
      description: 'Perfect for business meetings and formal occasions',
      confidence: 95,
      image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
      estimatedTime: '45 minutes',
      difficulty: 'Medium',
      maintenance: 'Low'
    },
    {
      id: 2,
      name: 'Modern Trendy',
      description: 'Contemporary style that suits your face shape',
      confidence: 88,
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
      estimatedTime: '60 minutes',
      difficulty: 'High',
      maintenance: 'Medium'
    },
    {
      id: 3,
      name: 'Casual Cool',
      description: 'Relaxed and easy to maintain everyday look',
      confidence: 92,
      image: 'https://images.pexels.com/photos/2380794/pexels-photo-2380794.jpeg',
      estimatedTime: '30 minutes',
      difficulty: 'Low',
      maintenance: 'Low'
    }
  ];

  const handleBookAppointment = () => {
    console.log('Book appointment for:', hairstyles[selectedHairstyle].name);
    router.push('/booking/index');
  };

  const handleShare = () => {
    console.log('Share hairstyle:', hairstyles[selectedHairstyle].name);
  };

  const handleDownload = () => {
    console.log('Download hairstyle image');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.title}>Your Results</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Main Recommendation */}
        <View style={styles.mainRecommendation}>
          <Text style={styles.recommendationTitle}>Recommended for You</Text>
          <Text style={styles.confidenceScore}>
            {hairstyles[selectedHairstyle].confidence}% match
          </Text>
          
          <Image
            source={{ uri: hairstyles[selectedHairstyle].image }}
            style={styles.mainImage}
          />
          
          <Text style={styles.hairstyleName}>{hairstyles[selectedHairstyle].name}</Text>
          <Text style={styles.hairstyleDescription}>
            {hairstyles[selectedHairstyle].description}
          </Text>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Clock size={16} color="#6B7280" />
              <Text style={styles.statText}>{hairstyles[selectedHairstyle].estimatedTime}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>⚡</Text>
              <Text style={styles.statText}>{hairstyles[selectedHairstyle].difficulty}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statIcon}>🔧</Text>
              <Text style={styles.statText}>{hairstyles[selectedHairstyle].maintenance}</Text>
            </View>
          </View>
        </View>

        {/* Alternative Options */}
        <View style={styles.alternativesSection}>
          <Text style={styles.sectionTitle}>Other Options</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.alternativesScroll}>
            {hairstyles.map((hairstyle, index) => (
              <TouchableOpacity
                key={hairstyle.id}
                style={[
                  styles.alternativeCard,
                  selectedHairstyle === index && styles.selectedAlternative
                ]}
                onPress={() => setSelectedHairstyle(index)}
              >
                <Image source={{ uri: hairstyle.image }} style={styles.alternativeImage} />
                <Text style={styles.alternativeName}>{hairstyle.name}</Text>
                <Text style={styles.alternativeConfidence}>{hairstyle.confidence}% match</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsSection}>
          <TouchableOpacity style={styles.bookButton} onPress={handleBookAppointment}>
            <Text style={styles.bookButtonText}>Book This Hairstyle</Text>
          </TouchableOpacity>
          
          <View style={styles.secondaryActions}>
            <TouchableOpacity style={styles.secondaryButton} onPress={handleShare}>
              <Share2 size={20} color="#3B82F6" />
              <Text style={styles.secondaryButtonText}>Share</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.secondaryButton} onPress={handleDownload}>
              <Download size={20} color="#3B82F6" />
              <Text style={styles.secondaryButtonText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Nearby Barbers */}
        <View style={styles.barbersSection}>
          <Text style={styles.sectionTitle}>Nearby Barbers</Text>
          <Text style={styles.sectionSubtitle}>Recommended barbers for this style</Text>
          
          {mockBarbers.slice(0, 3).map((barber) => (
            <View key={barber.id} style={styles.barberCard}>
              <Image source={{ uri: barber.profile_image }} style={styles.barberImage} />
              <View style={styles.barberInfo}>
                <Text style={styles.barberName}>{barber.user.name}</Text>
                <Text style={styles.barberSalon}>{barber.salon_name}</Text>
                <View style={styles.barberRating}>
                  <Star size={14} color="#F59E0B" fill="#F59E0B" />
                  <Text style={styles.ratingText}>{barber.rating.toFixed(1)}</Text>
                  <MapPin size={14} color="#6B7280" />
                  <Text style={styles.distanceText}>0.5 km</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.bookBarberButton}>
                <Text style={styles.bookBarberText}>Book</Text>
              </TouchableOpacity>
            </View>
          ))}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
  },
  placeholder: {
    width: 40,
  },
  content: {
    paddingBottom: 40,
  },
  mainRecommendation: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  recommendationTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 4,
  },
  confidenceScore: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#10B981',
    marginBottom: 20,
  },
  mainImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 16,
  },
  hairstyleName: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  hairstyleDescription: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statIcon: {
    fontSize: 16,
  },
  statText: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    color: '#6B7280',
  },
  alternativesSection: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 16,
  },
  alternativesScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  alternativeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    width: 120,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedAlternative: {
    borderColor: '#3B82F6',
  },
  alternativeImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
  },
  alternativeName: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 2,
  },
  alternativeConfidence: {
    fontSize: 10,
    fontFamily: 'Inter-Regular',
    color: '#10B981',
  },
  actionsSection: {
    marginHorizontal: 20,
    marginTop: 30,
  },
  bookButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    paddingVertical: 12,
    gap: 8,
  },
  secondaryButtonText: {
    color: '#3B82F6',
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
  },
  barbersSection: {
    marginHorizontal: 20,
    marginTop: 30,
  },
  sectionSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginBottom: 16,
  },
  barberCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  barberImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  barberInfo: {
    flex: 1,
  },
  barberName: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 2,
  },
  barberSalon: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginBottom: 4,
  },
  barberRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginRight: 8,
  },
  distanceText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  bookBarberButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  bookBarberText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
  },
});
