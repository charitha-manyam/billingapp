import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button, useTheme } from 'react-native-paper';
import { Spacing, FontSize, BorderRadius } from '../../constants';
import { useApp } from '../../context/AppContext';
import type { LineItem, Purchase } from '../../types';
import { LineItemInput } from '../../components/LineItemInput';
import { CalculationSummary } from '../../components/CalculationSummary';
import { generateDocumentNumber } from '../../utils';
import type { AppScreenProps } from '../../navigation/types';

export default function CreatePurchaseScreen({ navigation }: AppScreenProps<'CreatePurchase'>) {
  const theme = useTheme();
  const { state, dispatch } = useApp();

  const [vendorName, setVendorName] = useState('');
  const [vendorGst, setVendorGst] = useState('');
  const [billNumber, setBillNumber] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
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
    setLineItems(lineItems.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
  };

  const removeLineItem = (index: number) => {
    setLineItems(lineItems.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    const purchase: Purchase = {
      id: Date.now().toString(),
      vendorName: vendorName || 'Unknown Vendor',
      vendorGstNumber: vendorGst,
      billNumber: billNumber || generateDocumentNumber('BILL', state.purchases.length),
      date: date || new Date().toISOString(),
      lineItems: lineItems.filter((li) => li.itemName.trim()),
      notes,
      status: 'completed',
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_PURCHASE', payload: purchase });
    navigation.goBack();
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        <TextInput
          label="Vendor Name"
          value={vendorName}
          onChangeText={setVendorName}
          mode="outlined"
          style={styles.input}
        />
        <TextInput
          label="Vendor GST Number"
          value={vendorGst}
          onChangeText={setVendorGst}
          mode="outlined"
          style={styles.input}
        />
        <TextInput
          label="Bill Number"
          value={billNumber}
          onChangeText={setBillNumber}
          mode="outlined"
          style={styles.input}
        />
        <TextInput
          label="Date"
          value={date}
          onChangeText={setDate}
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
          style={[styles.input, { marginTop: Spacing.lg }]}
        />

        <Button mode="contained" onPress={handleSave} style={styles.saveBtn}>
          Save Purchase
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Spacing.lg },
  input: { marginBottom: Spacing.md },
  sectionTitle: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    marginBottom: Spacing.md,
    marginTop: Spacing.md,
  },
  addItemBtn: { marginBottom: Spacing.lg },
  saveBtn: {
    marginTop: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xxxl,
  },
});
