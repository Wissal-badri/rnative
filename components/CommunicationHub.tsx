import React from 'react';
import { 
  View, Text, StyleSheet, TouchableOpacity, 
  SafeAreaView, Linking, ScrollView, Alert 
} from 'react-native';
import { Phone, MessageSquare, Mail, ChevronLeft, Share2, Info } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius } from './Theme';

const CommunicationHub = ({ navigation }: any) => {

  const handleComm = (type: 'tel' | 'sms' | 'mail') => {
    let url = '';
    switch (type) {
      case 'tel':
        url = 'tel:+212600000000';
        break;
      case 'sms':
        url = 'sms:+212600000000?body=Bonjour Badri, je vous contacte via l\'application.';
        break;
      case 'mail':
        url = 'mailto:contact@badriwissal.com?subject=Inquiry from App&body=Hello Badri,';
        break;
    }

    Linking.canOpenURL(url)
      .then((supported) => {
        if (!supported) {
          Alert.alert('Error', 'This action is not supported on your device');
        } else {
          return Linking.openURL(url);
        }
      })
      .catch((err) => console.error('An error occurred', err));
  };

  const CommCard = ({ title, subtitle, icon: Icon, type, color }: any) => (
    <TouchableOpacity 
      style={[styles.card, { borderColor: color + '30' }]} 
      onPress={() => handleComm(type)}
      activeOpacity={0.7}
    >
      <View style={[styles.iconBox, { backgroundColor: color + '15' }]}>
        <Icon color={color} size={28} />
      </View>
      <View style={styles.cardInfo}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{subtitle}</Text>
      </View>
      <View style={[styles.actionBtn, { backgroundColor: color }]}>
        <Text style={styles.actionBtnText}>Open</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft color={Colors.textPrimary} size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Connect Hub</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroBox}>
          <Text style={styles.heroTitle}>Get in touch</Text>
          <Text style={styles.heroDesc}>Select a communication channel to reach out to our premium support engine.</Text>
        </View>

        <CommCard 
          title="Voice Call" 
          subtitle="Instant encrypted line" 
          icon={Phone} 
          type="tel" 
          color={Colors.primary} 
        />
        
        <CommCard 
          title="Direct SMS" 
          subtitle="Real-time messaging" 
          icon={MessageSquare} 
          type="sms" 
          color={Colors.secondary} 
        />
        
        <CommCard 
          title="Email Dispatch" 
          subtitle="Official documentation" 
          icon={Mail} 
          type="mail" 
          color="#F59E0B" 
        />

        <View style={styles.infoBox}>
          <Info color={Colors.textSecondary} size={16} />
          <Text style={styles.infoText}>All communications are routed through secure enterprise gateways.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CommunicationHub;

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
  heroBox: {
    marginBottom: 40,
    marginTop: 20,
  },
  heroTitle: {
    color: Colors.textPrimary,
    fontSize: 32,
    fontWeight: '900',
    marginBottom: 10,
  },
  heroDesc: {
    color: Colors.textSecondary,
    fontSize: 16,
    lineHeight: 22,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    elevation: 4,
  },
  iconBox: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardInfo: {
    flex: 1,
    marginLeft: 20,
  },
  cardTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  cardSubtitle: {
    color: Colors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  actionBtn: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  actionBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    padding: 15,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    gap: 10,
  },
  infoText: {
    color: Colors.textSecondary,
    fontSize: 12,
    flex: 1,
  }
});
