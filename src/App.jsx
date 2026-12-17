import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import KnowledgeVault from './pages/KnowledgeVault';
import Incidents from './pages/Incidents';
import SmartSearch from './pages/SmartSearch';
import Handover from './pages/Handover';
import KnowledgeMap from './pages/KnowledgeMap';
import Analytics from './pages/Analytics';
import AdminPanel from './pages/AdminPanel';
import HelpCenter from './pages/HelpCenter';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/vault" element={<KnowledgeVault />} />
            <Route path="/incidents" element={<Incidents />} />
            <Route path="/help-center" element={<HelpCenter />} />
            <Route path="/search" element={<SmartSearch />} />
            <Route path="/handover" element={<Handover />} />
            <Route path="/knowledge-map" element={<KnowledgeMap />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
