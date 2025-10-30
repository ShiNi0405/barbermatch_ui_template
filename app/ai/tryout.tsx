import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Camera, Upload, Sparkles } from 'lucide-react-native';

export default function AITryoutScreen() {
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleTakePhoto = () => {
    console.log('Take photo');
    // Mock image selection
    setSelectedImage('https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg');
  };

  const handleUploadPhoto = () => {
    console.log('Upload photo');
    // Mock image selection
    setSelectedImage('https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg');
  };

  const handleGenerateHairstyle = () => {
    console.log('Generate hairstyle');
    router.push('/ai/processing');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.title}>AI Hairstyle</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Introduction */}
        <View style={styles.introSection}>
          <Sparkles size={48} color="#3B82F6" />
          <Text style={styles.introTitle}>Try AI Hairstyle</Text>
          <Text style={styles.introText}>
            Upload your photo and let our AI suggest the perfect hairstyle for you
          </Text>
        </View>

        {/* Photo Section */}
        <View style={styles.photoSection}>
          <Text style={styles.sectionTitle}>Upload Your Photo</Text>
          
          {selectedImage ? (
            <View style={styles.imageContainer}>
              <Image source={{ uri: selectedImage }} style={styles.previewImage} />
              <TouchableOpacity style={styles.changePhotoButton} onPress={() => setSelectedImage(null)}>
                <Text style={styles.changePhotoText}>Change Photo</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.uploadContainer}>
              <View style={styles.uploadPlaceholder}>
                <Camera size={48} color="#D1D5DB" />
                <Text style={styles.uploadText}>No photo selected</Text>
              </View>
              
              <View style={styles.uploadButtons}>
                <TouchableOpacity style={styles.uploadButton} onPress={handleTakePhoto}>
                  <Camera size={20} color="#3B82F6" />
                  <Text style={styles.uploadButtonText}>Take Photo</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.uploadButton} onPress={handleUploadPhoto}>
                  <Upload size={20} color="#3B82F6" />
                  <Text style={styles.uploadButtonText}>Upload</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>

        {/* AI Options */}
        <View style={styles.optionsSection}>
          <Text style={styles.sectionTitle}>Hairstyle Options</Text>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsScroll}>
            <View style={styles.optionCard}>
              <Text style={styles.optionTitle}>Classic Cut</Text>
              <Text style={styles.optionDescription}>Professional and timeless</Text>
            </View>
            <View style={styles.optionCard}>
              <Text style={styles.optionTitle}>Modern Style</Text>
              <Text style={styles.optionDescription}>Trendy and contemporary</Text>
            </View>
            <View style={styles.optionCard}>
              <Text style={styles.optionTitle}>Casual Look</Text>
              <Text style={styles.optionDescription}>Relaxed and easy-going</Text>
            </View>
            <View style={styles.optionCard}>
              <Text style={styles.optionTitle}>Formal Style</Text>
              <Text style={styles.optionDescription}>Elegant and sophisticated</Text>
            </View>
          </ScrollView>
        </View>

        {/* Generate Button */}
        <TouchableOpacity
          style={[styles.generateButton, !selectedImage && styles.generateButtonDisabled]}
          onPress={handleGenerateHairstyle}
          disabled={!selectedImage}
        >
          <Sparkles size={24} color="#FFFFFF" />
          <Text style={styles.generateButtonText}>Generate My Hairstyle</Text>
        </TouchableOpacity>

        {/* Info */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>How it works:</Text>
          <Text style={styles.infoText}>1. Upload your photo</Text>
          <Text style={styles.infoText}>2. Our AI analyzes your face shape</Text>
          <Text style={styles.infoText}>3. Get personalized hairstyle suggestions</Text>
          <Text style={styles.infoText}>4. Find barbers near you to get the cut</Text>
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
  introSection: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  introTitle: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    color: '#1F2937',
    marginTop: 16,
    marginBottom: 8,
  },
  introText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  photoSection: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 16,
  },
  imageContainer: {
    alignItems: 'center',
  },
  previewImage: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 16,
  },
  changePhotoButton: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  changePhotoText: {
    color: '#3B82F6',
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
  },
  uploadContainer: {
    alignItems: 'center',
  },
  uploadPlaceholder: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
  },
  uploadText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#9CA3AF',
    marginTop: 8,
  },
  uploadButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  uploadButtonText: {
    color: '#3B82F6',
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
  },
  optionsSection: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
  },
  optionsScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  optionCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    width: 140,
  },
  optionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
  },
  generateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3B82F6',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    paddingVertical: 16,
    gap: 8,
  },
  generateButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  generateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  infoSection: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1F2937',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    marginBottom: 8,
  },
});
