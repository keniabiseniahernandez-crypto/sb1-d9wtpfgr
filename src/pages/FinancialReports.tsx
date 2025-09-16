import React, { useState } from 'react';
import { useAccounting } from '../context/AccountingContext';
import { BarChart3, Download, Calendar, TrendingUp, DollarSign } from 'lucide-react';

const FinancialReports: React.FC = () => {
  const { accounts, journalEntries } = useAccounting();
  const [selectedPeriod, setSelectedPeriod] = useState('2024-12');
  const [selectedReport, setSelectedReport] = useState('balance-sheet');

  // Calculate financial data
  const assets = accounts.filter(acc => acc.type === 'asset');
  const liabilities = accounts.filter(acc => acc.type === 'liability');
  const equity = accounts.filter(acc => acc.type === 'equity');
  const revenue = accounts.filter(acc => acc.type === 'revenue');
  const expenses = accounts.filter(acc => acc.type === 'expense');

  const totalAssets = assets.reduce((sum, acc) => sum + acc.balance, 0);
  const totalLiabilities = liabilities.reduce((sum, acc) => sum + acc.balance, 0);
  const totalEquity = equity.reduce((sum, acc) => sum + acc.balance, 0);
  const totalRevenue = revenue.reduce((sum, acc) => sum + acc.balance, 0);
  const totalExpenses = expenses.reduce((sum, acc) => sum + acc.balance, 0);
  const netIncome = totalRevenue - totalExpenses;

  const reports = [
    {
      id: 'balance-sheet',
      name: 'Balance General',
      description: 'Estado de situación financiera bajo NIIF'
    },
    {
      id: 'income-statement',
      name: 'Estado de Resultados',
      description: 'Estado de resultados integrales'
    },
    {
      id: 'cash-flow',
      name: 'Flujo de Efectivo',
      description: 'Estado de flujos de efectivo'
    },
    {
      id: 'equity-changes',
      name: 'Cambios en el Patrimonio',
      description: 'Estado de cambios en el patrimonio'
    }
  ];

  const renderBalanceSheet = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Assets */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">ACTIVOS</h3>
        <div className="space-y-2">
          {assets.map(account => (
            <div key={account.id} className="flex justify-between items-center py-2 border-b border-gray-100">
              <div>
                <span className="text-sm font-medium text-gray-900">{account.name}</span>
                <span className="text-xs text-gray-500 ml-2">({account.code})</span>
              </div>
              <span className="text-sm text-gray-900">
                RD$ {account.balance.toLocaleString('es-DO')}
              </span>
            </div>
          ))}
          <div className="flex justify-between items-center py-3 border-t-2 border-gray-300 font-bold">
            <span className="text-gray-900">TOTAL ACTIVOS</span>
            <span className="text-gray-900">RD$ {totalAssets.toLocaleString('es-DO')}</span>
          </div>
        </div>
      </div>

      {/* Liabilities and Equity */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">PASIVOS Y PATRIMONIO</h3>
        
        {/* Liabilities */}
        <div className="mb-6">
          <h4 className="text-md font-medium text-gray-800 mb-2">Pasivos</h4>
          <div className="space-y-2">
            {liabilities.map(account => (
              <div key={account.id} className="flex justify-between items-center py-2 border-b border-gray-100">
                <div>
                  <span className="text-sm font-medium text-gray-900">{account.name}</span>
                  <span className="text-xs text-gray-500 ml-2">({account.code})</span>
                </div>
                <span className="text-sm text-gray-900">
                  RD$ {account.balance.toLocaleString('es-DO')}
                </span>
              </div>
            ))}
            <div className="flex justify-between items-center py-2 border-t border-gray-200 font-medium">
              <span className="text-gray-900">Total Pasivos</span>
              <span className="text-gray-900">RD$ {totalLiabilities.toLocaleString('es-DO')}</span>
            </div>
          </div>
        </div>

        {/* Equity */}
        <div>
          <h4 className="text-md font-medium text-gray-800 mb-2">Patrimonio</h4>
          <div className="space-y-2">
            {equity.map(account => (
              <div key={account.id} className="flex justify-between items-center py-2 border-b border-gray-100">
                <div>
                  <span className="text-sm font-medium text-gray-900">{account.name}</span>
                  <span className="text-xs text-gray-500 ml-2">({account.code})</span>
                </div>
                <span className="text-sm text-gray-900">
                  RD$ {account.balance.toLocaleString('es-DO')}
                </span>
              </div>
            ))}
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm font-medium text-gray-900">Utilidad del Ejercicio</span>
              <span className={`text-sm ${netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                RD$ {netIncome.toLocaleString('es-DO')}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-gray-200 font-medium">
              <span className="text-gray-900">Total Patrimonio</span>
              <span className="text-gray-900">RD$ {(totalEquity + netIncome).toLocaleString('es-DO')}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center py-3 border-t-2 border-gray-300 font-bold mt-4">
          <span className="text-gray-900">TOTAL PASIVOS Y PATRIMONIO</span>
          <span className="text-gray-900">RD$ {(totalLiabilities + totalEquity + netIncome).toLocaleString('es-DO')}</span>
        </div>
      </div>
    </div>
  );

  const renderIncomeStatement = () => (
    <div className="max-w-2xl">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">ESTADO DE RESULTADOS</h3>
      
      {/* Revenue */}
      <div className="mb-6">
        <h4 className="text-md font-medium text-gray-800 mb-2">Ingresos</h4>
        <div className="space-y-2">
          {revenue.map(account => (
            <div key={account.id} className="flex justify-between items-center py-2 border-b border-gray-100">
              <div>
                <span className="text-sm font-medium text-gray-900">{account.name}</span>
                <span className="text-xs text-gray-500 ml-2">({account.code})</span>
              </div>
              <span className="text-sm text-green-600">
                RD$ {account.balance.toLocaleString('es-DO')}
              </span>
            </div>
          ))}
          <div className="flex justify-between items-center py-2 border-t border-gray-200 font-medium">
            <span className="text-gray-900">Total Ingresos</span>
            <span className="text-green-600">RD$ {totalRevenue.toLocaleString('es-DO')}</span>
          </div>
        </div>
      </div>

      {/* Expenses */}
      <div className="mb-6">
        <h4 className="text-md font-medium text-gray-800 mb-2">Gastos</h4>
        <div className="space-y-2">
          {expenses.map(account => (
            <div key={account.id} className="flex justify-between items-center py-2 border-b border-gray-100">
              <div>
                <span className="text-sm font-medium text-gray-900">{account.name}</span>
                <span className="text-xs text-gray-500 ml-2">({account.code})</span>
              </div>
              <span className="text-sm text-red-600">
                (RD$ {account.balance.toLocaleString('es-DO')})
              </span>
            </div>
          ))}
          <div className="flex justify-between items-center py-2 border-t border-gray-200 font-medium">
            <span className="text-gray-900">Total Gastos</span>
            <span className="text-red-600">(RD$ {totalExpenses.toLocaleString('es-DO')})</span>
          </div>
        </div>
      </div>

      {/* Net Income */}
      <div className="flex justify-between items-center py-4 border-t-2 border-gray-300 font-bold text-lg">
        <span className="text-gray-900">UTILIDAD NETA</span>
        <span className={netIncome >= 0 ? 'text-green-600' : 'text-red-600'}>
          RD$ {netIncome.toLocaleString('es-DO')}
        </span>
      </div>
    </div>
  );

  const renderCashFlow = () => (
    <div className="max-w-2xl">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">ESTADO DE FLUJOS DE EFECTIVO</h3>
      
      <div className="space-y-6">
        {/* Operating Activities */}
        <div>
          <h4 className="text-md font-medium text-gray-800 mb-3">Actividades de Operación</h4>
          <div className="space-y-2 pl-4">
            <div className="flex justify-between items-center py-1">
              <span className="text-sm text-gray-700">Utilidad neta</span>
              <span className="text-sm text-gray-900">RD$ {netIncome.toLocaleString('es-DO')}</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-sm text-gray-700">Ajustes por depreciación</span>
              <span className="text-sm text-gray-900">RD$ 15,000</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-sm text-gray-700">Cambios en cuentas por cobrar</span>
              <span className="text-sm text-red-600">(RD$ 50,000)</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-sm text-gray-700">Cambios en cuentas por pagar</span>
              <span className="text-sm text-green-600">RD$ 25,000</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-gray-200 font-medium">
              <span className="text-gray-900">Efectivo de actividades de operación</span>
              <span className="text-gray-900">RD$ {(netIncome + 15000 - 50000 + 25000).toLocaleString('es-DO')}</span>
            </div>
          </div>
        </div>

        {/* Investing Activities */}
        <div>
          <h4 className="text-md font-medium text-gray-800 mb-3">Actividades de Inversión</h4>
          <div className="space-y-2 pl-4">
            <div className="flex justify-between items-center py-1">
              <span className="text-sm text-gray-700">Compra de equipos</span>
              <span className="text-sm text-red-600">(RD$ 100,000)</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-gray-200 font-medium">
              <span className="text-gray-900">Efectivo de actividades de inversión</span>
              <span className="text-red-600">(RD$ 100,000)</span>
            </div>
          </div>
        </div>

        {/* Financing Activities */}
        <div>
          <h4 className="text-md font-medium text-gray-800 mb-3">Actividades de Financiamiento</h4>
          <div className="space-y-2 pl-4">
            <div className="flex justify-between items-center py-1">
              <span className="text-sm text-gray-700">Préstamo bancario</span>
              <span className="text-sm text-green-600">RD$ 200,000</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-sm text-gray-700">Pago de dividendos</span>
              <span className="text-sm text-red-600">(RD$ 50,000)</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-gray-200 font-medium">
              <span className="text-gray-900">Efectivo de actividades de financiamiento</span>
              <span className="text-green-600">RD$ 150,000</span>
            </div>
          </div>
        </div>

        {/* Net Change */}
        <div className="flex justify-between items-center py-4 border-t-2 border-gray-300 font-bold text-lg">
          <span className="text-gray-900">CAMBIO NETO EN EFECTIVO</span>
          <span className="text-blue-600">RD$ {(netIncome + 15000 - 50000 + 25000 - 100000 + 150000).toLocaleString('es-DO')}</span>
        </div>
      </div>
    </div>
  );

  const renderEquityChanges = () => (
    <div className="max-w-4xl">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">ESTADO DE CAMBIOS EN EL PATRIMONIO</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Concepto
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Capital Social
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Utilidades Retenidas
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total Patrimonio
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <tr>
              <td className="px-4 py-4 text-sm font-medium text-gray-900">
                Saldo al 1 de enero 2024
              </td>
              <td className="px-4 py-4 text-sm text-right text-gray-900">
                RD$ 1,000,000
              </td>
              <td className="px-4 py-4 text-sm text-right text-gray-900">
                RD$ 500,000
              </td>
              <td className="px-4 py-4 text-sm text-right font-medium text-gray-900">
                RD$ 1,500,000
              </td>
            </tr>
            <tr>
              <td className="px-4 py-4 text-sm text-gray-900">
                Utilidad neta del período
              </td>
              <td className="px-4 py-4 text-sm text-right text-gray-900">
                -
              </td>
              <td className="px-4 py-4 text-sm text-right text-green-600">
                RD$ {netIncome.toLocaleString('es-DO')}
              </td>
              <td className="px-4 py-4 text-sm text-right text-green-600">
                RD$ {netIncome.toLocaleString('es-DO')}
              </td>
            </tr>
            <tr>
              <td className="px-4 py-4 text-sm text-gray-900">
                Dividendos pagados
              </td>
              <td className="px-4 py-4 text-sm text-right text-gray-900">
                -
              </td>
              <td className="px-4 py-4 text-sm text-right text-red-600">
                (RD$ 50,000)
              </td>
              <td className="px-4 py-4 text-sm text-right text-red-600">
                (RD$ 50,000)
              </td>
            </tr>
            <tr className="bg-gray-50 font-medium">
              <td className="px-4 py-4 text-sm text-gray-900">
                Saldo al 31 de diciembre 2024
              </td>
              <td className="px-4 py-4 text-sm text-right text-gray-900">
                RD$ 1,000,000
              </td>
              <td className="px-4 py-4 text-sm text-right text-gray-900">
                RD$ {(500000 + netIncome - 50000).toLocaleString('es-DO')}
              </td>
              <td className="px-4 py-4 text-sm text-right text-gray-900">
                RD$ {(1500000 + netIncome - 50000).toLocaleString('es-DO')}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderReport = () => {
    switch (selectedReport) {
      case 'balance-sheet':
        return renderBalanceSheet();
      case 'income-statement':
        return renderIncomeStatement();
      case 'cash-flow':
        return renderCashFlow();
      case 'equity-changes':
        return renderEquityChanges();
      default:
        return renderBalanceSheet();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <BarChart3 className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Estados Financieros</h1>
            <p className="text-gray-600">Reportes financieros bajo NIIF</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Período
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="month"
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="w-4 h-4" />
            <span>Exportar PDF</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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
              <p className="text-sm font-medium text-gray-600">Pasivos Totales</p>
              <p className="text-2xl font-bold text-gray-900">
                RD$ {totalLiabilities.toLocaleString('es-DO')}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-red-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Patrimonio</p>
              <p className="text-2xl font-bold text-gray-900">
                RD$ {(totalEquity + netIncome).toLocaleString('es-DO')}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Utilidad Neta</p>
              <p className={`text-2xl font-bold ${netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                RD$ {netIncome.toLocaleString('es-DO')}
              </p>
            </div>
            <BarChart3 className={`w-8 h-8 ${netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`} />
          </div>
        </div>
      </div>

      {/* Report Selection */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {reports.map(report => (
            <button
              key={report.id}
              onClick={() => setSelectedReport(report.id)}
              className={`p-4 rounded-lg border-2 text-left transition-colors ${
                selectedReport === report.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <h3 className="font-medium text-gray-900 mb-1">{report.name}</h3>
              <p className="text-sm text-gray-600">{report.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Report Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {reports.find(r => r.id === selectedReport)?.name}
          </h2>
          <p className="text-gray-600">
            Al {new Date(selectedPeriod + '-01').toLocaleDateString('es-DO', { 
              year: 'numeric', 
              month: 'long' 
            })}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            (Expresado en Pesos Dominicanos - RD$)
          </p>
        </div>
        
        {renderReport()}
      </div>
    </div>
  );
};

export default FinancialReports;