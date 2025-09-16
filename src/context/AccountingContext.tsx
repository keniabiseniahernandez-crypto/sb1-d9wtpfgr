import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Account {
  id: string;
  code: string;
  name: string;
  type: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense';
  parentId?: string;
  balance: number;
  isActive: boolean;
  description?: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  reference: string;
  description: string;
  debits: Array<{
    accountId: string;
    amount: number;
    description?: string;
  }>;
  credits: Array<{
    accountId: string;
    amount: number;
    description?: string;
  }>;
  status: 'draft' | 'posted' | 'reversed';
  createdBy: string;
  createdAt: string;
  postedAt?: string;
}

interface AccountingContextType {
  accounts: Account[];
  journalEntries: JournalEntry[];
  addAccount: (account: Omit<Account, 'id' | 'createdAt'>) => void;
  updateAccount: (id: string, account: Partial<Account>) => void;
  deleteAccount: (id: string) => void;
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  updateJournalEntry: (id: string, entry: Partial<JournalEntry>) => void;
  deleteJournalEntry: (id: string) => void;
  getAccountBalance: (accountId: string) => number;
}

const AccountingContext = createContext<AccountingContextType | undefined>(undefined);

export const useAccounting = () => {
  const context = useContext(AccountingContext);
  if (context === undefined) {
    throw new Error('useAccounting must be used within an AccountingProvider');
  }
  return context;
};

export const AccountingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [accounts, setAccounts] = useState<Account[]>([
    {
      id: '1',
      code: '1000',
      name: 'Efectivo en Caja',
      type: 'asset',
      balance: 150000,
      isActive: true,
      description: 'Efectivo disponible en caja general',
      createdAt: '2024-01-01'
    },
    {
      id: '2',
      code: '1100',
      name: 'Banco Popular',
      type: 'asset',
      balance: 2500000,
      isActive: true,
      description: 'Cuenta corriente Banco Popular',
      createdAt: '2024-01-01'
    },
    {
      id: '3',
      code: '1200',
      name: 'Cuentas por Cobrar',
      type: 'asset',
      balance: 850000,
      isActive: true,
      description: 'Cuentas por cobrar clientes',
      createdAt: '2024-01-01'
    },
    {
      id: '4',
      code: '2000',
      name: 'Cuentas por Pagar',
      type: 'liability',
      balance: 450000,
      isActive: true,
      description: 'Cuentas por pagar proveedores',
      createdAt: '2024-01-01'
    },
    {
      id: '5',
      code: '3000',
      name: 'Capital Social',
      type: 'equity',
      balance: 1000000,
      isActive: true,
      description: 'Capital social de la empresa',
      createdAt: '2024-01-01'
    },
    {
      id: '6',
      code: '4000',
      name: 'Ingresos por Ventas',
      type: 'revenue',
      balance: 3200000,
      isActive: true,
      description: 'Ingresos por ventas de productos/servicios',
      createdAt: '2024-01-01'
    },
    {
      id: '7',
      code: '5000',
      name: 'Gastos Operativos',
      type: 'expense',
      balance: 1200000,
      isActive: true,
      description: 'Gastos operativos generales',
      createdAt: '2024-01-01'
    }
  ]);

  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([
    {
      id: '1',
      date: '2024-12-01',
      reference: 'AST-001',
      description: 'Venta de servicios contables',
      debits: [
        { accountId: '2', amount: 118000, description: 'Depósito bancario' }
      ],
      credits: [
        { accountId: '6', amount: 100000, description: 'Ingresos por servicios' },
        { accountId: '4', amount: 18000, description: 'ITBIS por pagar' }
      ],
      status: 'posted',
      createdBy: 'admin@contable.do',
      createdAt: '2024-12-01T10:00:00Z',
      postedAt: '2024-12-01T10:05:00Z'
    },
    {
      id: '2',
      date: '2024-12-02',
      reference: 'AST-002',
      description: 'Pago de gastos de oficina',
      debits: [
        { accountId: '7', amount: 25000, description: 'Gastos de oficina' }
      ],
      credits: [
        { accountId: '2', amount: 25000, description: 'Pago desde banco' }
      ],
      status: 'posted',
      createdBy: 'contador@contable.do',
      createdAt: '2024-12-02T14:30:00Z',
      postedAt: '2024-12-02T14:35:00Z'
    }
  ]);

  const addAccount = (accountData: Omit<Account, 'id' | 'createdAt'>) => {
    const newAccount: Account = {
      ...accountData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setAccounts(prev => [...prev, newAccount]);
  };

  const updateAccount = (id: string, accountData: Partial<Account>) => {
    setAccounts(prev => prev.map(account => 
      account.id === id ? { ...account, ...accountData } : account
    ));
  };

  const deleteAccount = (id: string) => {
    setAccounts(prev => prev.filter(account => account.id !== id));
  };

  const addJournalEntry = (entryData: Omit<JournalEntry, 'id' | 'createdAt'>) => {
    const newEntry: JournalEntry = {
      ...entryData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setJournalEntries(prev => [...prev, newEntry]);
  };

  const updateJournalEntry = (id: string, entryData: Partial<JournalEntry>) => {
    setJournalEntries(prev => prev.map(entry => 
      entry.id === id ? { ...entry, ...entryData } : entry
    ));
  };

  const deleteJournalEntry = (id: string) => {
    setJournalEntries(prev => prev.filter(entry => entry.id !== id));
  };

  const getAccountBalance = (accountId: string): number => {
    const account = accounts.find(a => a.id === accountId);
    if (!account) return 0;

    let balance = 0;
    journalEntries.forEach(entry => {
      if (entry.status !== 'posted') return;
      
      entry.debits.forEach(debit => {
        if (debit.accountId === accountId) {
          balance += account.type === 'asset' || account.type === 'expense' ? 
            debit.amount : -debit.amount;
        }
      });
      
      entry.credits.forEach(credit => {
        if (credit.accountId === accountId) {
          balance += account.type === 'liability' || account.type === 'equity' || account.type === 'revenue' ? 
            credit.amount : -credit.amount;
        }
      });
    });

    return balance;
  };

  return (
    <AccountingContext.Provider value={{
      accounts,
      journalEntries,
      addAccount,
      updateAccount,
      deleteAccount,
      addJournalEntry,
      updateJournalEntry,
      deleteJournalEntry,
      getAccountBalance
    }}>
      {children}
    </AccountingContext.Provider>
  );
};