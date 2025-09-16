import React, { useState } from 'react';
import { useAccounting } from '../context/AccountingContext';
import { useAuth } from '../context/AuthContext';
import { FileText, Plus, Edit2, Trash2, Check, X, Calendar } from 'lucide-react';

const GeneralJournal: React.FC = () => {
  const { accounts, journalEntries, addJournalEntry, updateJournalEntry, deleteJournalEntry } = useAccounting();
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<any>(null);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    reference: '',
    description: '',
    debits: [{ accountId: '', amount: 0, description: '' }],
    credits: [{ accountId: '', amount: 0, description: '' }]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate that debits equal credits
    const totalDebits = formData.debits.reduce((sum, debit) => sum + debit.amount, 0);
    const totalCredits = formData.credits.reduce((sum, credit) => sum + credit.amount, 0);
    
    if (Math.abs(totalDebits - totalCredits) > 0.01) {
      alert('Los débitos deben ser iguales a los créditos');
      return;
    }

    const entryData = {
      ...formData,
      status: 'draft' as const,
      createdBy: user?.email || 'unknown'
    };

    if (editingEntry) {
      updateJournalEntry(editingEntry.id, entryData);
    } else {
      addJournalEntry(entryData);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingEntry(null);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      reference: '',
      description: '',
      debits: [{ accountId: '', amount: 0, description: '' }],
      credits: [{ accountId: '', amount: 0, description: '' }]
    });
  };

  const handleEdit = (entry: any) => {
    setEditingEntry(entry);
    setFormData({
      date: entry.date,
      reference: entry.reference,
      description: entry.description,
      debits: entry.debits,
      credits: entry.credits
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Está seguro de eliminar este asiento?')) {
      deleteJournalEntry(id);
    }
  };

  const handlePost = (id: string) => {
    if (confirm('¿Está seguro de registrar este asiento? No podrá modificarlo después.')) {
      updateJournalEntry(id, { 
        status: 'posted',
        postedAt: new Date().toISOString()
      });
    }
  };

  const addDebitLine = () => {
    setFormData({
      ...formData,
      debits: [...formData.debits, { accountId: '', amount: 0, description: '' }]
    });
  };

  const addCreditLine = () => {
    setFormData({
      ...formData,
      credits: [...formData.credits, { accountId: '', amount: 0, description: '' }]
    });
  };

  const removeDebitLine = (index: number) => {
    setFormData({
      ...formData,
      debits: formData.debits.filter((_, i) => i !== index)
    });
  };

  const removeCreditLine = (index: number) => {
    setFormData({
      ...formData,
      credits: formData.credits.filter((_, i) => i !== index)
    });
  };

  const updateDebit = (index: number, field: string, value: any) => {
    const newDebits = [...formData.debits];
    newDebits[index] = { ...newDebits[index], [field]: value };
    setFormData({ ...formData, debits: newDebits });
  };

  const updateCredit = (index: number, field: string, value: any) => {
    const newCredits = [...formData.credits];
    newCredits[index] = { ...newCredits[index], [field]: value };
    setFormData({ ...formData, credits: newCredits });
  };

  const getAccountName = (accountId: string) => {
    const account = accounts.find(a => a.id === accountId);
    return account ? `${account.code} - ${account.name}` : '';
  };

  const totalDebits = formData.debits.reduce((sum, debit) => sum + debit.amount, 0);
  const totalCredits = formData.credits.reduce((sum, credit) => sum + credit.amount, 0);
  const isBalanced = Math.abs(totalDebits - totalCredits) < 0.01;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <FileText className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Diario General</h1>
            <p className="text-gray-600">Registro de asientos contables</p>
          </div>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Nuevo Asiento</span>
        </button>
      </div>

      {/* Journal Entries List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Asientos Contables</h2>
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
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Monto
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {journalEntries.map(entry => {
                const totalAmount = entry.debits.reduce((sum, debit) => sum + debit.amount, 0);
                return (
                  <tr key={entry.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(entry.date).toLocaleDateString('es-DO')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {entry.reference}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {entry.description}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                      RD$ {totalAmount.toLocaleString('es-DO')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        entry.status === 'posted' 
                          ? 'bg-green-100 text-green-800' 
                          : entry.status === 'draft'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {entry.status === 'posted' ? 'Registrado' : 
                         entry.status === 'draft' ? 'Borrador' : 'Reversado'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                      <div className="flex items-center justify-center space-x-2">
                        {entry.status === 'draft' && (
                          <>
                            <button
                              onClick={() => handleEdit(entry)}
                              className="text-blue-600 hover:text-blue-900"
                              title="Editar"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handlePost(entry.id)}
                              className="text-green-600 hover:text-green-900"
                              title="Registrar"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(entry.id)}
                              className="text-red-600 hover:text-red-900"
                              title="Eliminar"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {journalEntries.length === 0 && (
          <div className="text-center py-12">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No hay asientos</h3>
            <p className="mt-1 text-sm text-gray-500">
              Comience creando su primer asiento contable.
            </p>
          </div>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingEntry ? 'Editar Asiento' : 'Nuevo Asiento'}
              </h3>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Header Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Referencia
                  </label>
                  <input
                    type="text"
                    value={formData.reference}
                    onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="AST-001"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estado
                  </label>
                  <div className={`px-3 py-2 rounded-lg text-sm font-medium ${
                    isBalanced ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {isBalanced ? 'Balanceado' : 'Desbalanceado'}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={2}
                  placeholder="Descripción del asiento contable"
                  required
                />
              </div>

              {/* Debits Section */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-md font-medium text-gray-900">Débitos</h4>
                  <button
                    type="button"
                    onClick={addDebitLine}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    + Agregar línea
                  </button>
                </div>
                
                <div className="space-y-2">
                  {formData.debits.map((debit, index) => (
                    <div key={index} className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-5">
                        <select
                          value={debit.accountId}
                          onChange={(e) => updateDebit(index, 'accountId', e.target.value)}
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        >
                          <option value="">Seleccionar cuenta...</option>
                          {accounts.filter(a => a.isActive).map(account => (
                            <option key={account.id} value={account.id}>
                              {account.code} - {account.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-span-3">
                        <input
                          type="number"
                          value={debit.amount}
                          onChange={(e) => updateDebit(index, 'amount', Number(e.target.value))}
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="0.00"
                          step="0.01"
                          min="0"
                          required
                        />
                      </div>
                      <div className="col-span-3">
                        <input
                          type="text"
                          value={debit.description || ''}
                          onChange={(e) => updateDebit(index, 'description', e.target.value)}
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Descripción..."
                        />
                      </div>
                      <div className="col-span-1">
                        {formData.debits.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeDebitLine(index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-right mt-2">
                  <span className="text-sm font-medium text-gray-700">
                    Total Débitos: RD$ {totalDebits.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {/* Credits Section */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-md font-medium text-gray-900">Créditos</h4>
                  <button
                    type="button"
                    onClick={addCreditLine}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    + Agregar línea
                  </button>
                </div>
                
                <div className="space-y-2">
                  {formData.credits.map((credit, index) => (
                    <div key={index} className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-5">
                        <select
                          value={credit.accountId}
                          onChange={(e) => updateCredit(index, 'accountId', e.target.value)}
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        >
                          <option value="">Seleccionar cuenta...</option>
                          {accounts.filter(a => a.isActive).map(account => (
                            <option key={account.id} value={account.id}>
                              {account.code} - {account.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-span-3">
                        <input
                          type="number"
                          value={credit.amount}
                          onChange={(e) => updateCredit(index, 'amount', Number(e.target.value))}
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="0.00"
                          step="0.01"
                          min="0"
                          required
                        />
                      </div>
                      <div className="col-span-3">
                        <input
                          type="text"
                          value={credit.description || ''}
                          onChange={(e) => updateCredit(index, 'description', e.target.value)}
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Descripción..."
                        />
                      </div>
                      <div className="col-span-1">
                        {formData.credits.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeCreditLine(index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-right mt-2">
                  <span className="text-sm font-medium text-gray-700">
                    Total Créditos: RD$ {totalCredits.toLocaleString('es-DO', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {/* Balance Check */}
              <div className={`p-3 rounded-lg ${
                isBalanced ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
              }`}>
                <div className="flex items-center space-x-2">
                  {isBalanced ? (
                    <Check className="w-5 h-5 text-green-600" />
                  ) : (
                    <X className="w-5 h-5 text-red-600" />
                  )}
                  <span className={`text-sm font-medium ${
                    isBalanced ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {isBalanced 
                      ? 'El asiento está balanceado correctamente' 
                      : `Diferencia: RD$ ${Math.abs(totalDebits - totalCredits).toLocaleString('es-DO', { minimumFractionDigits: 2 })}`
                    }
                  </span>
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={!isBalanced}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {editingEntry ? 'Actualizar' : 'Crear'} Asiento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GeneralJournal;