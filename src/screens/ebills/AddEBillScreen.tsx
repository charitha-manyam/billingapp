import { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, TextInput, Button, useTheme } from 'react-native-paper';
import { Spacing, FontSize, BorderRadius } from '../../constants';
import { useApp } from '../../context/AppContext';
import type { EBill } from '../../types';
import type { AppScreenProps } from '../../navigation/types';

const CATEGORIES = ['Electricity', 'Internet', 'Phone', 'Water', 'Rent', 'Tax', 'Other'];

export default function AddEBillScreen({ navigation }: AppScreenProps<'AddEBill'>) {
  const theme = useTheme();
  const { dispatch } = useApp();

  const [vendorName, setVendorName] = useState('');
  const [vendorGst, setVendorGst] = useState('');
  const [billNumber, setBillNumber] = useState('');
  const [billDate, setBillDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Electricity');
  const [notes, setNotes] = useState('');

  const isValid = vendorName.trim() && billNumber.trim() && amount && parseFloat(amount) > 0;

  const handleSave = () => {
    if (!isValid) return;

    const eBill: EBill = {
      id: Date.now().toString(),
      vendorName: vendorName.trim(),
      vendorGst: vendorGst.trim() || undefined,
      billNumber: billNumber.trim(),
      billDate,
      dueDate: dueDate.trim() || undefined,
      amount: parseFloat(amount),
      category,
      notes: notes.trim() || undefined,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_EBILL', payload: eBill });
    navigation.goBack();
  };

  const inputTheme = { colors: { primary: '#0D9488' } };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <TextInput
        label="Vendor / Provider Name *"
        value={vendorName}
        onChangeText={setVendorName}
        mode="outlined"
        theme={inputTheme}
        style={styles.input}
      />
      <TextInput
        label="Vendor GST Number"
        value={vendorGst}
        onChangeText={setVendorGst}
        mode="outlined"
        theme={inputTheme}
        autoCapitalize="characters"
        style={styles.input}
      />
      <TextInput
        label="Bill Number *"
        value={billNumber}
        onChangeText={setBillNumber}
        mode="outlined"
        theme={inputTheme}
        style={styles.input}
      />
      <View style={styles.row}>
        <TextInput
          label="Bill Date *"
          value={billDate}
          onChangeText={setBillDate}
          mode="outlined"
          theme={inputTheme}
          style={[styles.input, styles.half]}
          placeholder="YYYY-MM-DD"
        />
        <TextInput
          label="Due Date"
          value={dueDate}
          onChangeText={setDueDate}
          mode="outlined"
          theme={inputTheme}
          style={[styles.input, styles.half]}
          placeholder="YYYY-MM-DD"
        />
      </View>
      <TextInput
        label="Amount (₹) *"
        value={amount}
        onChangeText={setAmount}
        mode="outlined"
        keyboardType="numeric"
        theme={inputTheme}
        style={styles.input}
        left={<TextInput.Affix text="₹" />}
      />

      <Text style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>Category</Text>
      <View style={styles.catGrid}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.catChip,
              {
                backgroundColor: category === cat ? '#0D9488' : theme.colors.surface,
                borderColor: category === cat ? '#0D9488' : '#E2E8F0',
              },
            ]}
            onPress={() => setCategory(cat)}
            activeOpacity={0.75}
          >
            <Text
              style={[
                styles.catText,
                { color: category === cat ? '#fff' : theme.colors.onSurfaceVariant },
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        label="Notes"
        value={notes}
        onChangeText={setNotes}
        mode="outlined"
        theme={inputTheme}
        multiline
        numberOfLines={3}
        style={styles.input}
      />

      <Button
        mode="contained"
        onPress={handleSave}
        disabled={!isValid}
        buttonColor="#0D9488"
        style={styles.saveBtn}
        contentStyle={styles.saveBtnContent}
      >
        Save E-Bill
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Spacing.lg, paddingBottom: Spacing.xxxl },
  row: { flexDirection: 'row', gap: Spacing.md },
  half: { flex: 1 },
  input: { marginBottom: Spacing.md, backgroundColor: '#fff' },
  label: { fontSize: FontSize.sm, fontWeight: '600', marginBottom: Spacing.sm },
  catGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  catChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    borderWidth: 1.5,
  },
  catText: { fontSize: FontSize.sm, fontWeight: '600' },
  saveBtn: { marginTop: Spacing.md, borderRadius: BorderRadius.lg },
  saveBtnContent: { paddingVertical: 6 },
});
