import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, Database, Shield, Bell, Globe } from 'lucide-react';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    // General Settings
    companyName: 'Empresa Ejemplo S.R.L.',
    companyRnc: '131-12345-6',
    companyAddress: 'Av. Winston Churchill, Santo Domingo',
    companyPhone: '(809) 555-0123',
    companyEmail: 'info@empresa.com.do',
    fiscalYear: '2024',
    baseCurrency: 'DOP',
    
    // Accounting Settings
    accountingMethod: 'accrual',
    deprecationMethod: 'straight-line',
    inventoryMethod: 'fifo',
    enableMultiCurrency: false,
    enableCostCenters: true,
    autoPostJournalEntries: false,
    
    // Tax Settings
    itbisRate: 18,
    isrRate: 27,
    enableDgiiIntegration: true,
    dgiiCertificatePath: '/certificates/dgii-cert.p12',
    dgiiEnvironment: 'production',
    
    // Security Settings
    enableTwoFactor: false,
    sessionTimeout: 30,
    passwordMinLength: 8,
    enableAuditLog: true,
    enableLoginNotifications: true,
    
    // Notification Settings
    emailNotifications: true,
    reportReminders: true,
    backupNotifications: true,
    systemAlerts: true,
    
    // Backup Settings
    autoBackup: true,
    backupFrequency: 'daily',
    backupRetention: 30,
    backupLocation: 'cloud'
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    // In a real app, this would save to backend
    alert('Configuración guardada exitosamente');
  };

  const tabs = [
    { id: 'general', name: 'General', icon: SettingsIcon },
    { id: 'accounting', name: 'Contabilidad', icon: Database },
    { id: 'security', name: 'Seguridad', icon: Shield },
    { id: 'notifications', name: 'Notificaciones', icon: Bell },
    { id: 'system', name: 'Sistema', icon: Globe }
  ];

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Información de la Empresa</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre de la Empresa
            </label>
            <input
              type="text"
              value={settings.companyName}
              onChange={(e) => handleSettingChange('companyName', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              RNC
            </label>
            <input
              type="text"
              value={settings.companyRnc}
              onChange={(e) => handleSettingChange('companyRnc', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Dirección
            </label>
            <input
              type="text"
              value={settings.companyAddress}
              onChange={(e) => handleSettingChange('companyAddress', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Teléfono
            </label>
            <input
              type="text"
              value={settings.companyPhone}
              onChange={(e) => handleSettingChange('companyPhone', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={settings.companyEmail}
              onChange={(e) => handleSettingChange('companyEmail', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Configuración Fiscal</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Año Fiscal
            </label>
            <select
              value={settings.fiscalYear}
              onChange={(e) => handleSettingChange('fiscalYear', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="2024">2024</option>
              <option value="2025">2025</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Moneda Base
            </label>
            <select
              value={settings.baseCurrency}
              onChange={(e) => handleSettingChange('baseCurrency', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="DOP">Peso Dominicano (DOP)</option>
              <option value="USD">Dólar Americano (USD)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAccountingSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Métodos Contables</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Método Contable
            </label>
            <select
              value={settings.accountingMethod}
              onChange={(e) => handleSettingChange('accountingMethod', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="accrual">Base Devengado</option>
              <option value="cash">Base Efectivo</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Método de Depreciación
            </label>
            <select
              value={settings.deprecationMethod}
              onChange={(e) => handleSettingChange('deprecationMethod', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="straight-line">Línea Recta</option>
              <option value="declining-balance">Saldo Decreciente</option>
              <option value="units-production">Unidades de Producción</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Método de Inventario
            </label>
            <select
              value={settings.inventoryMethod}
              onChange={(e) => handleSettingChange('inventoryMethod', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="fifo">FIFO (Primero en Entrar, Primero en Salir)</option>
              <option value="lifo">LIFO (Último en Entrar, Primero en Salir)</option>
              <option value="average">Promedio Ponderado</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Opciones Avanzadas</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Habilitar Multi-moneda</label>
              <p className="text-xs text-gray-500">Permite transacciones en múltiples monedas</p>
            </div>
            <input
              type="checkbox"
              checked={settings.enableMultiCurrency}
              onChange={(e) => handleSettingChange('enableMultiCurrency', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Habilitar Centros de Costos</label>
              <p className="text-xs text-gray-500">Permite asignar gastos a centros de costos</p>
            </div>
            <input
              type="checkbox"
              checked={settings.enableCostCenters}
              onChange={(e) => handleSettingChange('enableCostCenters', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Auto-registrar Asientos</label>
              <p className="text-xs text-gray-500">Registra automáticamente los asientos al crearlos</p>
            </div>
            <input
              type="checkbox"
              checked={settings.autoPostJournalEntries}
              onChange={(e) => handleSettingChange('autoPostJournalEntries', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Configuración de Seguridad</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Autenticación de Dos Factores</label>
              <p className="text-xs text-gray-500">Requiere código adicional para iniciar sesión</p>
            </div>
            <input
              type="checkbox"
              checked={settings.enableTwoFactor}
              onChange={(e) => handleSettingChange('enableTwoFactor', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tiempo de Sesión (minutos)
            </label>
            <input
              type="number"
              value={settings.sessionTimeout}
              onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
              className="w-32 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="5"
              max="480"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Longitud Mínima de Contraseña
            </label>
            <input
              type="number"
              value={settings.passwordMinLength}
              onChange={(e) => handleSettingChange('passwordMinLength', parseInt(e.target.value))}
              className="w-32 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="6"
              max="20"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Registro de Auditoría</label>
              <p className="text-xs text-gray-500">Registra todas las actividades del sistema</p>
            </div>
            <input
              type="checkbox"
              checked={settings.enableAuditLog}
              onChange={(e) => handleSettingChange('enableAuditLog', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Notificaciones de Inicio de Sesión</label>
              <p className="text-xs text-gray-500">Envía email cuando un usuario inicia sesión</p>
            </div>
            <input
              type="checkbox"
              checked={settings.enableLoginNotifications}
              onChange={(e) => handleSettingChange('enableLoginNotifications', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Configuración DGII</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tasa ITBIS (%)
            </label>
            <input
              type="number"
              value={settings.itbisRate}
              onChange={(e) => handleSettingChange('itbisRate', parseFloat(e.target.value))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="0"
              max="100"
              step="0.1"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tasa ISR (%)
            </label>
            <input
              type="number"
              value={settings.isrRate}
              onChange={(e) => handleSettingChange('isrRate', parseFloat(e.target.value))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="0"
              max="100"
              step="0.1"
            />
          </div>
          
          <div className="md:col-span-2">
            <div className="flex items-center justify-between mb-2">
              <div>
                <label className="text-sm font-medium text-gray-700">Integración DGII</label>
                <p className="text-xs text-gray-500">Habilita envío automático de reportes a DGII</p>
              </div>
              <input
                type="checkbox"
                checked={settings.enableDgiiIntegration}
                onChange={(e) => handleSettingChange('enableDgiiIntegration', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
            </div>
          </div>
          
          {settings.enableDgiiIntegration && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ruta del Certificado
                </label>
                <input
                  type="text"
                  value={settings.dgiiCertificatePath}
                  onChange={(e) => handleSettingChange('dgiiCertificatePath', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ambiente DGII
                </label>
                <select
                  value={settings.dgiiEnvironment}
                  onChange={(e) => handleSettingChange('dgiiEnvironment', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="test">Pruebas</option>
                  <option value="production">Producción</option>
                </select>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Preferencias de Notificaciones</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Notificaciones por Email</label>
              <p className="text-xs text-gray-500">Recibir notificaciones importantes por correo</p>
            </div>
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Recordatorios de Reportes</label>
              <p className="text-xs text-gray-500">Recordatorios de vencimientos de reportes fiscales</p>
            </div>
            <input
              type="checkbox"
              checked={settings.reportReminders}
              onChange={(e) => handleSettingChange('reportReminders', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Notificaciones de Respaldo</label>
              <p className="text-xs text-gray-500">Estado de respaldos automáticos</p>
            </div>
            <input
              type="checkbox"
              checked={settings.backupNotifications}
              onChange={(e) => handleSettingChange('backupNotifications', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Alertas del Sistema</label>
              <p className="text-xs text-gray-500">Alertas de errores y eventos importantes</p>
            </div>
            <input
              type="checkbox"
              checked={settings.systemAlerts}
              onChange={(e) => handleSettingChange('systemAlerts', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderSystemSettings = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Configuración de Respaldos</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-700">Respaldo Automático</label>
              <p className="text-xs text-gray-500">Crear respaldos automáticos de la base de datos</p>
            </div>
            <input
              type="checkbox"
              checked={settings.autoBackup}
              onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
          
          {settings.autoBackup && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Frecuencia de Respaldo
                </label>
                <select
                  value={settings.backupFrequency}
                  onChange={(e) => handleSettingChange('backupFrequency', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="hourly">Cada Hora</option>
                  <option value="daily">Diario</option>
                  <option value="weekly">Semanal</option>
                  <option value="monthly">Mensual</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Retención de Respaldos (días)
                </label>
                <input
                  type="number"
                  value={settings.backupRetention}
                  onChange={(e) => handleSettingChange('backupRetention', parseInt(e.target.value))}
                  className="w-32 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="1"
                  max="365"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ubicación de Respaldo
                </label>
                <select
                  value={settings.backupLocation}
                  onChange={(e) => handleSettingChange('backupLocation', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="local">Local</option>
                  <option value="cloud">Nube</option>
                  <option value="both">Ambos</option>
                </select>
              </div>
            </>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Información del Sistema</h3>
        <div className="bg-gray-50 p-4 rounded-lg space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Versión del Sistema:</span>
            <span className="text-sm font-medium text-gray-900">v2.1.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Base de Datos:</span>
            <span className="text-sm font-medium text-gray-900">PostgreSQL 14.2</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Último Respaldo:</span>
            <span className="text-sm font-medium text-gray-900">15/12/2024 02:00 AM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">Espacio Utilizado:</span>
            <span className="text-sm font-medium text-gray-900">2.3 GB</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralSettings();
      case 'accounting':
        return renderAccountingSettings();
      case 'security':
        return renderSecuritySettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'system':
        return renderSystemSettings();
      default:
        return renderGeneralSettings();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <SettingsIcon className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Configuración del Sistema</h1>
            <p className="text-gray-600">Gestión de configuraciones y preferencias</p>
          </div>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>Guardar Cambios</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default Settings;