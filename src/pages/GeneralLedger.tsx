import React, { useState } from 'react';
import { useAccounting } from '../context/AccountingContext';
import { Book, Filter, Download, Calendar, Search } from 'lucide-react';

const GeneralLedger: React.FC = () => {
  const { accounts, journalEntries } = useAccounting();
  const [selectedAccount, setSelectedAccount] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEntries = journalEntries.filter(entry => {
    const matchesAccount = !selectedAccount || 
      entry.debits.some(d => d.accountId === selectedAccount) ||
      entry.credits.some(c => c.accountId === selectedAccount);
    
    const matchesDate = (!dateFrom || entry.date >= dateFrom) &&
                       (!dateTo || entry.date <= dateTo);
    
    const matchesSearch = !searchTerm || 
      entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.reference.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesAccount && matchesDate && matchesSearch;
  });

  const getAccountBalance = (accountId: string, upToDate?: string) => {
    let balance = 0;
    const account = accounts.find(a => a.id === accountId);
    if (!account) return 0;

    journalEntries.forEach(entry => {
      if (upToDate && entry.date > upToDate) return;
      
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

  const getRunningBalance = (accountId: string, entryDate: string) => {
    return getAccountBalance(accountId, entryDate);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Book className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Libro Mayor General</h1>
            <p className="text-gray-600">Movimientos detallados por cuenta contable</p>
          </div>
        </div>
        <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Download className="w-4 h-4" />
          <span>Exportar</span>
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cuenta
            </label>
            <select
              value={selectedAccount}
              onChange={(e) => setSelectedAccount(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Todas las cuentas</option>
              {accounts.map(account => (
                <option key={account.id} value={account.id}>
                  {account.code} - {account.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha Desde
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha Hasta
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Buscar
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Descripción o referencia..."
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Libro Mayor */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Movimientos del Libro Mayor
          </h2>
          {selectedAccount && (
            <div className="mt-2">
              <p className="text-sm text-gray-600">
                Cuenta: {accounts.find(a => a.id === selectedAccount)?.code} - {accounts.find(a => a.id === selectedAccount)?.name}
              </p>
              <p className="text-sm font-medium text-gray-900">
                Saldo Actual: RD$ {getAccountBalance(selectedAccount).toLocaleString('es-DO', { minimumFractionDigits: 2 })}
              </p>
            </div>
          )}
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fecha
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Referencia
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Descripción
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cuenta
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Débito
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Crédito
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Saldo
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredEntries.map(entry => {
                const relevantDebits = selectedAccount ? 
                  entry.debits.filter(d => d.accountId === selectedAccount) : 
                  entry.debits;
                const relevantCredits = selectedAccount ? 
                  entry.credits.filter(c => c.accountId === selectedAccount) : 
                  entry.credits;
                
                const allTransactions = [
                  ...relevantDebits.map(d => ({ ...d, type: 'debit' as const })),
                  ...relevantCredits.map(c => ({ ...c, type: 'credit' as const }))
                ];

                return allTransactions.map((transaction, idx) => {
                  const account = accounts.find(a => a.id === transaction.accountId);
                  const runningBalance = selectedAccount ? 
                    getRunningBalance(selectedAccount, entry.date) : 0;

                  return (
                    <tr key={`${entry.id}-${transaction.type}-${idx}`} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(entry.date).toLocaleDateString('es-DO')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {entry.reference}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {entry.description}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {account?.code} - {account?.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                        {transaction.type === 'debit' ? 
                          `RD$ ${transaction.amount.toLocaleString('es-DO', { minimumFractionDigits: 2 })}` : 
                          '-'
                        }
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                        {transaction.type === 'credit' ? 
                          `RD$ ${transaction.amount.toLocaleString('es-DO', { minimumFractionDigits: 2 })}` : 
                          '-'
                        }
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium text-gray-900">
                        {selectedAccount ? 
                          `RD$ ${runningBalance.toLocaleString('es-DO', { minimumFractionDigits: 2 })}` : 
                          '-'
                        }
                      </td>
                    </tr>
                  );
                });
              })}
            </tbody>
          </table>
        </div>

        {filteredEntries.length === 0 && (
          <div className="text-center py-12">
            <Book className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No hay movimientos</h3>
            <p className="mt-1 text-sm text-gray-500">
              No se encontraron movimientos con los filtros aplicados.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeneralLedger;