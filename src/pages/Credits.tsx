import React, { useState } from 'react';
import { CreditCard, Plus, Calculator, AlertTriangle, TrendingUp, DollarSign } from 'lucide-react';

interface Credit {
  id: string;
  clientName: string;
  clientId: string;
  amount: number;
  interestRate: number;
  term: number; // meses
  startDate: string;
  status: 'active' | 'paid' | 'overdue' | 'defaulted';
  balance: number;
  monthlyPayment: number;
  nextPaymentDate: string;
  daysOverdue: number;
  provision: number;
}

const Credits: React.FC = () => {
  const [credits, setCredits] = useState<Credit[]>([
    {
      id: '1',
      clientName: 'Juan Pérez',
      clientId: '001-1234567-8',
      amount: 500000,
      interestRate: 18,
      term: 24,
      startDate: '2024-01-15',
      status: 'active',
      balance: 350000,
      monthlyPayment: 25000,
      nextPaymentDate: '2024-12-15',
      daysOverdue: 0,
      provision: 0
    },
    {
      id: '2',
      clientName: 'María González',
      clientId: '001-9876543-2',
      amount: 750000,
      interestRate: 16,
      term: 36,
      startDate: '2023-08-01',
      status: 'overdue',
      balance: 480000,
      monthlyPayment: 28500,
      nextPaymentDate: '2024-11-01',
      daysOverdue: 45,
      provision: 24000
    },
    {
      id: '3',
      clientName: 'Carlos Rodríguez',
      clientId: '001-5555555-5',
      amount: 1200000,
      interestRate: 15,
      term: 48,
      startDate: '2024-03-01',
      status: 'active',
      balance: 1050000,
      monthlyPayment: 32000,
      nextPaymentDate: '2024-12-01',
      daysOverdue: 0,
      provision: 0
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    clientName: '',
    clientId: '',
    amount: 0,
    interestRate: 18,
    term: 12,
    startDate: ''
  });

  const calculateMonthlyPayment = (amount: number, rate: number, term: number) => {
    const monthlyRate = rate / 100 / 12;
    return (amount * monthlyRate * Math.pow(1 + monthlyRate, term)) / 
           (Math.pow(1 + monthlyRate, term) - 1);
  };

  const calculateProvision = (balance: number, daysOverdue: number) => {
    if (daysOverdue <= 30) return 0;
    if (daysOverdue <= 60) return balance * 0.01;
    if (daysOverdue <= 90) return balance * 0.03;
    if (daysOverdue <= 180) return balance * 0.05;
    return balance * 0.10;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const monthlyPayment = calculateMonthlyPayment(formData.amount, formData.interestRate, formData.term);
    const nextPaymentDate = new Date(formData.startDate);
    nextPaymentDate.setMonth(nextPaymentDate.getMonth() + 1);
    
    const newCredit: Credit = {
      id: Date.now().toString(),
      ...formData,
      status: 'active',
      balance: formData.amount,
      monthlyPayment,
      nextPaymentDate: nextPaymentDate.toISOString().split('T')[0],
      daysOverdue: 0,
      provision: 0
    };
    
    setCredits(prev => [...prev, newCredit]);
    setShowForm(false);
    setFormData({
      clientName: '',
      clientId: '',
      amount: 0,
      interestRate: 18,
      term: 12,
      startDate: ''
    });
  };

  const getTotalPortfolio = () => credits.reduce((sum, credit) => sum + credit.balance, 0);
  const getTotalProvisions = () => credits.reduce((sum, credit) => sum + credit.provision, 0);
  const getOverdueCredits = () => credits.filter(credit => credit.status === 'overdue').length;
  const getAverageInterestRate = () => {
    const totalBalance = getTotalPortfolio();
    if (totalBalance === 0) return 0;
    return credits.reduce((sum, credit) => sum + (credit.interestRate * credit.balance), 0) / totalBalance;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'overdue': return 'bg-amber-100 text-amber-800';
      case 'defaulted': return 'bg-red-100 text-red-800';
      case 'paid': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Activo';
      case 'overdue': return 'Vencido';
      case 'defaulted': return 'Incobrable';
      case 'paid': return 'Pagado';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <CreditCard className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Cartera de Créditos</h1>
            <p className="text-gray-600">Gestión de créditos otorgados e ingresos diarios</p>
          </div>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Nuevo Crédito</span>
        </button>
      </div>

      {/* Métricas de la Cartera */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Cartera Total</p>
              <p className="text-2xl font-bold text-gray-900">
                RD$ {getTotalPortfolio().toLocaleString('es-DO')}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Provisiones</p>
              <p className="text-2xl font-bold text-red-600">
                RD$ {getTotalProvisions().toLocaleString('es-DO')}
              </p>
            </div>
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Créditos Vencidos</p>
              <p className="text-2xl font-bold text-amber-600">{getOverdueCredits()}</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-amber-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tasa Promedio</p>
              <p className="text-2xl font-bold text-blue-600">
                {getAverageInterestRate().toFixed(2)}%
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Lista de Créditos */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Cartera de Créditos</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Monto Original
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Saldo Actual
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tasa %
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cuota Mensual
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Próximo Pago
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Días Vencido
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Provisión
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {credits.map(credit => (
                <tr key={credit.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <div>
                      <div className="font-medium">{credit.clientName}</div>
                      <div className="text-gray-500">{credit.clientId}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                    RD$ {credit.amount.toLocaleString('es-DO')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium text-gray-900">
                    RD$ {credit.balance.toLocaleString('es-DO')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                    {credit.interestRate}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                    RD$ {credit.monthlyPayment.toLocaleString('es-DO')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(credit.nextPaymentDate).toLocaleDateString('es-DO')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                    {credit.daysOverdue > 0 ? (
                      <span className="text-red-600 font-medium">{credit.daysOverdue}</span>
                    ) : (
                      <span className="text-gray-500">0</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
                    {credit.provision > 0 ? (
                      <span className="text-red-600 font-medium">
                        RD$ {credit.provision.toLocaleString('es-DO')}
                      </span>
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(credit.status)}`}>
                      {getStatusText(credit.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Formulario */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Nuevo Crédito
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre del Cliente
                </label>
                <input
                  type="text"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cédula/RNC
                </label>
                <input
                  type="text"
                  value={formData.clientId}
                  onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="001-1234567-8"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Monto del Crédito (RD$)
                </label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="1000"
                  step="1000"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tasa de Interés Anual (%)
                </label>
                <input
                  type="number"
                  value={formData.interestRate}
                  onChange={(e) => setFormData({ ...formData, interestRate: Number(e.target.value) })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="1"
                  max="50"
                  step="0.1"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Plazo (meses)
                </label>
                <select
                  value={formData.term}
                  onChange={(e) => setFormData({ ...formData, term: Number(e.target.value) })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value={12}>12 meses</option>
                  <option value={18}>18 meses</option>
                  <option value={24}>24 meses</option>
                  <option value={36}>36 meses</option>
                  <option value={48}>48 meses</option>
                  <option value={60}>60 meses</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fecha de Inicio
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              {formData.amount > 0 && formData.interestRate > 0 && formData.term > 0 && (
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Calculator className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-900">
                      Cuota Mensual Calculada:
                    </span>
                  </div>
                  <p className="text-lg font-bold text-blue-900 mt-1">
                    RD$ {calculateMonthlyPayment(formData.amount, formData.interestRate, formData.term).toLocaleString('es-DO', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              )}
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setFormData({
                      clientName: '',
                      clientId: '',
                      amount: 0,
                      interestRate: 18,
                      term: 12,
                      startDate: ''
                    });
                  }}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Crear Crédito
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Credits;