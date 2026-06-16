import { View, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { Spacing, FontSize, BorderRadius, Shadow } from '../../constants';
import { useApp } from '../../context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import { AvatarCircle, IconBox, SectionHeader } from '../../components/shared';
import type { AppScreenProps } from '../../navigation/types';

const SCREEN_W = Dimensions.get('window').width;
const CARD_W = (SCREEN_W - Spacing.lg * 2 - Spacing.sm * 2) / 3;

const QUICK_ACTIONS = [
  {
    label: 'New Quotation',
    icon: 'document-text' as const,
    screen: 'CreateQuotation' as const,
    color: '#3B82F6',
    bg: '#EFF6FF',
  },
  {
    label: 'New Invoice',
    icon: 'receipt' as const,
    screen: 'CreateInvoice' as const,
    color: '#10B981',
    bg: '#ECFDF5',
  },
  {
    label: 'New Customer',
    icon: 'person-add' as const,
    screen: 'AddCustomer' as const,
    color: '#0D9488',
    bg: '#F0FDFA',
  },
  {
    label: 'New Purchase',
    icon: 'cart' as const,
    screen: 'CreatePurchase' as const,
    color: '#8B5CF6',
    bg: '#F5F3FF',
  },
];

export default function DashboardScreen({ navigation }: AppScreenProps<'Dashboard'>) {
  const theme = useTheme();
  const { state } = useApp();
  const { customers, quotations, invoices, purchases, creditNotes, debitNotes } = state;

  const companyName = state.company?.companyName || 'Smart Billing';

  const summaryData = [
    {
      title: 'Quotations',
      value: quotations.length,
      icon: 'document-text' as const,
      color: '#3B82F6',
    },
    { title: 'Invoices', value: invoices.length, icon: 'receipt' as const, color: '#10B981' },
    { title: 'Purchases', value: purchases.length, icon: 'cart' as const, color: '#8B5CF6' },
    {
      title: 'Credit Notes',
      value: creditNotes.length,
      icon: 'remove-circle' as const,
      color: '#F59E0B',
    },
    {
      title: 'Debit Notes',
      value: debitNotes.length,
      icon: 'add-circle' as const,
      color: '#EF4444',
    },
    { title: 'Customers', value: customers.length, icon: 'people' as const, color: '#06B6D4' },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Clean Top Header ── */}
      <View style={[styles.topHeader, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.headerLeft}>
          <AvatarCircle name={companyName} size={44} />
          <View>
            <Text style={[styles.companyLabel, { color: '#94A3B8' }]}>Company</Text>
            <Text style={[styles.companyName, { color: theme.colors.onSurface }]} numberOfLines={1}>
              {companyName}
            </Text>
          </View>
        </View>
      </View>

      {/* ── Greeting Banner ── */}
      <View style={styles.greetBanner}>
        <Text style={styles.greetTitle}>Good day! 👋</Text>
        <Text style={styles.greetSub}>Here's your business at a glance</Text>
      </View>

      {/* ── Quick Actions ── */}
      <View style={styles.section}>
        <SectionHeader title="Quick Actions" />
        <View style={styles.actionsGrid}>
          {QUICK_ACTIONS.map((action, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.actionCard, { backgroundColor: theme.colors.surface }]}
              onPress={() => navigation.navigate(action.screen)}
              activeOpacity={0.75}
            >
              <IconBox
                icon={action.icon}
                iconColor={action.color}
                backgroundColor={action.bg}
                size={52}
                borderRadius={26}
                iconSize={26}
              />
              <Text style={[styles.actionLabel, { color: theme.colors.onSurface }]}>
                {action.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* ── Overview 2×3 Grid ── */}
      <View style={styles.section}>
        <SectionHeader title="Overview" />
        {[0, 1].map((row) => (
          <View key={row} style={styles.overviewRow}>
            {summaryData.slice(row * 3, row * 3 + 3).map((item, col) => (
              <View
                key={col}
                style={[styles.overviewCard, { backgroundColor: theme.colors.surface }]}
              >
                <IconBox
                  icon={item.icon}
                  iconColor={item.color}
                  backgroundColor={item.color + '18'}
                />
                <Text style={[styles.overviewValue, { color: theme.colors.onSurface }]}>
                  {item.value}
                </Text>
                <Text style={[styles.overviewTitle, { color: theme.colors.onSurfaceVariant }]}>
                  {item.title}
                </Text>
              </View>
            ))}
          </View>
        ))}
      </View>

      <View style={{ height: Spacing.xxxl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingTop: 52,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    ...Shadow.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  companyLabel: {
    fontSize: FontSize.xs,
    fontWeight: '500',
    marginBottom: 1,
  },
  companyName: {
    fontSize: FontSize.md,
    fontWeight: '700',
    maxWidth: 180,
  },
  greetBanner: {
    backgroundColor: '#0D9488',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
  },
  greetTitle: {
    fontSize: FontSize.xl,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 2,
  },
  greetSub: {
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.78)',
  },

  section: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
  },

  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  actionCard: {
    width: '47%',
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    alignItems: 'center',
    ...Shadow.sm,
  },
  actionLabel: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    textAlign: 'center',
  },

  overviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  overviewCard: {
    width: CARD_W,
    alignItems: 'center',
    borderRadius: BorderRadius.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.sm,
    ...Shadow.sm,
  },
  overviewValue: {
    fontSize: FontSize.xl,
    fontWeight: '800',
    marginBottom: 2,
  },
  overviewTitle: {
    fontSize: FontSize.xs,
    fontWeight: '500',
    textAlign: 'center',
  },
});
