import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { bookingApi, healthApi } from '../api/client';

export default function HomeScreen() {
  const router = useRouter();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);
        
        // Check server health first
        await healthApi.check();
        
        // Fetch available cars
        const response = await bookingApi.getAvailableCars();
        setCars(response.data.cars || [
          { id: 1, name: 'Hyundai Aura', price: '₹8/km', image: '🚗' },
          { id: 2, name: 'Swift Dzire', price: '₹10/km', image: '🚙' },
        ]);
      } catch (error) {
        console.error('Error fetching cars:', error);
        // Use fallback data if API fails
        setCars([
          { id: 1, name: 'Hyundai Aura', price: '₹8/km', image: '🚗' },
          { id: 2, name: 'Swift Dzire', price: '₹10/km', image: '🚙' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <Text style={styles.heroTitle}>Nawabi Safar</Text>
        <Text style={styles.heroSubtitle}>Premium Car Rental Service</Text>
        <Text style={styles.heroBadge}>24/7 Available • Safe & Reliable</Text>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>200+</Text>
          <Text style={styles.statLabel}>Active Riders</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>4.8★</Text>
          <Text style={styles.statLabel}>Avg Rating</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>24/7</Text>
          <Text style={styles.statLabel}>Support</Text>
        </View>
      </View>

      {/* Available Cars */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available Vehicles</Text>
        
        {loading ? (
          <ActivityIndicator size="large" color="#003d82" style={styles.loader} />
        ) : (
          <View style={styles.carsGrid}>
            {cars.map((car: any) => (
              <TouchableOpacity
                key={car.id}
                style={styles.carCard}
                onPress={() => router.push({ pathname: '/booking', params: { carId: car.id, carName: car.name } })}
              >
                <Text style={styles.carImage}>{car.image}</Text>
                <Text style={styles.carName}>{car.name}</Text>
                <Text style={styles.carPrice}>{car.price}</Text>
                <TouchableOpacity style={styles.bookBtn}>
                  <Text style={styles.bookBtnText}>Book Now</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Why Choose Us */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Why Choose Us</Text>
        <View style={styles.featureList}>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>✓</Text>
            <Text style={styles.featureText}>Verified Professional Drivers</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>✓</Text>
            <Text style={styles.featureText}>Transparent Pricing - No Hidden Charges</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>✓</Text>
            <Text style={styles.featureText}>Clean & Well-Maintained Vehicles</Text>
          </View>
          <View style={styles.feature}>
            <Text style={styles.featureIcon}>✓</Text>
            <Text style={styles.featureText}>Real-time Tracking & Safety Features</Text>
          </View>
        </View>
      </View>

      {/* CTA Buttons */}
      <View style={styles.ctaSection}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => router.push('/booking')}
        >
          <Text style={styles.primaryBtnText}>Book a Ride</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => router.push('/contact')}
        >
          <Text style={styles.secondaryBtnText}>Contact Us</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Nawabi Safar © 2024</Text>
        <Text style={styles.footerText}>Lucknow's Premier Taxi Service</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  heroSection: {
    backgroundColor: '#003d82',
    padding: 20,
    paddingTop: 40,
    paddingBottom: 30,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffc107',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 12,
  },
  heroBadge: {
    fontSize: 14,
    color: '#ffc107',
    backgroundColor: 'rgba(255,193,7,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    paddingHorizontal: 10,
    backgroundColor: '#f5f5f5',
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#003d82',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#003d82',
    marginBottom: 16,
  },
  loader: {
    marginVertical: 20,
  },
  carsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  carCard: {
    width: '48%',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  carImage: {
    fontSize: 40,
    marginBottom: 8,
  },
  carName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#003d82',
    marginBottom: 4,
  },
  carPrice: {
    fontSize: 12,
    color: '#ffc107',
    fontWeight: '500',
    marginBottom: 10,
  },
  bookBtn: {
    backgroundColor: '#003d82',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 6,
    width: '100%',
    alignItems: 'center',
  },
  bookBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  featureList: {
    gap: 12,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureIcon: {
    fontSize: 18,
    color: '#ffc107',
    fontWeight: 'bold',
  },
  featureText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  ctaSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: '#003d82',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryBtn: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#003d82',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: '#003d82',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    backgroundColor: '#003d82',
    paddingVertical: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#002855',
  },
  footerText: {
    color: '#ffc107',
    fontSize: 12,
    marginVertical: 2,
  },
});
