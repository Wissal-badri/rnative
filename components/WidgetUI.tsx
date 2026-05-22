import React, { useState, useRef } from 'react';
import { 
  View, Text, StyleSheet, ScrollView, TouchableOpacity, 
  SafeAreaView, Switch, TextInput, Animated, Easing
} from 'react-native';
import { Colors, Spacing, BorderRadius } from './Theme';
import { 
  Calendar, CheckCircle, Info, 
  AlertTriangle, Zap, Shield, User,
  Mail, Monitor, Bluetooth, Wifi, Share2,
  Trash2, Edit3, Search, Activity, Cpu
} from 'lucide-react-native';
import { 
  Searchbar, Chip, Avatar, ProgressBar, 
  Button as PaperButton, SegmentedButtons, 
  DataTable, Card, List 
} from 'react-native-paper';



const WidgetUI = () => {
  // STATE FOR INTERACTIVE DEMO
  const [switches, setSwitches] = useState({ wifi: true, bt: false, sync: true, night: false });
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [filter, setFilter] = useState('all');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // TOAST LOGIC
  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true, easing: Easing.out(Easing.back(1.5)) }),
      Animated.delay(2000),
      Animated.timing(fadeAnim, { toValue: 0, duration: 400, useNativeDriver: true })
    ]).start(() => setToastVisible(false));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* GLOBAL TOAST COMPONENT */}
      {toastVisible && (
        <Animated.View style={[styles.toast, { opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [-20, 0] }) }] }]}>
          <CheckCircle color={Colors.success} size={18} />
          <Text style={styles.toastText}>{toastMsg}</Text>
        </Animated.View>
      )}

      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>UI Toolkit</Text>
          <Text style={styles.headerSubtitle}>By Badri Wissal • Components v3.0</Text>
        </View>

        {/* --- SECTION 1: CALENDAR WIDGET --- */}
        <Text style={styles.sectionTitle}>Interactive Calendar</Text>
        <View style={styles.calendarCard}>
            <View style={styles.calendarHeader}>
                <Calendar color={Colors.primary} size={20} />
                <Text style={styles.calendarMonth}>APRIL 2025</Text>
                <View style={styles.calendarDots}>
                    <View style={styles.dot} />
                    <View style={[styles.dot, { backgroundColor: Colors.primary }]} />
                    <View style={styles.dot} />
                </View>
            </View>
            <View style={styles.daysRow}>
                {['M','T','W','T','F','S','S'].map((d, i) => <Text key={i} style={styles.dayLabel}>{d}</Text>)}
            </View>
            <View style={styles.datesGrid}>
                {[14, 15, 16, 17, 18, 19, 20].map((d, i) => (
                    <TouchableOpacity key={i} style={[styles.dateBox, d === 17 && styles.activeDate]} onPress={() => triggerToast(`Selected: ${d} April`)}>
                        <Text style={[styles.dateText, d === 17 && styles.activeDateText]}>{d}</Text>
                        {d === 17 && <View style={styles.activeDot} />}
                    </TouchableOpacity>
                ))}
            </View>
        </View>

        {/* --- SECTION 2: TOGGLES & SWITCHES --- */}
        <Text style={styles.sectionTitle}>System Toggles</Text>
        <View style={styles.row}>
            <View style={styles.toggleCard}>
                <Wifi color={switches.wifi ? Colors.primary : Colors.textSecondary} size={22} />
                <Text style={styles.toggleLabel}>WiFi 6.0</Text>
                <Switch 
                    value={switches.wifi} 
                    onValueChange={(v) => { setSwitches({...switches, wifi: v}); triggerToast(v ? 'WiFi Linked' : 'WiFi Offline'); }}
                    trackColor={{ false: '#333', true: Colors.primary + '50' }}
                    thumbColor={switches.wifi ? Colors.primary : '#666'}
                />
            </View>
            <View style={styles.toggleCard}>
                <Bluetooth color={switches.bt ? Colors.secondary : Colors.textSecondary} size={22} />
                <Text style={styles.toggleLabel}>Bluetooth</Text>
                <Switch 
                    value={switches.bt} 
                    onValueChange={(v) => { setSwitches({...switches, bt: v}); triggerToast(v ? 'BT Scanning' : 'BT Disabled'); }}
                    trackColor={{ false: '#333', true: Colors.secondary + '50' }}
                    thumbColor={switches.bt ? Colors.secondary : '#666'}
                />
            </View>
        </View>

        {/* --- SECTION 3: OUTLINE BUTTONS --- */}
        <Text style={styles.sectionTitle}>Outline Ghost Buttons</Text>
        <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.outlineBtn} onPress={() => triggerToast('Action Shared')}>
                <Share2 color={Colors.primary} size={16} />
                <Text style={styles.outlineBtnText}>SHARE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.outlineBtn, { borderColor: Colors.secondary }]} onPress={() => triggerToast('Editor Locked')}>
                <Edit3 color={Colors.secondary} size={16} />
                <Text style={[styles.outlineBtnText, { color: Colors.secondary }]}>EDIT</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.outlineBtn, { borderColor: Colors.error }]} onPress={() => triggerToast('Data Flushed')}>
                <Trash2 color={Colors.error} size={16} />
                <Text style={[styles.outlineBtnText, { color: Colors.error }]}>DELETE</Text>
            </TouchableOpacity>
        </View>

        {/* --- SECTION 4: NOTIFICATION CARDS --- */}
        <Text style={styles.sectionTitle}>Notifications Center</Text>
        <View style={styles.card}>
            <TouchableOpacity style={styles.notifItem} onPress={() => triggerToast('Alert Ack')}>
                <View style={[styles.notifBadge, { backgroundColor: Colors.error + '20' }]}>
                    <AlertTriangle color={Colors.error} size={18} />
                </View>
                <View style={styles.notifContent}>
                    <Text style={styles.notifTitle}>Security Breach</Text>
                    <Text style={styles.notifDesc}>Multiple login attempts from Node #852</Text>
                </View>
                <Text style={styles.notifTime}>3m ago</Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.notifItem} onPress={() => triggerToast('Sync Success')}>
                <View style={[styles.notifBadge, { backgroundColor: Colors.success + '20' }]}>
                    <Info color={Colors.success} size={18} />
                </View>
                <View style={styles.notifContent}>
                    <Text style={styles.notifTitle}>Storage Ready</Text>
                    <Text style={styles.notifDesc}>Crystal Drive sync completed at 100%</Text>
                </View>
                <Text style={styles.notifTime}>12m ago</Text>
            </TouchableOpacity>
        </View>

        {/* --- SECTION 5: MODAL-LIKE SHAPES --- */}
        <Text style={styles.sectionTitle}>UI Shapes & Forms</Text>
        <View style={styles.shapeContainer}>
            <View style={styles.glassCircle}>
                <Zap color={Colors.primary} size={32} />
                <Text style={styles.circleLabel}>CORE</Text>
            </View>
            <View style={styles.glassBox}>
                <Monitor color={Colors.secondary} size={32} />
                <Text style={styles.circleLabel}>SYSTEM</Text>
            </View>
            <View style={styles.glassDiamond}>
                <Shield color={Colors.accent} size={32} style={styles.counterRotate} />
                <Text style={styles.diamondLabel}>SAFE</Text>
            </View>
        </View>

        {/* --- SECTION 6: FORM INPUTS --- */}
        <Text style={styles.sectionTitle}>Premium Form Inputs</Text>
        <View style={styles.fullCard}>
            <View style={styles.inputBox}>
                <User color={Colors.primary} size={16} style={styles.inputIcon} />
                <TextInput placeholder="Creator Name" placeholderTextColor="#555" style={styles.textInput} defaultValue="Badri Wissal" />
            </View>
            <View style={styles.inputBox}>
                <Mail color={Colors.secondary} size={16} style={styles.inputIcon} />
                <TextInput placeholder="Email Endpoint" placeholderTextColor="#555" style={styles.textInput} />
            </View>
            <TouchableOpacity style={styles.submitBtn} onPress={() => triggerToast('Profile Updated')}>
                <Text style={styles.submitBtnText}>SYNC PROFILE</Text>
            </TouchableOpacity>
        </View>

        {/* --- SECTION 7: SEARCH & CHIPS (NEW) --- */}
        <Text style={styles.sectionTitle}>Smart Search & Tags</Text>
        <Searchbar
          placeholder="Search components..."
          onChangeText={() => {}}
          value=""
          style={styles.searchBar}
          iconColor={Colors.primary}
        />
        <View style={styles.chipRow}>
          <Chip icon="information" onPress={() => triggerToast('Info Chip')}>Static</Chip>
          <Chip selected onPress={() => triggerToast('Active Chip')}>Active</Chip>
          <Chip mode="outlined" onClose={() => {}}>Removable</Chip>
          <Chip icon="heart" color={Colors.error}>Favorite</Chip>
        </View>

        {/* --- SECTION 8: ADVANCED ANALYTICS (NEW) --- */}
        <Text style={styles.sectionTitle}>System Analytics</Text>
        <View style={styles.analyticsCard}>
          <View style={styles.statRow}>
            <View style={styles.statItem}>
              <Activity color={Colors.primary} size={24} />
              <Text style={styles.statVal}>84%</Text>
              <Text style={styles.statLab}>CPU LOAD</Text>
            </View>
            <View style={styles.statItem}>
              <Cpu color={Colors.secondary} size={24} />
              <Text style={styles.statVal}>1.2GB</Text>
              <Text style={styles.statLab}>MEM FREE</Text>
            </View>
            <View style={styles.statItem}>
              <Zap color={Colors.accent} size={24} />
              <Text style={styles.statVal}>4.2ms</Text>
              <Text style={styles.statLab}>LATENCY</Text>
            </View>
          </View>
          <Text style={styles.progressLabel}>Optimization Progress</Text>
          <ProgressBar progress={0.7} color={Colors.primary} style={styles.progressBar} />
        </View>

        {/* --- SECTION 10: SEGMENTED BUTTONS (NEW) --- */}
        <Text style={styles.sectionTitle}>Filter States</Text>
        <SegmentedButtons
          value={filter}
          onValueChange={setFilter}
          buttons={[
            { value: 'all', label: 'All', icon: 'all-inclusive' },
            { value: 'active', label: 'Active', icon: 'check-circle' },
            { value: 'queued', label: 'Queued', icon: 'clock' },
          ]}
          style={styles.segmentedBtn}
          theme={{ colors: { primary: Colors.primary } }}
        />

        {/* --- SECTION 11: DATA TABLE (NEW) --- */}
        <Text style={styles.sectionTitle}>Global Registry</Text>
        <DataTable style={styles.dataTable}>
          <DataTable.Header>
            <DataTable.Title>Node ID</DataTable.Title>
            <DataTable.Title numeric>Status</DataTable.Title>
            <DataTable.Title numeric>Load</DataTable.Title>
          </DataTable.Header>

          <DataTable.Row>
            <DataTable.Cell>Alpha-9</DataTable.Cell>
            <DataTable.Cell numeric>Stable</DataTable.Cell>
            <DataTable.Cell numeric>12%</DataTable.Cell>
          </DataTable.Row>

          <DataTable.Row>
            <DataTable.Cell>Beta-4</DataTable.Cell>
            <DataTable.Cell numeric>Active</DataTable.Cell>
            <DataTable.Cell numeric>85%</DataTable.Cell>
          </DataTable.Row>

          <DataTable.Row>
            <DataTable.Cell>Gamma-1</DataTable.Cell>
            <DataTable.Cell numeric>Idle</DataTable.Cell>
            <DataTable.Cell numeric>2%</DataTable.Cell>
          </DataTable.Row>

          <DataTable.Pagination
            page={1}
            numberOfPages={3}
            onPageChange={() => {}}
            label="1-2 of 3"
            showFastPaginationControls
            numberOfItemsPerPageList={[2, 5, 10]}
            numberOfItemsPerPage={2}
            onItemsPerPageChange={() => {}}
            selectPageDropdownLabel={'Rows per page'}
          />
        </DataTable>

        {/* --- SECTION 12: FEATURE CARDS (NEW) --- */}
        <Text style={styles.sectionTitle}>Content Modules</Text>
        <Card style={styles.paperCard} mode="elevated">
          <Card.Cover source={{ uri: 'https://picsum.photos/700' }} />
          <Card.Title title="Neural Network #42" subtitle="Deep Learning Model Architecture" left={(props) => <Avatar.Icon {...props} icon="brain" />} />
          <Card.Content>
            <Text style={styles.cardText}>This module processes multi-dimensional data arrays with real-time feedback loops and zero-latency synthesis.</Text>
          </Card.Content>
          <Card.Actions>
            <PaperButton mode="contained-tonal" onPress={() => triggerToast('Model Training Started')}>Train</PaperButton>
            <PaperButton onPress={() => triggerToast('Report Generated')}>View Details</PaperButton>
          </Card.Actions>
        </Card>

        {/* --- SECTION 13: ACCORDION LISTS (NEW) --- */}
        <Text style={styles.sectionTitle}>System Configurations</Text>
        <List.Accordion
          title="Network Protocols"
          left={props => <List.Icon {...props} icon="lan" color={Colors.primary} />}
          style={styles.accordion}
          titleStyle={{ color: Colors.textPrimary, fontWeight: '700' }}
        >
          <List.Item title="TCP/IP Optimization" description="v4.2 Layer enabled" left={props => <List.Icon {...props} icon="check" />} />
          <List.Item title="UDP Streaming" description="Fast-track packets" left={props => <List.Icon {...props} icon="flash" />} />
        </List.Accordion>

        <List.Accordion
          title="Security Layers"
          left={props => <List.Icon {...props} icon="shield-lock" color={Colors.secondary} />}
          style={styles.accordion}
          titleStyle={{ color: Colors.textPrimary, fontWeight: '700' }}
        >
          <List.Item title="AES-256 Encryption" description="Hardware accelerated" />
          <List.Item title="Bio-metric Auth" description="FaceID / Fingerprint" />
        </List.Accordion>

        <View style={styles.footer}>
            <Text style={styles.footerText}>Total Component Nodes: 52 Active</Text>
            <Text style={styles.version}>Badri Wissal Premium Ecosystem v3.0</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default WidgetUI;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.xl,
    marginTop: Spacing.md,
  },
  headerTitle: {
    fontSize: 42,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: -2,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  toast: {
    position: 'absolute',
    top: 50,
    left: '10%',
    right: '10%',
    backgroundColor: Colors.surface,
    padding: 18,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.success,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1000,
    elevation: 20,
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
  },
  toastText: {
    color: Colors.textPrimary,
    marginLeft: 12,
    fontWeight: '800',
    fontSize: 15,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: Spacing.lg,
    marginTop: Spacing.xxl,
    letterSpacing: -0.5,
  },
  // CALENDAR
  calendarCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  calendarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  calendarMonth: {
    color: Colors.textPrimary,
    fontWeight: '900',
    fontSize: 16,
    marginLeft: 12,
    flex: 1,
  },
  calendarDots: {
    flexDirection: 'row',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#333',
    marginLeft: 4,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  dayLabel: {
    color: Colors.textSecondary,
    fontSize: 10,
    fontWeight: '900',
    width: 35,
    textAlign: 'center',
  },
  datesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateBox: {
    width: 35,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  activeDate: {
    backgroundColor: Colors.primary + '20',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  dateText: {
    color: Colors.textPrimary,
    fontWeight: '700',
    fontSize: 14,
  },
  activeDateText: {
    color: Colors.primary,
    fontWeight: '900',
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.primary,
    position: 'absolute',
    bottom: 5,
  },
  // TOGGLES
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  toggleCard: {
    width: '48%',
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  toggleLabel: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '800',
    marginVertical: 10,
  },
  // BUTTONS
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  outlineBtn: {
    width: '31%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: Colors.primary,
    backgroundColor: 'transparent',
  },
  outlineBtnText: {
    color: Colors.primary,
    fontSize: 10,
    fontWeight: '900',
    marginLeft: 6,
    letterSpacing: 1,
  },
  // NOTIFS
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  notifItem: {
    flexDirection: 'row',
    padding: Spacing.lg,
    alignItems: 'center',
  },
  notifBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  notifContent: {
    flex: 1,
  },
  notifTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '800',
  },
  notifDesc: {
    color: Colors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  notifTime: {
    color: Colors.textSecondary,
    fontSize: 9,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: Spacing.lg,
  },
  // SHAPES
  shapeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
  },
  glassCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glassBox: {
    width: 90,
    height: 90,
    borderRadius: 15,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glassDiamond: {
    width: 90,
    height: 90,
    borderRadius: 10,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: '45deg' }],
  },
  circleLabel: {
    color: Colors.textPrimary,
    fontSize: 8,
    fontWeight: '900',
    marginTop: 4,
  },
  diamondLabel: {
    color: Colors.textPrimary,
    fontSize: 8,
    fontWeight: '900',
    marginTop: 4,
    transform: [{ rotate: '-45deg' }],
  },
  counterRotate: {
    transform: [{ rotate: '-45deg' }],
  },
  // FORM
  fullCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  inputIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    height: 50,
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  submitBtn: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  submitBtnText: {
    color: Colors.background,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
  },
  searchBar: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    elevation: 0,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: Spacing.md,
  },
  analyticsCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statVal: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '900',
    marginTop: 10,
  },
  statLab: {
    color: Colors.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  progressLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 10,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.border,
  },
  avatarRow: {
    flexDirection: 'row',
    gap: 15,
    paddingBottom: 20,
  },
  footer: {
    marginTop: Spacing.xxl,
    alignItems: 'center',
    paddingBottom: Spacing.xxl,
  },
  footerText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '800',
  },
  version: {
    color: Colors.textSecondary,
    fontSize: 10,
    opacity: 0.5,
    marginTop: 5,
  },
  segmentedBtn: {
    marginBottom: Spacing.md,
  },
  dataTable: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.md,
  },
  paperCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardText: {
    color: Colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  accordion: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 10,
  }
});
