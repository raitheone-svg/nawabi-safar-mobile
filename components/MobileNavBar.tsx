import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { useRouter, useSegments } from 'expo-router';

interface NavItem {
  label: string;
  route: string;
  icon?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: '🏠 Home', route: '/' },
  { label: '🚗 Book', route: '/booking' },
  { label: '📞 Contact', route: '/contact' },
  { label: '👤 Admin', route: '/admin-login' },
];

export default function MobileNavBar() {
  const router = useRouter();
  const segments = useSegments();
  const currentRoute = `/${segments.join('/')}`;

  const isActive = (route: string) => {
    if (route === '/') {
      return currentRoute === '/' || currentRoute === '';
    }
    return currentRoute.includes(route);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.navbar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
        >
          {NAV_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.route}
              style={[
                styles.navItem,
                isActive(item.route) && styles.navItemActive,
              ]}
              onPress={() => router.push(item.route as any)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.navLabel,
                  isActive(item.route) && styles.navLabelActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#003d82',
  },
  navbar: {
    backgroundColor: '#003d82',
    borderBottomWidth: 2,
    borderBottomColor: '#ffc107',
    paddingVertical: 8,
  },
  scrollView: {
    maxHeight: 48,
  },
  scrollContent: {
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 4,
  },
  navItem: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'transparent',
    marginHorizontal: 4,
    minWidth: 75,
    alignItems: 'center',
    backgroundColor: 'rgba(255, 193, 7, 0.1)',
  },
  navItemActive: {
    backgroundColor: '#ffc107',
    borderColor: '#ffc107',
  },
  navLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffc107',
  },
  navLabelActive: {
    color: '#003d82',
  },
});
