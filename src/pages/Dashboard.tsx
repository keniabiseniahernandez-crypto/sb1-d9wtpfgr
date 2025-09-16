import React from 'react';
import { useAccounting } from '../context/AccountingContext';
import { useAuth } from '../context/AuthContext';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { accounts, journalEntries } = useAccounting();
  const { user } = useAuth();

  // Calculate key metrics
  const totalAssets = accounts
    .filter(acc => acc.type === 'asset')
    .reduce((sum, acc) => sum + acc.balance, 0);

  const totalLiabilities = accounts
    .filter(acc => acc.type === 'liability')
    .reduce((sum, acc) => sum + acc.balance, 0);

  const totalRevenue = accounts
    .filter(acc => acc.type === 'revenue')
    .reduce((sum, acc) => sum + acc.balance, 0);

  const totalExpenses = accounts
    .filter(acc => acc.type === 'expense')
    .reduce((sum, acc) => sum + acc.balance, 0);

  const netIncome = totalRevenue - totalExpenses;
  const equity = totalAssets - totalLiabilities;

  const recentEntries = journalEntries
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const pendingEntries = journalEntries.filter(entry => entry.status === 'draft').length;
  const postedEntries = journalEntries.filter(entry => entry.status === 'posted').length;

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Bienvenido, {user?.name}
        </h1>
        <p className="text-blue-100">
          Sistema Contable Integral - República Dominicana
        </p>
        <p className="text-sm text-blue-200 mt-1">
          Cumplimiento NIIF, DGII y Superintendencia de Bancos
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Activos Totales</p>
              <p className="text-2xl font-bold text-gray-900">
                RD$ {totalAssets.toLocaleString('es-DO')}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Patrimonio</p>
              <p className="text-2xl font-bold text-gray-900">
                RD$ {equity.toLocaleString('es-DO')}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Ingresos Netos</p>
              <p className={`text-2xl font-bold ${netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                RD$ {netIncome.toLocaleString('es-DO')}
              </p>
            </div>
            <BarChart3 className={`w-8 h-8 ${netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Asientos Pendientes</p>
              <p className="text-2xl font-bold text-amber-600">{pendingEntries}</p>
            </div>
            <Clock className="w-8 h-8 text-amber-600" />
          </div>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <h3 className="text-lg font-semibold text-gray-900">Estado Contable</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Asientos Registrados</span>
              <span className="font-medium text-gray-900">{postedEntries}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Cuentas Activas</span>
              <span className="font-medium text-gray-900">{accounts.filter(a => a.isActive).length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Último Cierre</span>
              <span className="font-medium text-gray-900">Nov 2024</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
            <h3 className="text-lg font-semibold text-gray-900">Cumplimiento DGII</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Reporte 606</span>
              <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-800 rounded-full">
                Al día
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Reporte 607</span>
              <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-800 rounded-full">
                Al día
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">IT-1</span>
              <span className="px-2 py-1 text-xs font-semibold bg-amber-100 text-amber-800 rounded-full">
                Pendiente
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Users className="w-6 h-6 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Actividad del Sistema</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Usuarios Activos</span>
              <span className="font-medium text-gray-900">2</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Último Acceso</span>
              <span className="font-medium text-gray-900">Hoy</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Respaldos</span>
              <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-800 rounded-full">
                Automático
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Journal Entries */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Asientos Recientes</h2>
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
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentEntries.map(entry => {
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
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;