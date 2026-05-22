import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Dimensions } from 'react-native';
import { Colors, Spacing, BorderRadius } from './Theme';
import { 
  Layout, CloudSun, Calculator, Image as ImageIcon, List, 
  Settings as SettingsIcon, ChevronRight, User, Film, Camera, QrCode
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

const NavCard = ({ title, target, subtitle, icon: Icon, navigation, color = Colors.primary }: any) => (
  <TouchableOpacity 
    style={styles.navCard} 
    onPress={() => navigation.navigate(target)}
    activeOpacity={0.8}
  >
    <View style={[styles.navIconContainer, { backgroundColor: color + '15' }]}>
      <Icon color={color} size={22} />
    </View>
    <View style={styles.navInfo}>
      <Text style={styles.navTitle}>{title}</Text>
      <Text style={styles.navSubtitle}>{subtitle}</Text>
    </View>
    <ChevronRight color={Colors.border} size={20} />
  </TouchableOpacity>
);

function Home({ navigation }: { navigation: any }) {

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Premium Dashboard</Text>
            <Text style={styles.userName}>Badri Wissal</Text>
          </View>
          <TouchableOpacity style={styles.avatar}>
            <User color={Colors.background} size={24} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>

        {/* Featured Card */}
        <TouchableOpacity 
          style={styles.featuredCard}
          onPress={() => navigation.navigate('weather')}
          activeOpacity={0.9}
        >
          <View style={styles.featuredContent}>
            <View>
              <Text style={styles.featuredCategory}>WEATHER HUB</Text>
              <Text style={styles.featuredTitle}>Check your local forecast</Text>
              <Text style={styles.featuredDescription}>Premium weather tracking with real-time updates.</Text>
            </View>
            <CloudSun color={Colors.textPrimary} size={48} />
          </View>
          <View style={styles.featuredBadge}>
            <Text style={styles.badgeText}>Open Weather</Text>
          </View>
        </TouchableOpacity>

        {/* Menu Section */}
        <Text style={styles.sectionTitle}>Quick Access</Text>
        
        <NavCard 
          title="Widget Ecosystem" 
          subtitle="50+ premium UI components" 
          target="widget" 
          icon={Layout}
          navigation={navigation}
          color={Colors.primary}
        />
        
        <NavCard 
          title="Weather Center" 
          subtitle="Forecast and atmospheric data" 
          target="weather" 
          icon={CloudSun}
          navigation={navigation}
          color={Colors.secondary}
        />

        <NavCard 
          title="Movie Hub" 
          subtitle="Explore the OMDb database" 
          target="movie" 
          icon={Film}
          navigation={navigation}
          color="#F59E0B"
        />

        <NavCard 
          title="Premium Calculator" 
          subtitle="Advanced mathematics engine" 
          target="calculs" 
          icon={Calculator}
          navigation={navigation}
          color="#A855F7"
        />

        <NavCard 
          title="Media Gallery" 
          subtitle="Local and cloud assets" 
          target="media" 
          icon={ImageIcon}
          navigation={navigation}
          color="#F472B6"
        />

        <NavCard 
          title="Optimized Lists" 
          subtitle="High-performance data" 
          target="list" 
          icon={List}
          navigation={navigation}
          color={Colors.success}
        />

        <NavCard 
          title="Capture Studio" 
          subtitle="Photo & Video Production" 
          target="capture" 
          icon={Camera}
          navigation={navigation}
          color="#3B82F6"
        />

        <NavCard 
          title="QR Intelligence" 
          subtitle="Instant code scanning" 
          target="qr" 
          icon={QrCode}
          navigation={navigation}
          color="#10B981"
        />

        <NavCard 
          title="Connect Hub" 
          subtitle="Phone • SMS • Email" 
          target="connect" 
          icon={Phone} 
          navigation={navigation}
          color="#3B82F6"
        />

        <NavCard 
          title="Location Intelligence" 
          subtitle="GPS and Spatial Data" 
          target="location" 
          icon={MapPin} 
          navigation={navigation}
          color="#F59E0B"
        />

        <NavCard 
          title="Settings" 
          subtitle="Configuration and profile" 
          target="ui1" 
          icon={SettingsIcon}
          navigation={navigation}
          color={Colors.textSecondary}
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Design by Badri Wissal • v2.0</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

export default Home;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  welcomeText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  userName: {
    color: Colors.textPrimary,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: -1,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Colors.surface,
    elevation: 5,
  },
  featuredCard: {
    backgroundColor: Colors.accent,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  featuredContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  featuredCategory: {
    color: Colors.textPrimary,
    fontSize: 10,
    fontWeight: '800',
    opacity: 0.8,
    marginBottom: Spacing.xs,
    letterSpacing: 2,
  },
  featuredTitle: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: Spacing.xs,
    maxWidth: width * 0.5,
  },
  featuredDescription: {
    color: Colors.textPrimary,
    opacity: 0.9,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: Spacing.md,
    maxWidth: width * 0.6,
  },
  featuredBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  badgeText: {
    color: Colors.primary,
    fontWeight: '800',
    fontSize: 12,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: Spacing.md,
    letterSpacing: -0.5,
  },
  navCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  navIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  navTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  navSubtitle: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  footer: {
    marginTop: Spacing.xl,
    paddingBottom: Spacing.xl,
    alignItems: 'center',
  },
  footerText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
    opacity: 0.6,
  },
});