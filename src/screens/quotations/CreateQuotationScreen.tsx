import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button, useTheme, Menu } from 'react-native-paper';
import { Spacing, FontSize, BorderRadius, Shadow } from '../../constants';
import { useApp } from '../../context/AppContext';
import type { LineItem, Quotation } from '../../types';
import { LineItemInput } from '../../components/LineItemInput';
import { CalculationSummary } from '../../components/CalculationSummary';
import type { AppScreenProps } from '../../navigation/types';

function nextQuotationNumber(existing: Quotation[]): string {
  const max = existing.reduce((m, q) => {
    const n = parseInt(q.quotationNumber.replace(/\D/g, ''), 10);
    return isNaN(n) ? m : Math.max(m, n);
  }, 0);
  return `QT-${String(max + 1).padStart(3, '0')}`;
}

export default function CreateQuotationScreen({ navigation }: AppScreenProps<'CreateQuotation'>) {
  const theme = useTheme();
  const { state, dispatch } = useApp();
  const { customers, quotations } = state;
  const upcomingNumber = nextQuotationNumber(quotations);

  const [customerId, setCustomerId] = useState('');
  const [customerMenu, setCustomerMenu] = useState(false);
  const [notes, setNotes] = useState('');
  const [validUntil, setValidUntil] = useState('');
  const [lineItems, setLineItems] = useState<LineItem[]>([
    {
      id: '1',
      itemName: '',
      description: '',
      quantity: 1,
      unitPrice: 0,
      gstPercentage: 18,
      discountPercentage: 0,
    },
  ]);

  const selectedCustomer = customers.find((c) => c.id === customerId);

  const addLineItem = () => {
    setLineItems([
      ...lineItems,
      {
        id: Date.now().toString(),
        itemName: '',
        description: '',
        quantity: 1,
        unitPrice: 0,
        gstPercentage: 18,
        discountPercentage: 0,
      },
    ]);
  };

  const updateLineItem = (index: number, field: keyof LineItem, value: string | number) => {
    const updated = lineItems.map((item, i) => (i === index ? { ...item, [field]: value } : item));
    setLineItems(updated);
  };

  const removeLineItem = (index: number) => {
    setLineItems(lineItems.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    const quotation: Quotation = {
      id: Date.now().toString(),
      quotationNumber: upcomingNumber,
      date: new Date().toISOString(),
      validUntil: validUntil || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      customerId: customerId || 'walk-in',
      customerName: selectedCustomer?.customerName || 'Walk-in Customer',
      customerGst: selectedCustomer?.gstNumber || '',
      customerAddress: selectedCustomer?.address || '',
      lineItems: lineItems.filter((li) => li.itemName.trim()),
      notes,
      status: 'draft',
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_QUOTATION', payload: quotation });
    navigation.goBack();
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        {/* Quotation ID badge */}
        <View style={styles.idBadge}>
          <View>
            <Text style={styles.idLabel}>QUOTATION NO.</Text>
            <Text style={styles.idValue}>{upcomingNumber}</Text>
          </View>
          <View style={styles.idIcon}>
            <Text style={styles.idIconText}>#</Text>
          </View>
        </View>

        <Menu
          visible={customerMenu}
          onDismiss={() => setCustomerMenu(false)}
          anchor={
            <Button
              mode="outlined"
              onPress={() => setCustomerMenu(true)}
              style={styles.customerBtn}
            >
              {selectedCustomer ? selectedCustomer.customerName : 'Select Customer (Optional)'}
            </Button>
          }
        >
          <Menu.Item
            onPress={() => {
              setCustomerId('');
              setCustomerMenu(false);
            }}
            title="Walk-in Customer"
          />
          {customers.map((c) => (
            <Menu.Item
              key={c.id}
              onPress={() => {
                setCustomerId(c.id);
                setCustomerMenu(false);
              }}
              title={c.customerName}
            />
          ))}
        </Menu>

        {selectedCustomer && (
          <View style={[styles.selectedCustomer, { backgroundColor: theme.colors.surfaceVariant }]}>
            <Text style={[styles.customerInfo, { color: theme.colors.onSurface }]}>
              {selectedCustomer.customerName}
            </Text>
            <Text style={[styles.customerInfo, { color: theme.colors.onSurfaceVariant }]}>
              {selectedCustomer.address}
            </Text>
            <Text style={[styles.customerInfo, { color: theme.colors.onSurfaceVariant }]}>
              GST: {selectedCustomer.gstNumber}
            </Text>
          </View>
        )}

        <TextInput
          label="Valid Until (Date)"
          value={validUntil}
          onChangeText={setValidUntil}
          mode="outlined"
          placeholder="YYYY-MM-DD"
          style={styles.input}
        />

        <Text style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>Line Items</Text>

        {lineItems.map((item, index) => (
          <LineItemInput
            key={item.id}
            item={item}
            index={index}
            onChange={updateLineItem}
            onRemove={removeLineItem}
          />
        ))}

        <Button mode="text" onPress={addLineItem} icon="plus" style={styles.addItemBtn}>
          Add Item
        </Button>

        <CalculationSummary lineItems={lineItems} />

        <TextInput
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          mode="outlined"
          multiline
          numberOfLines={3}
          style={[styles.input, styles.notesInput]}
        />

        <Button mode="contained" onPress={handleSave} style={styles.saveBtn}>
          Create Quotation
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Spacing.lg },

  idBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0F172A',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  idLabel: {
    fontSize: FontSize.xs,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  idValue: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  idIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  idIconText: {
    fontSize: FontSize.xxl,
    fontWeight: '900',
    color: '#64748B',
  },
  customerBtn: { marginBottom: Spacing.md, alignSelf: 'flex-start' },
  selectedCustomer: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  customerInfo: { fontSize: FontSize.md, marginBottom: 2 },
  input: { marginBottom: Spacing.md },
  sectionTitle: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    marginBottom: Spacing.md,
    marginTop: Spacing.md,
  },
  addItemBtn: { marginBottom: Spacing.lg },
  notesInput: { marginTop: Spacing.lg },
  saveBtn: {
    marginTop: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xxxl,
  },
});
