import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useMemo,
  useEffect,
} from 'react';
import type {
  Company,
  Customer,
  Quotation,
  Invoice,
  Purchase,
  CreditNote,
  DebitNote,
  EBill,
} from '../types';
import { saveData, loadData, clearAll, KEYS } from '../services/storage';

interface AppState {
  isAuthenticated: boolean;
  isDarkMode: boolean;
  user: { name: string; email: string; phone: string } | null;
  company: Company | null;
  customers: Customer[];
  quotations: Quotation[];
  invoices: Invoice[];
  purchases: Purchase[];
  creditNotes: CreditNote[];
  debitNotes: DebitNote[];
  eBills: EBill[];
  isLoading: boolean;
}

type Action =
  | { type: 'SET_AUTH'; payload: boolean }
  | { type: 'SET_USER'; payload: AppState['user'] }
  | { type: 'SET_COMPANY'; payload: Company }
  | { type: 'SET_CUSTOMERS'; payload: Customer[] }
  | { type: 'ADD_CUSTOMER'; payload: Customer }
  | { type: 'UPDATE_CUSTOMER'; payload: Customer }
  | { type: 'DELETE_CUSTOMER'; payload: string }
  | { type: 'SET_QUOTATIONS'; payload: Quotation[] }
  | { type: 'ADD_QUOTATION'; payload: Quotation }
  | { type: 'UPDATE_QUOTATION'; payload: Quotation }
  | { type: 'SET_INVOICES'; payload: Invoice[] }
  | { type: 'ADD_INVOICE'; payload: Invoice }
  | { type: 'UPDATE_INVOICE'; payload: Invoice }
  | { type: 'SET_PURCHASES'; payload: Purchase[] }
  | { type: 'ADD_PURCHASE'; payload: Purchase }
  | { type: 'UPDATE_PURCHASE'; payload: Purchase }
  | { type: 'SET_CREDIT_NOTES'; payload: CreditNote[] }
  | { type: 'ADD_CREDIT_NOTE'; payload: CreditNote }
  | { type: 'UPDATE_CREDIT_NOTE'; payload: CreditNote }
  | { type: 'SET_DEBIT_NOTES'; payload: DebitNote[] }
  | { type: 'ADD_DEBIT_NOTE'; payload: DebitNote }
  | { type: 'UPDATE_DEBIT_NOTE'; payload: DebitNote }
  | { type: 'SET_EBILLS'; payload: EBill[] }
  | { type: 'ADD_EBILL'; payload: EBill }
  | { type: 'UPDATE_EBILL'; payload: EBill }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'LOGOUT' }
  | { type: 'LOAD_PERSISTED_STATE'; payload: Partial<AppState> };

const initialState: AppState = {
  isAuthenticated: false,
  isDarkMode: false,
  user: null,
  company: null,
  customers: [],
  quotations: [],
  invoices: [],
  purchases: [],
  creditNotes: [],
  debitNotes: [],
  eBills: [],
  isLoading: true,
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'LOAD_PERSISTED_STATE':
      return { ...state, ...action.payload, isLoading: false };
    case 'SET_AUTH':
      return { ...state, isAuthenticated: action.payload };
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_COMPANY':
      return { ...state, company: action.payload };
    case 'SET_CUSTOMERS':
      return { ...state, customers: action.payload };
    case 'ADD_CUSTOMER':
      return { ...state, customers: [action.payload, ...state.customers] };
    case 'UPDATE_CUSTOMER':
      return {
        ...state,
        customers: state.customers.map((c) => (c.id === action.payload.id ? action.payload : c)),
      };
    case 'DELETE_CUSTOMER':
      return {
        ...state,
        customers: state.customers.filter((c) => c.id !== action.payload),
      };
    case 'SET_QUOTATIONS':
      return { ...state, quotations: action.payload };
    case 'ADD_QUOTATION':
      return { ...state, quotations: [action.payload, ...state.quotations] };
    case 'UPDATE_QUOTATION':
      return {
        ...state,
        quotations: state.quotations.map((q) => (q.id === action.payload.id ? action.payload : q)),
      };
    case 'SET_INVOICES':
      return { ...state, invoices: action.payload };
    case 'ADD_INVOICE':
      return { ...state, invoices: [action.payload, ...state.invoices] };
    case 'UPDATE_INVOICE':
      return {
        ...state,
        invoices: state.invoices.map((inv) =>
          inv.id === action.payload.id ? action.payload : inv
        ),
      };
    case 'SET_PURCHASES':
      return { ...state, purchases: action.payload };
    case 'ADD_PURCHASE':
      return { ...state, purchases: [action.payload, ...state.purchases] };
    case 'UPDATE_PURCHASE':
      return {
        ...state,
        purchases: state.purchases.map((p) => (p.id === action.payload.id ? action.payload : p)),
      };
    case 'SET_CREDIT_NOTES':
      return { ...state, creditNotes: action.payload };
    case 'ADD_CREDIT_NOTE':
      return { ...state, creditNotes: [action.payload, ...state.creditNotes] };
    case 'UPDATE_CREDIT_NOTE':
      return {
        ...state,
        creditNotes: state.creditNotes.map((cn) =>
          cn.id === action.payload.id ? action.payload : cn
        ),
      };
    case 'SET_DEBIT_NOTES':
      return { ...state, debitNotes: action.payload };
    case 'ADD_DEBIT_NOTE':
      return { ...state, debitNotes: [action.payload, ...state.debitNotes] };
    case 'UPDATE_DEBIT_NOTE':
      return {
        ...state,
        debitNotes: state.debitNotes.map((dn) =>
          dn.id === action.payload.id ? action.payload : dn
        ),
      };
    case 'SET_EBILLS':
      return { ...state, eBills: action.payload };
    case 'ADD_EBILL':
      return { ...state, eBills: [action.payload, ...state.eBills] };
    case 'UPDATE_EBILL':
      return {
        ...state,
        eBills: state.eBills.map((b) => (b.id === action.payload.id ? action.payload : b)),
      };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'TOGGLE_DARK_MODE':
      return { ...state, isDarkMode: !state.isDarkMode };
    case 'LOGOUT':
      return { ...initialState, isLoading: false, isDarkMode: state.isDarkMode };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  login: (phone: string) => Promise<void>;
  logout: () => void;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // ── Load all persisted data on first mount ──
  useEffect(() => {
    async function hydrate() {
      const [
        user,
        company,
        customers,
        quotations,
        invoices,
        purchases,
        creditNotes,
        debitNotes,
        eBills,
        isDarkMode,
      ] = await Promise.all([
        loadData<AppState['user']>(KEYS.USER),
        loadData<Company>(KEYS.COMPANY),
        loadData<Customer[]>(KEYS.CUSTOMERS),
        loadData<Quotation[]>(KEYS.QUOTATIONS),
        loadData<Invoice[]>(KEYS.INVOICES),
        loadData<Purchase[]>(KEYS.PURCHASES),
        loadData<CreditNote[]>(KEYS.CREDIT_NOTES),
        loadData<DebitNote[]>(KEYS.DEBIT_NOTES),
        loadData<EBill[]>(KEYS.E_BILLS),
        loadData<boolean>(KEYS.THEME),
      ]);

      dispatch({
        type: 'LOAD_PERSISTED_STATE',
        payload: {
          ...(user && { user, isAuthenticated: true }),
          ...(company && { company }),
          ...(customers && { customers }),
          ...(quotations && { quotations }),
          ...(invoices && { invoices }),
          ...(purchases && { purchases }),
          ...(creditNotes && { creditNotes }),
          ...(debitNotes && { debitNotes }),
          ...(eBills && { eBills }),
          ...(isDarkMode !== null && { isDarkMode: isDarkMode ?? false }),
        },
      });
    }
    hydrate();
  }, []);

  // ── Persist each slice whenever it changes ──
  useEffect(() => {
    saveData(KEYS.CUSTOMERS, state.customers);
  }, [state.customers]);
  useEffect(() => {
    saveData(KEYS.QUOTATIONS, state.quotations);
  }, [state.quotations]);
  useEffect(() => {
    saveData(KEYS.INVOICES, state.invoices);
  }, [state.invoices]);
  useEffect(() => {
    saveData(KEYS.PURCHASES, state.purchases);
  }, [state.purchases]);
  useEffect(() => {
    saveData(KEYS.CREDIT_NOTES, state.creditNotes);
  }, [state.creditNotes]);
  useEffect(() => {
    saveData(KEYS.DEBIT_NOTES, state.debitNotes);
  }, [state.debitNotes]);
  useEffect(() => {
    saveData(KEYS.E_BILLS, state.eBills);
  }, [state.eBills]);
  useEffect(() => {
    if (state.company) saveData(KEYS.COMPANY, state.company);
  }, [state.company]);
  useEffect(() => {
    saveData(KEYS.THEME, state.isDarkMode);
  }, [state.isDarkMode]);

  const login = useCallback(async (phone: string) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const user = { name: 'User', email: '', phone };
    await saveData(KEYS.USER, user);
    dispatch({ type: 'SET_USER', payload: user });
    dispatch({ type: 'SET_AUTH', payload: true });
    dispatch({ type: 'SET_LOADING', payload: false });
  }, []);

  const logout = useCallback(async () => {
    await clearAll();
    dispatch({ type: 'LOGOUT' });
  }, []);

  const toggleDarkMode = useCallback(() => {
    dispatch({ type: 'TOGGLE_DARK_MODE' });
  }, []);

  const value = useMemo(
    () => ({ state, dispatch, login, logout, toggleDarkMode }),
    [state, dispatch, login, logout, toggleDarkMode]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
