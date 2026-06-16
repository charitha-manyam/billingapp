import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button, useTheme, Menu } from 'react-native-paper';
import { Spacing, FontSize, BorderRadius } from '../../constants';
import { useApp } from '../../context/AppContext';
import type { CreditNote } from '../../types';
import { generateDocumentNumber } from '../../utils';
import type { AppScreenProps } from '../../navigation/types';

export default function CreateCreditNoteScreen({ navigation }: AppScreenProps<'CreateCreditNote'>) {
  const theme = useTheme();
  const { state, dispatch } = useApp();
  const { customers, creditNotes } = state;

  const [customerId, setCustomerId] = useState('');
  const [customerMenu, setCustomerMenu] = useState(false);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [reason, setReason] = useState('');
  const [amount, setAmount] = useState('');

  const selectedCustomer = customers.find((c) => c.id === customerId);

  const handleSave = () => {
    const note: CreditNote = {
      id: Date.now().toString(),
      creditNoteNumber: generateDocumentNumber('CN', creditNotes.length),
      customerId: customerId || 'walk-in',
      customerName: selectedCustomer?.customerName || 'Walk-in Customer',
      date: date || new Date().toISOString(),
      reason,
      amount: Number(amount) || 0,
      status: 'issued',
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_CREDIT_NOTE', payload: note });
    navigation.goBack();
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        <Menu
          visible={customerMenu}
          onDismiss={() => setCustomerMenu(false)}
          anchor={
            <Button
              mode="outlined"
              onPress={() => setCustomerMenu(true)}
              style={styles.customerBtn}
            >
              {selectedCustomer ? selectedCustomer.customerName : 'Select Customer'}
            </Button>
          }
        >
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
          Create Credit Note
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: Spacing.lg },
  customerBtn: { marginBottom: Spacing.md, alignSelf: 'flex-start' },
  input: { marginBottom: Spacing.md },
  saveBtn: {
    marginTop: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xxxl,
  },
});
