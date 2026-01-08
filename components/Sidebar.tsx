
import React from 'react';

type View = 'dashboard' | 'contacts' | 'pipeline' | 'activities';

interface Props {
  currentView: View;
  setView: (view: View) => void;
}

const Sidebar: React.FC<Props> = ({ currentView, setView }) => {
  const navItems: { id: View; icon: string; label: string }[] = [
    { id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' },
    { id: 'contacts', icon: 'fa-address-book', label: 'Contacts' },
    { id: 'pipeline', icon: 'fa-layer-group', label: 'Pipeline' },
    { id: 'activities', icon: 'fa-clock-rotate-left', label: 'Activities' },
  ];

  return (
    <aside className="w-64 border-r border-slate-200 bg-white flex flex-col sticky top-0 h-screen z-40">
      <div className="p-8">
        <div className="flex items-center space-x-3 text-blue-600 mb-8">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <i className="fa-solid fa-gem text-xl"></i>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">GeminiCRM</span>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                currentView === item.id
                  ? 'bg-blue-50 text-blue-600 font-semibold'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <i className={`fa-solid ${item.icon} text-lg`}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 border-t border-slate-100">
        <div className="bg-slate-900 rounded-2xl p-4 text-white">
          <div className="flex items-center space-x-2 text-indigo-400 mb-2">
            <i className="fa-solid fa-bolt-lightning text-xs"></i>
            <span className="text-[10px] font-bold uppercase tracking-widest">AI Power Active</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed mb-3">
            Using Gemini 3 Flash to optimize your sales outreach.
          </p>
          <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 w-2/3"></div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
