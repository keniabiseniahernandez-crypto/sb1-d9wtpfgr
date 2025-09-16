import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AccountingProvider } from './context/AccountingContext';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ChartOfAccounts from './pages/ChartOfAccounts';
import GeneralJournal from './pages/GeneralJournal';
import GeneralLedger from './pages/GeneralLedger';
import BankReconciliation from './pages/BankReconciliation';
import TaxReports from './pages/TaxReports';
import FinancialReports from './pages/FinancialReports';
import AuditTrail from './pages/AuditTrail';
import CostCenters from './pages/CostCenters';
import Credits from './pages/Credits';
import UserManagement from './pages/UserManagement';
import Settings from './pages/Settings';
import Login from './pages/Login';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <AccountingProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="chart-of-accounts" element={<ChartOfAccounts />} />
              <Route path="general-journal" element={<GeneralJournal />} />
              <Route path="general-ledger" element={<GeneralLedger />} />
              <Route path="bank-reconciliation" element={<BankReconciliation />} />
              <Route path="tax-reports" element={<TaxReports />} />
              <Route path="financial-reports" element={<FinancialReports />} />
              <Route path="audit-trail" element={<AuditTrail />} />
              <Route path="cost-centers" element={<CostCenters />} />
              <Route path="credits" element={<Credits />} />
              <Route path="user-management" element={<UserManagement />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </Router>
      </AccountingProvider>
    </AuthProvider>
  );
}

export default App;