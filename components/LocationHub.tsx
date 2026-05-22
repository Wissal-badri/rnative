import React from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, 
  SafeAreaView, Linking, ScrollView 
} from 'react-native';
import { MapPin, Navigation, Globe, ChevronLeft, Map as MapIcon } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius } from './Theme';

const LocationHub = ({ navigation }: any) => {

  const openMaps = (lat: number, lon: number, label: string) => {
    const url = `geo:${lat},${lon}?q=${lat},${lon}(${label})`;
    Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft color={Colors.textPrimary} size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Location Intelligence</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.mapPreview}>
          <View style={styles.mapOverlay}>
             <MapPin color={Colors.primary} size={48} />
             <Text style={styles.coordText}>33.5731° N, 7.5898° W</Text>
             <Text style={styles.cityText}>Casablanca, Morocco</Text>
          </View>
        </View>

        <View style={styles.detailsBox}>
           <Text style={styles.sectionTitle}>Saved Waypoints</Text>
           
           <TouchableOpacity 
             style={styles.locationCard}
             onPress={() => openMaps(33.5731, -7.5898, 'HQ Casablanca')}
           >
              <View style={styles.locIcon}>
                <Globe color={Colors.secondary} size={24} />
              </View>
              <View style={styles.locInfo}>
                <Text style={styles.locTitle}>Corporate Headquarters</Text>
                <Text style={styles.locDesc}>Sector 42, Innovation Drive</Text>
              </View>
              <Navigation color={Colors.primary} size={20} />
           </TouchableOpacity>

           <TouchableOpacity 
             style={styles.locationCard}
             onPress={() => openMaps(33.5333, -7.6667, 'Data Center')}
           >
              <View style={styles.locIcon}>
                <MapIcon color={Colors.accent} size={24} />
              </View>
              <View style={styles.locInfo}>
                <Text style={styles.locTitle}>Global Data Center</Text>
                <Text style={styles.locDesc}>Deep Storage Vault B-12</Text>
              </View>
              <Navigation color={Colors.primary} size={20} />
           </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.mainAction}
          onPress={() => openMaps(33.5731, -7.5898, 'My Location')}
        >
          <Navigation color="#fff" size={20} />
          <Text style={styles.mainActionText}>LAUNCH GPS NAVIGATION</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

export default LocationHub;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: {
    padding: 5,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    marginLeft: 15,
  },
  content: {
    padding: Spacing.lg,
  },
  mapPreview: {
    height: 250,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    marginTop: 20,
    marginBottom: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  mapOverlay: {
    alignItems: 'center',
  },
  coordText: {
    color: Colors.textPrimary,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 15,
  },
  cityText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 5,
  },
  detailsBox: {
    marginBottom: 30,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 15,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 20,
    borderRadius: BorderRadius.lg,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  locIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locInfo: {
    flex: 1,
    marginLeft: 15,
  },
  locTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  locDesc: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  mainAction: {
    backgroundColor: Colors.primary,
    padding: 20,
    borderRadius: BorderRadius.xl,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    elevation: 8,
  },
  mainActionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
  }
});
