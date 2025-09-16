import React, { useState } from 'react';
import { Banknote, Upload, Download, Check, X, AlertTriangle } from 'lucide-react';

interface BankTransaction {
  id: string;
  date: string;
  description: string;
  reference: string;
  amount: number;
  type: 'debit' | 'credit';
  matched: boolean;
  bookEntryId?: string;
}

interface BookEntry {
  id: string;
  date: string;
  description: string;
  reference: string;
  amount: number;
  type: 'debit' | 'credit';
  matched: boolean;
  bankTransactionId?: string;
}

const BankReconciliation: React.FC = () => {
  const [selectedBank, setSelectedBank] = useState('banco-popular');
  const [reconciliationDate, setReconciliationDate] = useState(new Date().toISOString().split('T')[0]);
  
  // Sample data - in real app this would come from API
  const [bankTransactions] = useState<BankTransaction[]>([
    {
      id: 'bt1',
      date: '2024-12-01',
      description: 'Depósito cliente ABC',
      reference: 'DEP001',
      amount: 118000,
      type: 'credit',
      matched: false
    },
    {
      id: 'bt2',
      date: '2024-12-02',
      description: 'Pago servicios oficina',
      reference: 'PAG001',
      amount: 25000,
      type: 'debit',
      matched: false
    },
    {
      id: 'bt3',
      date: '2024-12-03',
      description: 'Transferencia recibida',
      reference: 'TRF001',
      amount: 75000,
      type: 'credit',
      matched: false
    }
  ]);

  const [bookEntries] = useState<BookEntry[]>([
    {
      id: 'be1',
      date: '2024-12-01',
      description: 'Venta de servicios contables',
      reference: 'AST-001',
      amount: 118000,
      type: 'credit',
      matched: false
    },
    {
      id: 'be2',
      date: '2024-12-02',
      description: 'Pago de gastos de oficina',
      reference: 'AST-002',
      amount: 25000,
      type: 'debit',
      matched: false
    }
  ]);

  const [matches, setMatches] = useState<Array<{bankId: string, bookId: string}>>([]);

  const handleMatch = (bankId: string, bookId: string) => {
    setMatches(prev => [...prev, { bankId, bookId }]);
  };

  const handleUnmatch = (bankId: string, bookId: string) => {
    setMatches(prev => prev.filter(m => !(m.bankId === bankId && m.bookId === bookId)));
  };

  const isMatched = (bankId: string, bookId: string) => {
    return matches.some(m => m.bankId === bankId && m.bookId === bookId);
  };

  const getMatchedBookEntry = (bankId: string) => {
    const match = matches.find(m => m.bankId === bankId);
    return match ? bookEntries.find(be => be.id === match.bookId) : null;
  };

  const getMatchedBankTransaction = (bookId: string) => {
    const match = matches.find(m => m.bookId === bookId);
    return match ? bankTransactions.find(bt => bt.id === match.bankId) : null;
  };

  const unmatchedBankTransactions = bankTransactions.filter(bt => 
    !matches.some(m => m.bankId === bt.id)
  );

  const unmatchedBookEntries = bookEntries.filter(be => 
    !matches.some(m => m.bookId === be.id)
  );

  const bankBalance = bankTransactions.reduce((sum, tx) => 
    sum + (tx.type === 'credit' ? tx.amount : -tx.amount), 2500000
  );

  const bookBalance = bookEntries.reduce((sum, entry) => 
    sum + (entry.type === 'credit' ? entry.amount : -entry.amount), 2500000
  );

  const difference = bankBalance - bookBalance;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Banknote className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Conciliación Bancaria</h1>
            <p className="text-gray-600">Conciliación automática de movimientos bancarios</p>
          </div>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            <Upload className="w-4 h-4" />
            <span>Importar Extracto</span>
          </button>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="w-4 h-4" />
            <span>Exportar</span>
          </button>
        </div>
      </div>

      {/* Reconciliation Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Banco
            </label>
            <select
              value={selectedBank}
              onChange={(e) => setSelectedBank(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="banco-popular">Banco Popular</option>
              <option value="banco-bhd">BHD León</option>
              <option value="banco-reservas">Banco de Reservas</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha de Conciliación
            </label>
            <input
              type="date"
              value={reconciliationDate}
              onChange={(e) => setReconciliationDate(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estado
            </label>
            <div className={`px-3 py-2 rounded-lg text-sm font-medium ${
              Math.abs(difference) < 0.01 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {Math.abs(difference) < 0.01 ? 'Conciliado' : 'Pendiente'}
            </div>
          </div>
        </div>
      </div>

      {/* Balance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Saldo Bancario</p>
              <p className="text-2xl font-bold text-gray-900">
                RD$ {bankBalance.toLocaleString('es-DO')}
              </p>
            </div>
            <Banknote className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Saldo en Libros</p>
              <p className="text-2xl font-bold text-gray-900">
                RD$ {bookBalance.toLocaleString('es-DO')}
              </p>
            </div>
            <Banknote className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Diferencia</p>
              <p className={`text-2xl font-bold ${
                Math.abs(difference) < 0.01 ? 'text-green-600' : 'text-red-600'
              }`}>
                RD$ {difference.toLocaleString('es-DO')}
              </p>
            </div>
            {Math.abs(difference) < 0.01 ? (
              <Check className="w-8 h-8 text-green-600" />
            ) : (
              <AlertTriangle className="w-8 h-8 text-red-600" />
            )}
          </div>
        </div>
      </div>

      {/* Matched Transactions */}
      {matches.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Transacciones Conciliadas ({matches.length})
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fecha
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Descripción Banco
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Descripción Libros
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Monto
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {matches.map(match => {
                  const bankTx = bankTransactions.find(bt => bt.id === match.bankId);
                  const bookEntry = bookEntries.find(be => be.id === match.bookId);
                  
                  if (!bankTx || !bookEntry) return null;
                  
                  return (
                    <tr key={`${match.bankId}-${match.bookId}`} className="bg-green-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {new Date(bankTx.date).toLocaleDateString('es-DO')}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {bankTx.description}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {bookEntry.description}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                        RD$ {bankTx.amount.toLocaleString('es-DO')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <button
                          onClick={() => handleUnmatch(match.bankId, match.bookId)}
                          className="text-red-600 hover:text-red-900"
                          title="Deshacer conciliación"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Unmatched Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bank Transactions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Movimientos Bancarios Sin Conciliar ({unmatchedBankTransactions.length})
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fecha
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Descripción
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Monto
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {unmatchedBankTransactions.map(transaction => (
                  <tr key={transaction.id} className="hover:bg-gray-50 cursor-pointer">
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(transaction.date).toLocaleDateString('es-DO')}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      <div>
                        <div className="font-medium">{transaction.description}</div>
                        <div className="text-gray-500 text-xs">{transaction.reference}</div>
                      </div>
                    </td>
                    <td className={`px-4 py-4 whitespace-nowrap text-sm text-right font-medium ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'credit' ? '+' : '-'}RD$ {transaction.amount.toLocaleString('es-DO')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Book Entries */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Asientos Contables Sin Conciliar ({unmatchedBookEntries.length})
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fecha
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Descripción
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Monto
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {unmatchedBookEntries.map(entry => (
                  <tr key={entry.id} className="hover:bg-gray-50 cursor-pointer">
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(entry.date).toLocaleDateString('es-DO')}
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">
                      <div>
                        <div className="font-medium">{entry.description}</div>
                        <div className="text-gray-500 text-xs">{entry.reference}</div>
                      </div>
                    </td>
                    <td className={`px-4 py-4 whitespace-nowrap text-sm text-right font-medium ${
                      entry.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {entry.type === 'credit' ? '+' : '-'}RD$ {entry.amount.toLocaleString('es-DO')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Auto-match suggestions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-3">
          <AlertTriangle className="w-5 h-5 text-blue-600" />
          <h3 className="text-sm font-medium text-blue-900">Sugerencias de Conciliación Automática</h3>
        </div>
        <div className="space-y-2">
          {unmatchedBankTransactions.map(bankTx => {
            const suggestion = unmatchedBookEntries.find(bookEntry => 
              Math.abs(bankTx.amount - bookEntry.amount) < 0.01 &&
              Math.abs(new Date(bankTx.date).getTime() - new Date(bookEntry.date).getTime()) < 7 * 24 * 60 * 60 * 1000
            );
            
            if (!suggestion) return null;
            
            return (
              <div key={`suggestion-${bankTx.id}`} className="flex items-center justify-between bg-white p-3 rounded border">
                <div className="flex-1">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">{bankTx.description}</span> ↔ <span className="font-medium">{suggestion.description}</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    Monto: RD$ {bankTx.amount.toLocaleString('es-DO')} | Fechas: {new Date(bankTx.date).toLocaleDateString('es-DO')} - {new Date(suggestion.date).toLocaleDateString('es-DO')}
                  </p>
                </div>
                <button
                  onClick={() => handleMatch(bankTx.id, suggestion.id)}
                  className="ml-4 px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
                >
                  Conciliar
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BankReconciliation;