import React from 'react';
import { Text, Image, StyleSheet, ScrollView, View, SafeAreaView, Dimensions, TouchableOpacity } from 'react-native';
import Video from 'react-native-video';
import { Colors, Spacing, BorderRadius } from './Theme';
import { 
  ImageIcon, Video as VideoIcon, Music as MusicIcon, 
  Info, Maximize, Layers, Leaf 
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

const MediaComponent = () => {
  const localImageAvailable = true; 

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.headerContainer}>
          <Layers color={Colors.primary} size={32} />
          <View style={styles.headerTextContainer}>
            <Text style={styles.header}>Studio Core</Text>
            <Text style={styles.subtitle}>Premium Studio • Badri Wissal</Text>
          </View>
        </View>

        {/* LOCAL NATURE IMAGE */}
        <View style={styles.premiumCard}>
          <View style={styles.cardInfo}>
            <View style={styles.tag}>
              <Leaf color={Colors.success} size={14} style={{marginRight: 6}} />
              <Text style={styles.tagText}>NATURE PHOTOGRAPHY</Text>
            </View>
            <Text style={styles.cardTitle}>Evergreen Landscapes</Text>
          </View>
          
          <View style={styles.mediaContainer}>
            {localImageAvailable ? (
              <Image
                source={require('../assets/images/nature.png')}
                style={styles.mainImage}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.emptyState}>
                <ImageIcon color={Colors.textSecondary} size={48} strokeWidth={1} />
                <Text style={styles.emptyText}>Source: assets/images/nature.png</Text>
              </View>
            )}
            <TouchableOpacity style={styles.overlayIcon}>
              <Maximize color={Colors.textPrimary} size={18} />
            </TouchableOpacity>
          </View>
        </View>

        {/* CINEMATIC VIDEO */}
        <View style={styles.premiumCard}>
          <View style={styles.cardInfo}>
            <View style={[styles.tag, { borderColor: Colors.accent }]}>
              <VideoIcon color={Colors.accent} size={14} style={{marginRight: 6}} />
              <Text style={[styles.tagText, { color: Colors.accent }]}>MOTION ENGINE</Text>
            </View>
            <Text style={styles.cardTitle}>Atmospheric Visuals</Text>
          </View>
          
          <View style={styles.mediaContainer}>
            <Video
              source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }}
              style={styles.mainVideo}
              controls={true}
              resizeMode="cover"
              paused={true}
              playInBackground={true}
            />
          </View>
        </View>

        {/* AUDIO TRACK (FIXED) */}
        <View style={styles.premiumCard}>
          <View style={styles.cardInfo}>
            <View style={[styles.tag, { borderColor: Colors.secondary }]}>
              <MusicIcon color={Colors.secondary} size={14} style={{marginRight: 6}} />
              <Text style={[styles.tagText, { color: Colors.secondary }]}>HI-RES AUDIO</Text>
            </View>
            <Text style={styles.cardTitle}>Crystal High Fidelity</Text>
          </View>
          <View style={styles.audioWrapper}>
            <MusicIcon color={Colors.primary} size={32} style={styles.audioIcon} />
            <View style={styles.audioControls}>
               <Video
                source={{ uri: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' }}
                controls={true}
                style={styles.audioPlayer}
                paused={true}
                playInBackground={true}
              />
            </View>
          </View>
        </View>

        <View style={styles.footerInfo}>
          <Info color={Colors.textSecondary} size={14} />
          <Text style={styles.footerText}>Secure Asset Delivery • Badri Wissal</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    padding: Spacing.lg,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xxl,
    marginTop: Spacing.md,
  },
  headerTextContainer: {
    marginLeft: Spacing.md,
  },
  header: {
    fontSize: 40,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: -2,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  premiumCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  cardInfo: {
    padding: Spacing.lg,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: Colors.primary,
    marginBottom: Spacing.sm,
    backgroundColor: Colors.glass,
  },
  tagText: {
    color: Colors.primary,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  mediaContainer: {
    position: 'relative',
    height: 280,
    backgroundColor: Colors.surfaceLighter,
    borderTopWidth: 1,
    borderColor: Colors.border,
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  mainVideo: {
    width: '100%',
    height: '100%',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  emptyText: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: Spacing.sm,
    fontWeight: '600',
  },
  overlayIcon: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 12,
    borderRadius: 14,
  },
  audioWrapper: {
    padding: Spacing.lg,
    paddingTop: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  audioIcon: {
    marginRight: Spacing.md,
  },
  audioControls: {
    flex: 1,
  },
  audioPlayer: {
    width: '100%',
    height: 60,
  },
  footerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl,
  },
  footerText: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 10,
    textTransform: 'uppercase',
  },
});

export default MediaComponent;