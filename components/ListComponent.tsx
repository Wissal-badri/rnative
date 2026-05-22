import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, TouchableOpacity, Dimensions } from 'react-native';
import { Colors, Spacing, BorderRadius } from './Theme';
import { TrendingUp, TrendingDown, ChevronRight, BarChart2, PieChart } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const DATA = [
  { id: '1', title: 'Bitcoin', symbol: 'BTC', price: '$64,230', change: '+2.4%', up: true, mcap: '$1.2T', vol: '$35B', high: '$65k', low: '$62k' },
  { id: '2', title: 'Ethereum', symbol: 'ETH', price: '$3,450', change: '+1.8%', up: true, mcap: '$410B', vol: '$12B', high: '$3.6k', low: '$3.3k' },
  { id: '3', title: 'Solana', symbol: 'SOL', price: '$145.2', change: '-4.2%', up: false, mcap: '$65B', vol: '$4B', high: '$155', low: '$140' },
  { id: '4', title: 'Cardano', symbol: 'ADA', price: '$0.45', change: '+0.5%', up: true, mcap: '$16B', vol: '$400M', high: '$0.48', low: '$0.44' },
  { id: '5', title: 'Polkadot', symbol: 'DOT', price: '$7.8', change: '-1.2%', up: false, mcap: '$11B', vol: '$200M', high: '$8.2', low: '$7.5' },
];

const ListComponent = () => {
  const renderItem = ({ item }: { item: typeof DATA[0] }) => (
    <TouchableOpacity style={styles.listItem} activeOpacity={0.8}>
      <View style={styles.glassEffect} />
      
      <View style={styles.topRow}>
        <View style={[styles.iconContainer, { backgroundColor: item.up ? Colors.success + '20' : Colors.error + '20' }]}>
            {item.up ? <TrendingUp color={Colors.success} size={22} /> : <TrendingDown color={Colors.error} size={22} />}
        </View>
        <View style={styles.titleInfo}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemSymbol}>{item.symbol} • Rank #1</Text>
        </View>
        <View style={styles.priceInfo}>
            <Text style={styles.itemPrice}>{item.price}</Text>
            <Text style={[styles.itemChange, { color: item.up ? Colors.success : Colors.error }]}>{item.change}</Text>
        </View>
      </View>

      <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>MARKET CAP</Text>
              <Text style={styles.detailValue}>{item.mcap}</Text>
          </View>
          <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>VOL 24H</Text>
              <Text style={styles.detailValue}>{item.vol}</Text>
          </View>
          <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>24H HIGH</Text>
              <Text style={[styles.detailValue, { color: Colors.success }]}>{item.high}</Text>
          </View>
          <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>24H LOW</Text>
              <Text style={[styles.detailValue, { color: Colors.error }]}>{item.low}</Text>
          </View>
      </View>

      <View style={styles.footerRow}>
          <BarChart2 color={Colors.textSecondary} size={14} />
          <Text style={styles.footerText}>Network Protocol Active • Real-time Data</Text>
          <ChevronRight color={Colors.textSecondary} size={16} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Market Pro</Text>
            <Text style={styles.headerSubtitle}>High-Detail Feed • Badri Wissal</Text>
          </View>
          <TouchableOpacity style={styles.portfolioBtn}>
            <PieChart color={Colors.primary} size={20} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={DATA}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
};

export default ListComponent;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: Spacing.xl,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: -1.5,
  },
  headerSubtitle: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  portfolioBtn: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  listItem: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    position: 'relative',
  },
  glassEffect: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.glass,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  itemTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  itemSymbol: {
    color: Colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  priceInfo: {
    alignItems: 'flex-end',
  },
  itemPrice: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  itemChange: {
    fontSize: 12,
    fontWeight: '900',
    marginTop: 2,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.background + '80',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  detailItem: {
    alignItems: 'flex-start',
  },
  detailLabel: {
    color: Colors.textSecondary,
    fontSize: 8,
    fontWeight: '900',
    marginBottom: 4,
  },
  detailValue: {
    color: Colors.textPrimary,
    fontSize: 11,
    fontWeight: '800',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.lg,
    opacity: 0.6,
  },
  footerText: {
    color: Colors.textSecondary,
    fontSize: 10,
    fontWeight: '700',
    flex: 1,
    marginLeft: 10,
  },
});