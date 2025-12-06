import { useTheme } from '@/hooks/use-theme';
import React from 'react';
import { Dimensions, Platform, StyleSheet, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { ThemedText } from './themed-text';

const { width } = Dimensions.get('window');

interface StoreLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  address: string;
}

const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: '1',
    name: '🌸 Downtown Flower Shop',
    latitude: 37.7749,
    longitude: -122.4194,
    address: '123 Market St, San Francisco, CA',
  },
  {
    id: '2',
    name: '🌻 Garden District Store',
    latitude: 37.7849,
    longitude: -122.4094,
    address: '456 Oak Ave, San Francisco, CA',
  },
  {
    id: '3',
    name: '🌷 Sunset Boulevard Shop',
    latitude: 37.7649,
    longitude: -122.4294,
    address: '789 Sunset Blvd, San Francisco, CA',
  },
];

export function StoreMap() {
  const theme = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <ThemedText style={styles.title}>🗺️ Our Store Locations</ThemedText>
      <View style={styles.mapContainer}>
        <MapView
          provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
          style={styles.map}
          initialRegion={{
            latitude: 37.7749,
            longitude: -122.4194,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
        >
          {STORE_LOCATIONS.map((location) => (
            <Marker
              key={location.id}
              coordinate={{
                latitude: location.latitude,
                longitude: location.longitude,
              }}
              title={location.name}
              description={location.address}
            />
          ))}
        </MapView>
      </View>
      <ThemedText style={styles.subtitle}>
        Visit any of our {STORE_LOCATIONS.length} locations for fresh flowers daily!
      </ThemedText>
    </View>
  );
}

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      marginBottom: theme.spacing.lg,
    },
    title: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.bold,
      marginBottom: theme.spacing.md,
    },
    mapContainer: {
      borderRadius: theme.borderRadius.lg,
      overflow: 'hidden',
      marginBottom: theme.spacing.md,
      ...theme.shadows.medium,
    },
    map: {
      width: width - theme.spacing.lg * 2,
      height: 250,
    },
    subtitle: {
      fontSize: theme.typography.fontSize.sm,
      textAlign: 'center',
      opacity: 0.8,
    },
  });
