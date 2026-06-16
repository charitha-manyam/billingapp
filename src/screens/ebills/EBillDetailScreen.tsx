import { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, FontSize, BorderRadius, Shadow } from '../../constants';
import { useApp } from '../../context/AppContext';
import { formatDate } from '../../utils';
import type { AppScreenProps } from '../../navigation/types';
import type { EBill } from '../../types';

type PayMethod = NonNullable<EBill['paymentMethod']>;

const PAYMENT_METHODS: { key: PayMethod; label: string; icon: string }[] = [
  { key: 'cash', label: 'Cash', icon: 'cash-outline' },
  { key: 'upi', label: 'UPI', icon: 'phone-portrait-outline' },
  { key: 'bank_transfer', label: 'Bank Transfer', icon: 'business-outline' },
  { key: 'cheque', label: 'Cheque', icon: 'document-outline' },
];

const STATUS_COLOR: Record<EBill['status'], string> = {
  pending: '#F59E0B',
  paid: '#10B981',
  overdue: '#EF4444',
};

export default function EBillDetailScreen({ route }: AppScreenProps<'EBillDetail'>) {
  const theme = useTheme();
  const { state, dispatch } = useApp();
  const bill = state.eBills.find((b) => b.id === route.params.eBillId);

  const [paymentMethod, setPaymentMethod] = useState<PayMethod>('upi');
  const [showPayForm, setShowPayForm] = useState(false);

  if (!bill) {
    return (
      <View style={[styles.container, styles.center, { backgroundColor: theme.colors.background }]}>
        <Text>Bill not found</Text>
      </View>
    );
  }

  const handleMarkPaid = () => {
    dispatch({
      type: 'UPDATE_EBILL',
      payload: {
        ...bill,
        status: 'paid',
        paymentMethod,
        paymentDate: new Date().toISOString().split('T')[0],
      },
    });
    setShowPayForm(false);
  };

  const statusColor = STATUS_COLOR[bill.status];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: '#0D9488' }]}>
        <Text style={styles.billNum}>{bill.billNumber}</Text>
        <Text style={styles.vendorName}>{bill.vendorName}</Text>
        <Text style={styles.amount}>₹{bill.amount.toLocaleString('en-IN')}</Text>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + '30' }]}>
          <Text style={[styles.statusText, { color: '#fff' }]}>{bill.status.toUpperCase()}</Text>
        </View>
      </View>

      {/* Details Card */}
      <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <DetailRow
          icon="calendar-outline"
          label="Bill Date"
          value={formatDate(bill.billDate)}
          theme={theme}
        />
        {bill.dueDate ? (
          <DetailRow
            icon="time-outline"
            label="Due Date"
            value={formatDate(bill.dueDate)}
            theme={theme}
          />
        ) : null}
        <DetailRow
          icon="pricetag-outline"
          label="Category"
          value={bill.category}
          theme={theme}
        />
        {bill.vendorGst ? (
          <DetailRow
            icon="card-outline"
            label="Vendor GST"
            value={bill.vendorGst}
            theme={theme}
          />
        ) : null}
        {bill.notes ? (
          <DetailRow
            icon="document-text-outline"
            label="Notes"
            value={bill.notes}
            theme={theme}
          />
        ) : null}

        {bill.status === 'paid' && bill.paymentDate ? (
          <>
            <View style={styles.divider} />
            <DetailRow
              icon="checkmark-circle-outline"
              label="Paid On"
              value={formatDate(bill.paymentDate)}
              theme={theme}
            />
            {bill.paymentMethod ? (
              <DetailRow
                icon="wallet-outline"
                label="Payment Method"
                value={bill.paymentMethod.replace('_', ' ').toUpperCase()}
                theme={theme}
              />
            ) : null}
          </>
        ) : null}
      </View>

      {/* Pay Section */}
      {bill.status !== 'paid' ? (
        <View style={[styles.card, { backgroundColor: theme.colors.surface }]}>
          {!showPayForm ? (
            <TouchableOpacity
              style={styles.payBtn}
              onPress={() => setShowPayForm(true)}
              activeOpacity={0.8}
            >
              <Ionicons name="checkmark-circle" size={22} color="#fff" />
              <Text style={styles.payBtnText}>Mark as Paid</Text>
            </TouchableOpacity>
          ) : (
            <>
              <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
                Select Payment Method
              </Text>
              <View style={styles.methodGrid}>
                {PAYMENT_METHODS.map((m) => (
                  <TouchableOpacity
                    key={m.key}
                    style={[
                      styles.methodChip,
                      {
                        backgroundColor:
                          paymentMethod === m.key ? '#0D9488' : theme.colors.background,
                        borderColor: paymentMethod === m.key ? '#0D9488' : '#E2E8F0',
                      },
                    ]}
                    onPress={() => setPaymentMethod(m.key)}
                    activeOpacity={0.75}
                  >
                    <Ionicons
                      name={m.icon as keyof typeof Ionicons.glyphMap}
                      size={18}
                      color={paymentMethod === m.key ? '#fff' : theme.colors.onSurfaceVariant}
                    />
                    <Text
                      style={[
                        styles.methodLabel,
                        { color: paymentMethod === m.key ? '#fff' : theme.colors.onSurface },
                      ]}
                    >
                      {m.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity
                style={styles.confirmBtn}
                onPress={handleMarkPaid}
                activeOpacity={0.8}
              >
                <Text style={styles.confirmText}>Confirm Payment</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowPayForm(false)} style={styles.cancelBtn}>
                <Text style={[styles.cancelText, { color: theme.colors.onSurfaceVariant }]}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      ) : null}

      <View style={{ height: Spacing.xxxl }} />
    </ScrollView>
  );
}

function DetailRow({
  icon,
  label,
  value,
  theme,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  theme: ReturnType<typeof useTheme>;
}) {
  return (
    <View style={styles.detailRow}>
      <Ionicons name={icon} size={18} color={theme.colors.onSurfaceVariant} />
      <View style={styles.detailContent}>
        <Text style={[styles.detailLabel, { color: theme.colors.onSurfaceVariant }]}>{label}</Text>
        <Text style={[styles.detailValue, { color: theme.colors.onSurface }]}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center' },

  header: {
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.xl,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  billNum: { fontSize: FontSize.sm, color: 'rgba(255,255,255,0.7)' },
  vendorName: { fontSize: FontSize.xl, fontWeight: '700', color: '#fff', textAlign: 'center' },
  amount: { fontSize: 36, fontWeight: '800', color: '#fff', marginTop: Spacing.xs },
  statusBadge: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.round,
    marginTop: Spacing.xs,
  },
  statusText: { fontSize: FontSize.sm, fontWeight: '700', letterSpacing: 1 },

  card: {
    margin: Spacing.lg,
    marginBottom: 0,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    ...Shadow.sm,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  detailContent: { flex: 1 },
  detailLabel: { fontSize: FontSize.xs, marginBottom: 1 },
  detailValue: { fontSize: FontSize.md, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#E2E8F0', marginVertical: Spacing.md },

  sectionTitle: { fontSize: FontSize.md, fontWeight: '700', marginBottom: Spacing.md },
  payBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: '#0D9488',
    borderRadius: BorderRadius.lg,
    paddingVertical: 14,
  },
  payBtnText: { color: '#fff', fontSize: FontSize.lg, fontWeight: '700' },

  methodGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.lg },
  methodChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
  },
  methodLabel: { fontSize: FontSize.sm, fontWeight: '600' },

  confirmBtn: {
    backgroundColor: '#0D9488',
    borderRadius: BorderRadius.lg,
    paddingVertical: 13,
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  confirmText: { color: '#fff', fontSize: FontSize.md, fontWeight: '700' },
  cancelBtn: { alignItems: 'center', paddingVertical: Spacing.sm },
  cancelText: { fontSize: FontSize.md },
});
