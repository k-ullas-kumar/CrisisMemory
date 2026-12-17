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
  const [helpRequests, setHelpRequests] = useState(initial?.helpRequests ?? []);
  const [notifications, setNotifications] = useState(initial?.notifications ?? []);
  const [theme, setTheme] = useState(initial?.theme ?? 'dark');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentUser, knowledge, incidents, handovers, isAuthenticated, helpRequests, notifications, theme,
    }));
  }, [currentUser, knowledge, incidents, handovers, isAuthenticated, helpRequests, notifications, theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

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

  const sendHelpRequest = (incidentId, message) => {
    const incident = incidents.find(i => i.id === incidentId);
    if (!incident) return;
    const request = {
      id: uuid(),
      incidentId,
      incidentTitle: incident.title,
      requestedBy: currentUser.name,
      requestedByAvatar: currentUser.avatar,
      message,
      timestamp: new Date().toISOString(),
      responses: [],
      status: 'open',
    };
    setHelpRequests(prev => [request, ...prev]);
    // Create notification for all users
    const notification = {
      id: uuid(),
      type: 'help_request',
      title: `Help needed: ${incident.title}`,
      message: `${currentUser.name} is stuck and needs help — "${message}"`,
      from: currentUser.name,
      fromAvatar: currentUser.avatar,
      incidentId,
      helpRequestId: request.id,
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications(prev => [notification, ...prev]);
  };

  const respondToHelp = (helpRequestId, responseMessage) => {
    setHelpRequests(prev => prev.map(hr => hr.id === helpRequestId ? {
      ...hr,
      responses: [...hr.responses, {
        id: uuid(),
        from: currentUser.name,
        fromAvatar: currentUser.avatar,
        message: responseMessage,
        timestamp: new Date().toISOString(),
      }],
    } : hr));
    const hr = helpRequests.find(h => h.id === helpRequestId);
    if (hr) {
      const notification = {
        id: uuid(),
        type: 'help_response',
        title: `Response on: ${hr.incidentTitle}`,
        message: `${currentUser.name} responded to help request — "${responseMessage.slice(0, 80)}"`,
        from: currentUser.name,
        fromAvatar: currentUser.avatar,
        incidentId: hr.incidentId,
        helpRequestId,
        timestamp: new Date().toISOString(),
        read: false,
      };
      setNotifications(prev => [notification, ...prev]);
    }
  };

  const resolveHelpRequest = (helpRequestId) => {
    setHelpRequests(prev => prev.map(hr => hr.id === helpRequestId ? { ...hr, status: 'resolved' } : hr));
  };

  const markNotificationRead = (notificationId) => {
    setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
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

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{
      currentUser, users, knowledge, incidents, handovers, connections,
      isAuthenticated, login, logout,
      addKnowledge, addIncident, addHandover, searchKnowledge,
      setKnowledge, setIncidents,
      helpRequests, sendHelpRequest, respondToHelp, resolveHelpRequest,
      notifications, unreadCount, markNotificationRead, markAllNotificationsRead, clearNotifications,
      theme, toggleTheme,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
