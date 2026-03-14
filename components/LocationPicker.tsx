import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
  ActivityIndicator,
  Alert,
  FlatList,
} from 'react-native';
import * as Location from 'expo-location';

interface LocationSuggestion {
  id: string;
  name: string;
  description: string;
}

interface LocationPickerProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (location: string) => void;
  disabled?: boolean;
}

// Lucknow popular locations for offline suggestions
const LUCKNOW_LOCATIONS = [
  { id: '1', name: 'Charbagh Railway Station', description: 'Main railway station' },
  { id: '2', name: 'Hazratganj', description: 'Shopping district' },
  { id: '3', name: 'Gomti Nagar', description: 'Residential area' },
  { id: '4', name: 'Aliganj', description: 'Busy commercial area' },
  { id: '5', name: 'Indira Nagar', description: 'Residential locality' },
  { id: '6', name: 'Rae Bareli Road', description: 'Main highway' },
  { id: '7', name: 'Alambagh', description: 'Central Lucknow' },
  { id: '8', name: 'Naka Hindola', description: 'Market area' },
  { id: '9', name: 'Kapoorthala', description: 'Residential area' },
  { id: '10', name: 'Lucknow International Airport', description: 'Amausi Airport' },
  { id: '11', name: 'Knowledge Park', description: 'IT hub' },
  { id: '12', name: 'Awadh Shoping Complex', description: 'Shopping mall' },
];

export default function LocationPicker({
  label,
  placeholder,
  value,
  onChange,
  disabled = false,
}: LocationPickerProps) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [useManualEntry, setUseManualEntry] = useState(false);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Filter suggestions based on search text
  const updateSuggestions = (text: string) => {
    if (text.trim().length === 0) {
      setSuggestions(LUCKNOW_LOCATIONS);
      return;
    }

    const filtered = LUCKNOW_LOCATIONS.filter(
      (location) =>
        location.name.toLowerCase().includes(text.toLowerCase()) ||
        location.description.toLowerCase().includes(text.toLowerCase())
    );
    setSuggestions(filtered);
  };

  const handleSearchChange = (text: string) => {
    setSearchText(text);

    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Debounce search
    searchTimeoutRef.current = setTimeout(() => {
      updateSuggestions(text);
    }, 300) as any;
  };

  const handleLocationSelect = (location: LocationSuggestion) => {
    onChange(location.name);
    setIsModalVisible(false);
    setSearchText('');
    setSuggestions([]);
    setUseManualEntry(false);
  };

  const handleManualEntry = () => {
    if (searchText.trim()) {
      onChange(searchText);
      setIsModalVisible(false);
      setSearchText('');
      setSuggestions([]);
      setUseManualEntry(false);
    } else {
      Alert.alert('Error', 'Please enter a location');
    }
  };

  const handleGetCurrentLocation = async () => {
    try {
      setLoading(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location permission is required');
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;

      // Try to reverse geocode
      try {
        const reverseGeocode = await Location.reverseGeocodeAsync({
          latitude,
          longitude,
        });

        if (reverseGeocode.length > 0) {
          const address = reverseGeocode[0];
          const locationName =
            `${address.street || ''} ${address.city || ''}`.trim() ||
            `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
          onChange(locationName);
        }
      } catch (error) {
        // Fallback to coordinates if reverse geocoding fails
        onChange(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
      }

      setIsModalVisible(false);
      setSearchText('');
      setSuggestions([]);
    } catch (error) {
      Alert.alert('Error', 'Could not get current location');
    } finally {
      setLoading(false);
    }
  };

  const openModal = () => {
    if (!disabled) {
      setIsModalVisible(true);
      setSuggestions(LUCKNOW_LOCATIONS);
      setUseManualEntry(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TouchableOpacity
        style={[styles.inputButton, disabled && styles.inputDisabled]}
        onPress={openModal}
        disabled={disabled}
      >
        <Text style={[styles.inputText, !value && styles.placeholder]}>
          {value || placeholder}
        </Text>
        <Text style={styles.icon}>📍</Text>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Location</Text>
              <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                <Text style={styles.closeBtn}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Search Input */}
            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search locations..."
                value={searchText}
                onChangeText={handleSearchChange}
                placeholderTextColor="#999"
              />
              {searchText ? (
                <TouchableOpacity onPress={() => handleSearchChange('')}>
                  <Text style={styles.clearBtn}>✕</Text>
                </TouchableOpacity>
              ) : null}
            </View>

            {/* Quick Actions */}
            <View style={styles.actionsContainer}>
              <TouchableOpacity
                style={[
                  styles.actionBtn,
                  useManualEntry && styles.actionBtnActive,
                ]}
                onPress={() => setUseManualEntry(!useManualEntry)}
              >
                <Text style={styles.actionBtnText}>
                  {useManualEntry ? '✓' : '⌨️'} Type Address
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionBtn}
                onPress={handleGetCurrentLocation}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator size="small" color="#003d82" />
                ) : (
                  <Text style={styles.actionBtnText}>📍 Current Location</Text>
                )}
              </TouchableOpacity>
            </View>

            {/* Manual Entry Mode */}
            {useManualEntry ? (
              <View style={styles.manualEntryContainer}>
                <TextInput
                  style={styles.manualInput}
                  placeholder="Type your location..."
                  value={searchText}
                  onChangeText={setSearchText}
                  placeholderTextColor="#999"
                  multiline
                />
                <TouchableOpacity
                  style={styles.confirmBtn}
                  onPress={handleManualEntry}
                  disabled={!searchText.trim()}
                >
                  <Text style={styles.confirmBtnText}>Confirm Location</Text>
                </TouchableOpacity>
              </View>
            ) : (
              /* Suggestions List */
              <FlatList
                data={suggestions}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.suggestionItem}
                    onPress={() => handleLocationSelect(item)}
                  >
                    <View style={styles.suggestionContent}>
                      <Text style={styles.suggestionName}>{item.name}</Text>
                      <Text style={styles.suggestionDesc}>
                        {item.description}
                      </Text>
                    </View>
                    <Text style={styles.suggestionArrow}>→</Text>
                  </TouchableOpacity>
                )}
                ListEmptyComponent={
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyText}>No locations found</Text>
                  </View>
                }
                scrollEnabled
              />
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  inputButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
    minHeight: 48,
  },
  inputDisabled: {
    backgroundColor: '#f5f5f5',
    opacity: 0.6,
  },
  inputText: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  placeholder: {
    color: '#999',
  },
  icon: {
    fontSize: 18,
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: '20%',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 0,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#003d82',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffc107',
  },
  closeBtn: {
    fontSize: 24,
    color: '#fff',
    paddingHorizontal: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: '#fff',
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  clearBtn: {
    fontSize: 18,
    color: '#999',
    marginLeft: 8,
    paddingHorizontal: 4,
  },
  actionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  actionBtnActive: {
    backgroundColor: '#ffc107',
    borderColor: '#ffc107',
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#003d82',
  },
  manualEntryContainer: {
    flex: 1,
    padding: 16,
    justifyContent: 'flex-start',
  },
  manualInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
    textAlignVertical: 'top',
    marginBottom: 12,
    minHeight: 80,
  },
  confirmBtn: {
    backgroundColor: '#003d82',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  confirmBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  suggestionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#003d82',
    marginBottom: 4,
  },
  suggestionDesc: {
    fontSize: 12,
    color: '#999',
  },
  suggestionArrow: {
    fontSize: 16,
    color: '#ffc107',
    marginLeft: 8,
  },
  emptyState: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
  },
});
