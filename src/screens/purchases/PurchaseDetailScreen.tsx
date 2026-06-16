import { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { Spacing, FontSize, BorderRadius, Shadow } from '../../constants';
import { useApp } from '../../context/AppContext';
import { LineItemTable } from '../../components/LineItemTable';
import { CalculationSummary } from '../../components/CalculationSummary';
import { DocumentActions } from '../../components/DocumentActions';
import { formatDate } from '../../utils';
import type { AppScreenProps } from '../../navigation/types';
import type { Purchase } from '../../types';

type PayMethod = NonNullable<Purchase['paymentMethod']>;

const PAYMENT_METHODS: { key: PayMethod; label: string; icon: string }[] = [
  { key: 'cash', label: 'Cash', icon: 'cash-outline' },
  { key: 'upi', label: 'UPI', icon: 'phone-portrait-outline' },
  { key: 'bank_transfer', label: 'Bank Transfer', icon: 'business-outline' },
  { key: 'cheque', label: 'Cheque', icon: 'document-outline' },
  { key: 'other', label: 'Other', icon: 'ellipsis-horizontal-outline' },
];

const STATUS_BG: Record<Purchase['status'], string> = {
  draft: 'rgba(255,255,255,0.2)',
  completed: 'rgba(255,255,255,0.2)',
  paid: 'rgba(16,185,129,0.3)',
};

export default function PurchaseDetailScreen({ route }: AppScreenProps<'PurchaseDetail'>) {
  const theme = useTheme();
  const { state, dispatch } = useApp();
  const purchase = state.purchases.find((p) => p.id === route.params.purchaseId);

  const [paymentMethod, setPaymentMethod] = useState<PayMethod>('upi');
  const [showPayForm, setShowPayForm] = useState(false);

  if (!purchase) {
    return (
      <View style={[styles.container, styles.center, { backgroundColor: theme.colors.background }]}>
        <Text>Purchase not found</Text>
      </View>
    );
  }

  const handleMarkPaid = () => {
    dispatch({
      type: 'UPDATE_PURCHASE',
      payload: {
        ...purchase,
        status: 'paid',
        paymentMethod,
        paymentDate: new Date().toISOString().split('T')[0],
      },
    });
    setShowPayForm(false);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.secondary }]}>
        <Text style={styles.docNumber}>{purchase.billNumber}</Text>
        <Text style={styles.docDate}>Date: {formatDate(purchase.date)}</Text>
        <View style={[styles.statusBadge, { backgroundColor: STATUS_BG[purchase.status] }]}>
          <Text style={styles.statusText}>{purchase.status.toUpperCase()}</Text>
        </View>
      </View>

      <DocumentActions
        actions={[
          { icon: 'print', label: 'Print', onPress: () => {} },
          { icon: 'share', label: 'Share', onPress: () => {} },
          { icon: 'download', label: 'PDF', onPress: () => {} },
        ]}
      />

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Vendor</Text>
        <Text style={[styles.value, { color: theme.colors.onSurface }]}>{purchase.vendorName}</Text>
        {purchase.vendorGstNumber ? (
          <Text style={[styles.detail, { color: theme.colors.onSurfaceVariant }]}>
            GST: {purchase.vendorGstNumber}
          </Text>
        ) : null}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Items</Text>
        <LineItemTable items={purchase.lineItems} />
      </View>

      <View style={styles.section}>
        <CalculationSummary lineItems={purchase.lineItems} />
      </View>

      {purchase.notes ? (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Notes</Text>
          <Text style={[styles.detail, { color: theme.colors.onSurfaceVariant }]}>
            {purchase.notes}
          </Text>
        </View>
      ) : null}

      {/* Payment Info (when already paid) */}
      {purchase.status === 'paid' && purchase.paymentDate ? (
        <View style={[styles.payInfoCard, { backgroundColor: '#ECFDF5' }]}>
          <View style={styles.payInfoRow}>
            <Ionicons name="checkmark-circle" size={22} color="#10B981" />
            <Text style={styles.payInfoTitle}>Payment Recorded</Text>
          </View>
          <Text style={styles.payInfoDetail}>
            Paid on {formatDate(purchase.paymentDate)}
            {purchase.paymentMethod
              ? ` via ${purchase.paymentMethod.replace('_', ' ').toUpperCase()}`
              : ''}
          </Text>
        </View>
      ) : null}

      {/* Mark as Paid Section */}
      {purchase.status !== 'paid' ? (
        <View style={[styles.paySection, { backgroundColor: theme.colors.surface }]}>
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
                      size={16}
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

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center' },
  header: { padding: Spacing.xl, alignItems: 'center' },
  docNumber: { fontSize: 22, fontWeight: '700', color: 'white', marginBottom: Spacing.xs },
  docDate: { fontSize: FontSize.md, color: 'rgba(255,255,255,0.8)', marginBottom: Spacing.md },
  statusBadge: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.xs, borderRadius: 20 },
  statusText: { color: 'white', fontSize: FontSize.sm, fontWeight: '700', letterSpacing: 1 },
  section: { padding: Spacing.lg },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: '700', marginBottom: Spacing.md },
  value: { fontSize: FontSize.lg, fontWeight: '600', marginBottom: Spacing.xs },
  detail: { fontSize: FontSize.md },

  payInfoCard: {
    margin: Spacing.lg,
    marginTop: 0,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
  },
  payInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  payInfoTitle: { fontSize: FontSize.md, fontWeight: '700', color: '#10B981' },
  payInfoDetail: { fontSize: FontSize.sm, color: '#065F46' },

  paySection: {
    margin: Spacing.lg,
    marginTop: 0,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    ...Shadow.sm,
  },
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
