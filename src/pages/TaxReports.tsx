import React, { useState } from 'react';
import { Receipt, Download, Send, Calendar, FileText, AlertCircle } from 'lucide-react';

const TaxReports: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('2024-12');
  const [selectedReport, setSelectedReport] = useState('606');

  const reports = [
    {
      code: '606',
      name: 'Reporte 606 - Compras y Servicios',
      description: 'Reporte de compras y servicios recibidos',
      status: 'ready',
      lastGenerated: '2024-12-15',
      records: 45
    },
    {
      code: '607',
      name: 'Reporte 607 - Ventas',
      description: 'Reporte de ventas y servicios prestados',
      status: 'ready',
      lastGenerated: '2024-12-15',
      records: 32
    },
    {
      code: '608',
      name: 'Reporte 608 - Cancelaciones',
      description: 'Reporte de cancelaciones de comprobantes',
      status: 'pending',
      lastGenerated: null,
      records: 0
    },
    {
      code: '609',
      name: 'Reporte 609 - Pagos al Exterior',
      description: 'Reporte de pagos realizados al exterior',
      status: 'pending',
      lastGenerated: null,
      records: 0
    },
    {
      code: 'IT1',
      name: 'IT-1 - Declaración Jurada ISR',
      description: 'Declaración del Impuesto Sobre la Renta',
      status: 'draft',
      lastGenerated: '2024-12-10',
      records: 1
    },
    {
      code: 'IR1',
      name: 'IR-1 - Retenciones ISR',
      description: 'Reporte de retenciones del ISR',
      status: 'ready',
      lastGenerated: '2024-12-14',
      records: 12
    },
    {
      code: 'IR2',
      name: 'IR-2 - Retenciones ITBIS',
      description: 'Reporte de retenciones del ITBIS',
      status: 'ready',
      lastGenerated: '2024-12-14',
      records: 8
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-amber-100 text-amber-800';
      case 'pending': return 'bg-red-100 text-red-800';
      case 'sent': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ready': return 'Listo';
      case 'draft': return 'Borrador';
      case 'pending': return 'Pendiente';
      case 'sent': return 'Enviado';
      default: return 'Desconocido';
    }
  };

  const handleGenerate = (reportCode: string) => {
    alert(`Generando reporte ${reportCode} para el período ${selectedPeriod}`);
  };

  const handleSend = (reportCode: string) => {
    if (confirm(`¿Está seguro de enviar el reporte ${reportCode} a la DGII?`)) {
      alert(`Enviando reporte ${reportCode} a la DGII...`);
    }
  };

  const handleDownload = (reportCode: string) => {
    alert(`Descargando reporte ${reportCode}...`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Receipt className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reportes Fiscales DGII</h1>
            <p className="text-gray-600">Generación y envío de reportes tributarios</p>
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
        </div>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Reportes Listos</p>
              <p className="text-2xl font-bold text-green-600">
                {reports.filter(r => r.status === 'ready').length}
              </p>
            </div>
            <FileText className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">En Borrador</p>
              <p className="text-2xl font-bold text-amber-600">
                {reports.filter(r => r.status === 'draft').length}
              </p>
            </div>
            <FileText className="w-8 h-8 text-amber-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pendientes</p>
              <p className="text-2xl font-bold text-red-600">
                {reports.filter(r => r.status === 'pending').length}
              </p>
            </div>
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Registros</p>
              <p className="text-2xl font-bold text-blue-600">
                {reports.reduce((sum, r) => sum + r.records, 0)}
              </p>
            </div>
            <Receipt className="w-8 h-8 text-blue-600" />
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Reportes Tributarios - Período {selectedPeriod}
          </h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Reporte
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Descripción
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Registros
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Última Generación
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reports.map(report => (
                <tr key={report.code} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-blue-600 font-bold text-sm">{report.code}</span>
                      </div>
                      <div className="font-medium text-gray-900">{report.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {report.description}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900">
                    {report.records}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(report.status)}`}>
                      {getStatusText(report.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {report.lastGenerated ? 
                      new Date(report.lastGenerated).toLocaleDateString('es-DO') : 
                      'Nunca'
                    }
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        onClick={() => handleGenerate(report.code)}
                        className="text-blue-600 hover:text-blue-900"
                        title="Generar reporte"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                      
                      {report.status === 'ready' && (
                        <>
                          <button
                            onClick={() => handleDownload(report.code)}
                            className="text-green-600 hover:text-green-900"
                            title="Descargar"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleSend(report.code)}
                            className="text-purple-600 hover:text-purple-900"
                            title="Enviar a DGII"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* DGII Connection Status */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Estado de Conexión DGII</h3>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-600 font-medium">Conectado</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm font-medium text-gray-700">Certificado Digital</p>
            <p className="text-sm text-gray-600 mt-1">Válido hasta: 15/06/2025</p>
            <p className="text-xs text-green-600 mt-1">✓ Activo</p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm font-medium text-gray-700">Último Envío</p>
            <p className="text-sm text-gray-600 mt-1">Reporte 607 - 14/12/2024</p>
            <p className="text-xs text-green-600 mt-1">✓ Exitoso</p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm font-medium text-gray-700">Próximo Vencimiento</p>
            <p className="text-sm text-gray-600 mt-1">IT-1 - 31/01/2025</p>
            <p className="text-xs text-amber-600 mt-1">⚠ 47 días restantes</p>
          </div>
        </div>
      </div>

      {/* Compliance Alerts */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-3">
          <AlertCircle className="w-5 h-5 text-amber-600" />
          <h3 className="text-sm font-medium text-amber-900">Alertas de Cumplimiento</h3>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between bg-white p-3 rounded border">
            <div>
              <p className="text-sm text-gray-900 font-medium">Reporte 608 pendiente de generación</p>
              <p className="text-xs text-gray-500">Debe generarse antes del 20 de cada mes</p>
            </div>
            <button
              onClick={() => handleGenerate('608')}
              className="px-3 py-1 bg-amber-600 text-white text-xs rounded hover:bg-amber-700 transition-colors"
            >
              Generar Ahora
            </button>
          </div>
          
          <div className="flex items-center justify-between bg-white p-3 rounded border">
            <div>
              <p className="text-sm text-gray-900 font-medium">IT-1 en borrador</p>
              <p className="text-xs text-gray-500">Revisar y finalizar declaración anual</p>
            </div>
            <button
              onClick={() => handleGenerate('IT1')}
              className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
            >
              Revisar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaxReports;