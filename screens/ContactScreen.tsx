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
  Linking,
} from 'react-native';
import { useRouter } from 'expo-router';
import { contactApi } from '../api/client';

export default function ContactScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone ||
        !formData.subject || !formData.message) {
      Alert.alert('Missing Fields', 'Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      const response = await contactApi.sendMessage(formData);

      if (response.status === 201) {
        Alert.alert(
          'Message Sent!',
          'Thanks for contacting us. We will respond soon.',
          [{ text: 'OK', onPress: () => router.push('/') }]
        );
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      }
    } catch (error: any) {
      Alert.alert('Failed', error.response?.data?.message || 'Could not send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Contact Us</Text>
        <Text style={styles.headerSubtitle}>We'd love to hear from you</Text>
      </View>

      {/* Info Cards */}
      <View style={styles.infoSection}>
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>📞</Text>
          <Text style={styles.infoTitle}>Call Us</Text>
          <Text style={styles.infoText}>+91-XXXXXXXXXX</Text>
          <TouchableOpacity onPress={() => Linking.openURL('tel:+919XXXXXXXXX')}>
            <Text style={styles.infoLink}>Tap to Call</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>📧</Text>
          <Text style={styles.infoTitle}>Email</Text>
          <Text style={styles.infoText}>akhil772011@gmail.com</Text>
          <TouchableOpacity onPress={() => Linking.openURL('mailto:akhil772011@gmail.com')}>
            <Text style={styles.infoLink}>Send Email</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>📍</Text>
          <Text style={styles.infoTitle}>Location</Text>
          <Text style={styles.infoText}>Lucknow, Uttar Pradesh</Text>
          <Text style={styles.infoLink}>Available Citywide</Text>
        </View>
      </View>

      {/* Contact Form */}
      <View style={styles.formSection}>
        <Text style={styles.formTitle}>Send us a Message</Text>

        <TextInput
          style={styles.input}
          placeholder="Your Name *"
          value={formData.name}
          onChangeText={(text) => setFormData({ ...formData, name: text })}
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
          value={formData.phone}
          onChangeText={(text) => setFormData({ ...formData, phone: text })}
          editable={!loading}
        />

        <TextInput
          style={styles.input}
          placeholder="Subject *"
          value={formData.subject}
          onChangeText={(text) => setFormData({ ...formData, subject: text })}
          editable={!loading}
        />

        <TextInput
          style={[styles.input, styles.messageInput]}
          placeholder="Your Message *"
          multiline
          numberOfLines={4}
          value={formData.message}
          onChangeText={(text) => setFormData({ ...formData, message: text })}
          editable={!loading}
          textAlignVertical="top"
        />

        <TouchableOpacity
          style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitBtnText}>Send Message</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* FAQ Section */}
      <View style={styles.faqSection}>
        <Text style={styles.faqTitle}>Frequently Asked Questions</Text>

        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>❓ How do I book a ride?</Text>
          <Text style={styles.faqAnswer}>Simply select a car from the home screen, fill in your travel details, and confirm your booking.</Text>
        </View>

        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>❓ What payment methods do you accept?</Text>
          <Text style={styles.faqAnswer}>We accept cash and online payments through various digital wallets.</Text>
        </View>

        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>❓ Can I cancel my booking?</Text>
          <Text style={styles.faqAnswer}>Yes, cancellations are free if done before the driver arrives.</Text>
        </View>

        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>❓ Are your drivers trained?</Text>
          <Text style={styles.faqAnswer}>Yes, all our drivers are verified, trained, and have clean backgrounds.</Text>
        </View>
      </View>

      {/* Footer Spacing */}
      <View style={styles.footerSpacing} />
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
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffc107',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
  },
  infoSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    gap: 12,
  },
  infoCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },
  infoIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#003d82',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  infoLink: {
    fontSize: 13,
    color: '#003d82',
    fontWeight: '600',
  },
  formSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: '#f5f5f5',
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003d82',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#fff',
  },
  messageInput: {
    height: 100,
    paddingVertical: 12,
  },
  submitBtn: {
    backgroundColor: '#003d82',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  submitBtnDisabled: {
    opacity: 0.6,
  },
  submitBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  faqSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  faqTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003d82',
    marginBottom: 16,
  },
  faqItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '600',
    color: '#003d82',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
  footerSpacing: {
    height: 20,
  },
});
