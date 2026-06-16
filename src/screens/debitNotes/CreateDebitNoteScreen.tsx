import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button, useTheme } from 'react-native-paper';
import { Spacing, FontSize, BorderRadius } from '../../constants';
import { useApp } from '../../context/AppContext';
import type { DebitNote } from '../../types';
import { generateDocumentNumber } from '../../utils';
import type { AppScreenProps } from '../../navigation/types';

export default function CreateDebitNoteScreen({ navigation }: AppScreenProps<'CreateDebitNote'>) {
  const theme = useTheme();
  const { state, dispatch } = useApp();

  const [vendorName, setVendorName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [reason, setReason] = useState('');
  const [amount, setAmount] = useState('');

  const handleSave = () => {
    const note: DebitNote = {
      id: Date.now().toString(),
      debitNoteNumber: generateDocumentNumber('DN', state.debitNotes.length),
      vendorName: vendorName || 'Unknown Vendor',
      date: date || new Date().toISOString(),
      reason,
      amount: Number(amount) || 0,
      status: 'issued',
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_DEBIT_NOTE', payload: note });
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
          label="Date"
          value={date}
          onChangeText={setDate}
          mode="outlined"
          placeholder="YYYY-MM-DD"
          style={styles.input}
        />
        <TextInput
          label="Reason"
          value={reason}
          onChangeText={setReason}
          mode="outlined"
          multiline
          numberOfLines={3}
          style={styles.input}
        />
        <TextInput
          label="Amount"
          value={amount}
          onChangeText={setAmount}
          mode="outlined"
          keyboardType="numeric"
          style={styles.input}
        />

        <Button mode="contained" onPress={handleSave} style={styles.saveBtn}>
          Create Debit Note
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Spacing.lg },
  input: { marginBottom: Spacing.md },
  saveBtn: {
    marginTop: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xxxl,
  },
});
