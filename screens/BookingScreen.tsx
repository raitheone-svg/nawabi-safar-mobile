import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  Switch,
  Platform,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { bookingApi } from '../api/client';
import LocationPicker from '../components/LocationPicker';

const { width } = Dimensions.get('window');

export default function BookingScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [loading, setLoading] = useState(false);
  const [isRoundTrip, setIsRoundTrip] = useState(false);
  
  // Ensure carName is a string, not array
  const carName = Array.isArray(params.carName) ? params.carName[0] : (params.carName || '');
  
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    pickupLocation: '',
    dropLocation: '',
    pickupDate: '',
    pickupTime: '',
    carSelected: carName,
    tripType: 'oneway',
    message: '',
  });

  const handleSubmit = async () => {
    // Validate required fields
    if (!formData.customerName || !formData.email || !formData.phone ||
        !formData.pickupLocation || !formData.dropLocation ||
        !formData.pickupDate || !formData.pickupTime) {
      Alert.alert('Missing Fields', 'Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      const response = await bookingApi.createBooking({
        customer_name: formData.customerName,
        email: formData.email,
        phone: formData.phone,
        pickup_location: formData.pickupLocation,
        drop_location: formData.dropLocation,
        pickup_date: formData.pickupDate,
        pickup_time: formData.pickupTime,
        car_selected: formData.carSelected,
        trip_type: formData.tripType,
        message: formData.message,
      });

      if (response.status === 201) {
        Alert.alert(
          'Booking Confirmed!',
          'Your booking has been confirmed. Driver will contact you soon.',
          [{ text: 'OK', onPress: () => router.push('/') }]
        );
      }
    } catch (error: any) {
      Alert.alert('Booking Failed', error.response?.data?.message || 'Could not create booking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Book Your Ride</Text>
        <Text style={styles.headerSubtitle}>Enter your travel details</Text>
      </View>

      <View style={styles.form}>
        {/* Trip Type */}
        <View style={styles.section}>
          <Text style={styles.label}>Trip Type</Text>
          <View style={styles.tripTypeContainer}>
            <TouchableOpacity
              style={[styles.tripBtn, formData.tripType === 'oneway' && styles.tripBtnActive]}
              onPress={() => setFormData({ ...formData, tripType: 'oneway' })}
            >
              <Text style={formData.tripType === 'oneway' ? styles.tripBtnTextActive : styles.tripBtnText}>
                One Way
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tripBtn, formData.tripType === 'roundtrip' && styles.tripBtnActive]}
              onPress={() => setFormData({ ...formData, tripType: 'roundtrip' })}
            >
              <Text style={formData.tripType === 'roundtrip' ? styles.tripBtnTextActive : styles.tripBtnText}>
                Round Trip
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Personal Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Full Name *"
            value={formData.customerName}
            onChangeText={(text) => setFormData({ ...formData, customerName: text })}
            editable={!loading}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Email Address *"
            keyboardType="email-address"
            value={formData.email}
            onChangeText={(text) => setFormData({ ...formData, email: text })}
            editable={!loading}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Phone Number *"
            keyboardType="phone-pad"
            maxLength={10}
            value={formData.phone}
            onChangeText={(text) => setFormData({ ...formData, phone: text })}
            editable={!loading}
          />
        </View>

        {/* Travel Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Travel Details</Text>
          
          <LocationPicker
            label="Pickup Location *"
            placeholder="Select pickup location"
            value={formData.pickupLocation}
            onChange={(location) => setFormData({ ...formData, pickupLocation: location })}
            disabled={loading}
          />
          
          <LocationPicker
            label="Drop Location *"
            placeholder="Select drop location"
            value={formData.dropLocation}
            onChange={(location) => setFormData({ ...formData, dropLocation: location })}
            disabled={loading}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Date (YYYY-MM-DD) *"
            value={formData.pickupDate}
            onChangeText={(text) => setFormData({ ...formData, pickupDate: text })}
            editable={!loading}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Time (HH:MM) *"
            value={formData.pickupTime}
            onChangeText={(text) => setFormData({ ...formData, pickupTime: text })}
            editable={!loading}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Car Model"
            value={String(formData.carSelected)}
            editable={false}
            placeholderTextColor="#999"
          />
        </View>

        {/* Message */}
        <View style={styles.section}>
          <Text style={styles.label}>Additional Message (Optional)</Text>
          <TextInput
            style={[styles.input, styles.messageInput]}
            placeholder="Any special requirements?"
            multiline
            numberOfLines={4}
            value={formData.message}
            onChangeText={(text) => setFormData({ ...formData, message: text })}
            editable={!loading}
            textAlignVertical="top"
          />
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitBtnText}>Confirm Booking</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => router.back()}
          disabled={loading}
        >
          <Text style={styles.cancelBtnText}>Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#003d82',
    padding: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffc107',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
  },
  form: {
    padding: 16,
    paddingBottom: 30,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#003d82',
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 10,
  },
  tripTypeContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
  },
  tripBtn: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    minHeight: 48,
  },
  tripBtnActive: {
    backgroundColor: '#003d82',
    borderColor: '#003d82',
  },
  tripBtnText: {
    color: '#666',
    fontWeight: '600',
    fontSize: 14,
  },
  tripBtnTextActive: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 12,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#fff',
    minHeight: 48,
  },
  messageInput: {
    height: 100,
    paddingVertical: 12,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: '#003d82',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
    minHeight: 50,
    justifyContent: 'center',
  },
  submitBtnDisabled: {
    opacity: 0.6,
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelBtn: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#003d82',
    marginBottom: 20,
    minHeight: 48,
    justifyContent: 'center',
  },
  cancelBtnText: {
    color: '#003d82',
    fontSize: 14,
    fontWeight: '600',
  },
});
