import { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { Spacing, FontSize } from '../../constants';
import { useApp } from '../../context/AppContext';
import { LineItemTable } from '../../components/LineItemTable';
import { CalculationSummary } from '../../components/CalculationSummary';
import { DocumentActions } from '../../components/DocumentActions';
import { formatDate } from '../../utils';
import { printPdf, generateInvoicePdf, sharePdf } from '../../services/pdf';
import { invoicePdfHtml } from '../../pdf/templates';
import type { AppScreenProps } from '../../navigation/types';

export default function InvoiceDetailScreen({ route }: AppScreenProps<'InvoiceDetail'>) {
  const theme = useTheme();
  const { state } = useApp();
  const [busy, setBusy] = useState(false);
  const invoice = state.invoices.find((inv) => inv.id === route.params.invoiceId);

  if (!invoice) {
    return (
      <View style={[styles.container, styles.center, { backgroundColor: theme.colors.background }]}>
        <Text>Invoice not found</Text>
      </View>
    );
  }

  const handlePrint = async () => {
    try {
      setBusy(true);
      await printPdf(invoicePdfHtml(invoice, state.company));
    } catch {
      Alert.alert('Print Failed', 'Unable to print. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleShare = async () => {
    try {
      setBusy(true);
      const uri = await generateInvoicePdf(invoice, state.company);
      await sharePdf(uri);
    } catch {
      Alert.alert('Share Failed', 'Unable to share PDF. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleSavePdf = async () => {
    try {
      setBusy(true);
      const uri = await generateInvoicePdf(invoice, state.company);
      await sharePdf(uri);
    } catch {
      Alert.alert('PDF Failed', 'Unable to generate PDF. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Text style={styles.docNumber}>{invoice.invoiceNumber}</Text>
        <Text style={styles.docDate}>
          Date: {formatDate(invoice.invoiceDate)} | Due: {formatDate(invoice.dueDate)}
        </Text>
        <View style={[styles.statusBadge, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
          <Text style={styles.statusText}>{invoice.status.toUpperCase()}</Text>
        </View>
      </View>

      <DocumentActions
        actions={[
          { icon: 'print', label: busy ? '...' : 'Print', onPress: handlePrint },
          { icon: 'share', label: busy ? '...' : 'Share', onPress: handleShare },
          { icon: 'download', label: busy ? '...' : 'PDF', onPress: handleSavePdf },
        ]}
      />

      {invoice.customerName && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Bill To</Text>
          <Text style={[styles.customerName, { color: theme.colors.onSurface }]}>
            {invoice.customerName}
          </Text>
          {invoice.customerAddress ? (
            <Text style={[styles.detail, { color: theme.colors.onSurfaceVariant }]}>
              {invoice.customerAddress}
            </Text>
          ) : null}
          {invoice.customerGst ? (
            <Text style={[styles.detail, { color: theme.colors.onSurfaceVariant }]}>
              GST: {invoice.customerGst}
            </Text>
          ) : null}
        </View>
      )}

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Items</Text>
        <LineItemTable items={invoice.lineItems} />
      </View>

      <View style={styles.section}>
        <CalculationSummary lineItems={invoice.lineItems} />
      </View>

      {invoice.notes ? (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Notes</Text>
          <Text style={[styles.detail, { color: theme.colors.onSurfaceVariant }]}>
            {invoice.notes}
          </Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center' },
  header: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  docNumber: {
    fontSize: 22,
    fontWeight: '700',
    color: 'white',
    marginBottom: Spacing.xs,
  },
  docDate: {
    fontSize: FontSize.md,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: Spacing.md,
  },
  statusBadge: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
    borderRadius: 20,
  },
  statusText: {
    color: 'white',
    fontSize: FontSize.sm,
    fontWeight: '700',
    letterSpacing: 1,
  },
  section: {
    padding: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  customerName: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  detail: {
    fontSize: FontSize.md,
    marginBottom: 2,
  },
});
