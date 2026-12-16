import { createContext, useContext, useState, useEffect } from 'react';
import { sampleKnowledge, sampleIncidents, sampleHandovers, sampleUsers, knowledgeConnections } from '../data/seedData';
import { v4 as uuid } from 'uuid';

const AppContext = createContext();

const STORAGE_KEY = 'crisisMemory';

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch { /* ignore */ }
  return null;
}

export function AppProvider({ children }) {
  const initial = loadState();

  const [currentUser, setCurrentUser] = useState(initial?.currentUser ?? sampleUsers[0]);
  const [knowledge, setKnowledge] = useState(initial?.knowledge ?? sampleKnowledge);
  const [incidents, setIncidents] = useState(initial?.incidents ?? sampleIncidents);
  const [handovers, setHandovers] = useState(initial?.handovers ?? sampleHandovers);
  const [users] = useState(sampleUsers);
  const [connections] = useState(knowledgeConnections);
  const [isAuthenticated, setIsAuthenticated] = useState(initial?.isAuthenticated ?? false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentUser, knowledge, incidents, handovers, isAuthenticated,
    }));
  }, [currentUser, knowledge, incidents, handovers, isAuthenticated]);

  const login = (email, password) => {
    const user = users.find(u => u.email === email);
    if (user && password.length >= 4) {
      setCurrentUser(user);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const addKnowledge = (item) => {
    setKnowledge(prev => [{ ...item, id: uuid(), createdAt: new Date().toISOString().slice(0, 10), updatedAt: new Date().toISOString().slice(0, 10), views: 0, version: 1, linkedIncidents: [] }, ...prev]);
  };

  const addIncident = (item) => {
    setIncidents(prev => [{ ...item, id: uuid(), dateReported: new Date().toISOString().slice(0, 10) }, ...prev]);
  };

  const addHandover = (item) => {
    setHandovers(prev => [{ ...item, id: uuid(), date: new Date().toISOString().slice(0, 10) }, ...prev]);
  };

  const searchKnowledge = (query) => {
    const q = query.toLowerCase();
    const results = [];
    knowledge.forEach(k => {
      if (k.title.toLowerCase().includes(q) || k.description.toLowerCase().includes(q) || k.content.toLowerCase().includes(q) || k.tags.some(t => t.includes(q))) {
        results.push({ ...k, type: 'knowledge' });
      }
    });
    incidents.forEach(i => {
      if (i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q) || i.solution?.toLowerCase().includes(q) || i.tags.some(t => t.includes(q))) {
        results.push({ ...i, type: 'incident' });
      }
    });
    handovers.forEach(h => {
      if (h.title.toLowerCase().includes(q) || h.notes?.toLowerCase().includes(q)) {
        results.push({ ...h, type: 'handover' });
      }
    });
    return results;
  };

  return (
    <AppContext.Provider value={{
      currentUser, users, knowledge, incidents, handovers, connections,
      isAuthenticated, login, logout,
      addKnowledge, addIncident, addHandover, searchKnowledge,
      setKnowledge, setIncidents,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
