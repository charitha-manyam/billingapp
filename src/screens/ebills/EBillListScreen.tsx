import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, useTheme, FAB } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, FontSize, BorderRadius, Shadow } from '../../constants';
import { useApp } from '../../context/AppContext';
import { formatDate } from '../../utils';
import type { AppScreenProps } from '../../navigation/types';
import type { EBill } from '../../types';

const STATUS_COLOR: Record<EBill['status'], string> = {
  pending: '#F59E0B',
  paid: '#10B981',
  overdue: '#EF4444',
};

export default function EBillListScreen({ navigation }: AppScreenProps<'EBillList'>) {
  const theme = useTheme();
  const { state } = useApp();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={state.eBills}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="receipt-outline" size={56} color={theme.colors.onSurfaceVariant} />
            <Text style={[styles.emptyTitle, { color: theme.colors.onSurface }]}>No E-Bills yet</Text>
            <Text style={[styles.emptyText, { color: theme.colors.onSurfaceVariant }]}>
              Tap + to add an incoming vendor bill
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: theme.colors.surface }]}
            onPress={() => navigation.navigate('EBillDetail', { eBillId: item.id })}
            activeOpacity={0.7}
          >
            <View style={styles.cardTop}>
              <View style={styles.cardLeft}>
                <Text style={[styles.billNumber, { color: theme.colors.onSurface }]}>
                  {item.billNumber}
                </Text>
                <Text style={[styles.vendor, { color: theme.colors.onSurfaceVariant }]}>
                  {item.vendorName}
                </Text>
              </View>
              <View style={styles.cardRight}>
                <Text style={[styles.amount, { color: theme.colors.onSurface }]}>
                  ₹{item.amount.toLocaleString('en-IN')}
                </Text>
                <View
                  style={[styles.badge, { backgroundColor: STATUS_COLOR[item.status] + '20' }]}
                >
                  <Text style={[styles.badgeText, { color: STATUS_COLOR[item.status] }]}>
                    {item.status.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.cardBottom}>
              <View style={styles.metaChip}>
                <Ionicons name="pricetag-outline" size={12} color={theme.colors.onSurfaceVariant} />
                <Text style={[styles.metaText, { color: theme.colors.onSurfaceVariant }]}>
                  {item.category}
                </Text>
              </View>
              {item.dueDate ? (
                <View style={styles.metaChip}>
                  <Ionicons name="time-outline" size={12} color={theme.colors.onSurfaceVariant} />
                  <Text style={[styles.metaText, { color: theme.colors.onSurfaceVariant }]}>
                    Due {formatDate(item.dueDate)}
                  </Text>
                </View>
              ) : null}
            </View>
          </TouchableOpacity>
        )}
      />
      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: '#0D9488' }]}
        color="#fff"
        onPress={() => navigation.navigate('AddEBill')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: Spacing.lg, paddingBottom: 100 },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
    gap: Spacing.sm,
  },
  emptyTitle: { fontSize: FontSize.lg, fontWeight: '700' },
  emptyText: { fontSize: FontSize.md },
  card: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    ...Shadow.sm,
  },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: Spacing.sm },
  cardLeft: { flex: 1, gap: 2 },
  billNumber: { fontSize: FontSize.md, fontWeight: '700' },
  vendor: { fontSize: FontSize.sm },
  cardRight: { alignItems: 'flex-end', gap: Spacing.xs },
  amount: { fontSize: FontSize.lg, fontWeight: '800' },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.round,
  },
  badgeText: { fontSize: FontSize.xs, fontWeight: '700', letterSpacing: 0.5 },
  cardBottom: { flexDirection: 'row', gap: Spacing.md },
  metaChip: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: FontSize.xs },
  fab: { position: 'absolute', right: Spacing.xl, bottom: Spacing.xl },
});
