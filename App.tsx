
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ContactList from './components/ContactList';
import Pipeline from './components/Pipeline';
import ContactModal from './components/ContactModal';
import { INITIAL_DATA } from './constants';
import { Contact, Deal, Activity } from './types';

type View = 'dashboard' | 'contacts' | 'pipeline' | 'activities';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [data, setData] = useState(INITIAL_DATA);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const handleAddDeal = (newDeal: Deal) => {
    setData(prev => ({
      ...prev,
      deals: [...prev.deals, newDeal]
    }));
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard data={data} />;
      case 'contacts':
        return <ContactList contacts={data.contacts} onSelect={setSelectedContact} />;
      case 'pipeline':
        return <Pipeline deals={data.deals} contacts={data.contacts} onAddDeal={handleAddDeal} />;
      default:
        return <div className="p-10 text-center text-slate-400">Coming soon...</div>;
    }
  };

  const getHeaderTitle = () => {
    switch (currentView) {
      case 'dashboard': return 'Sales Overview';
      case 'contacts': return 'Contacts';
      case 'pipeline': return 'Sales Pipeline';
      case 'activities': return 'Recent Activities';
      default: return 'CRM Pro';
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-8 sticky top-0 z-30">
          <h1 className="text-xl font-bold text-slate-900">{getHeaderTitle()}</h1>
          
          <div className="flex items-center space-x-6">
            <div className="relative">
              <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="bg-slate-100 border-0 rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 w-64 transition-all"
              />
            </div>
            <button className="relative p-2 text-slate-400 hover:text-slate-600">
              <i className="fa-solid fa-bell"></i>
              <span className="absolute top-1 right-1 h-2 w-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm border border-indigo-200">
              JD
            </div>
          </div>
        </header>

        <div className="p-8 flex-1">
          {renderContent()}
        </div>
      </main>

      {selectedContact && (
        <ContactModal 
          contact={selectedContact} 
          deals={data.deals} 
          onClose={() => setSelectedContact(null)} 
        />
      )}
    </div>
  );
};

export default App;
