
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { CRMData, Deal } from '../types';

interface Props {
  data: CRMData;
}

const Dashboard: React.FC<Props> = ({ data }) => {
  const totalPipeline = data.deals.reduce((sum, d) => sum + d.value, 0);
  const activeContacts = data.contacts.filter(c => c.status === 'Active').length;
  const closedWon = data.deals.filter(d => d.stage === 'Closed Won').length;

  const dealsByStage = data.deals.reduce((acc: any, deal) => {
    acc[deal.stage] = (acc[deal.stage] || 0) + deal.value;
    return acc;
  }, {});

  const chartData = Object.keys(dealsByStage).map(stage => ({
    name: stage,
    value: dealsByStage[stage]
  }));

  const COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#10b981', '#ef4444'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
              <i className="fa-solid fa-sack-dollar text-xl"></i>
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Total Pipeline</p>
              <h3 className="text-2xl font-bold">${totalPipeline.toLocaleString()}</h3>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-emerald-50 rounded-lg text-emerald-600">
              <i className="fa-solid fa-users text-xl"></i>
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Active Contacts</p>
              <h3 className="text-2xl font-bold">{activeContacts}</h3>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-amber-50 rounded-lg text-amber-600">
              <i className="fa-solid fa-trophy text-xl"></i>
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Deals Won</p>
              <h3 className="text-2xl font-bold">{closedWon}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h4 className="text-lg font-semibold mb-6">Pipeline Value by Stage</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} tick={{ fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} fontSize={12} tick={{ fill: '#64748b' }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h4 className="text-lg font-semibold mb-4">Recent Activities</h4>
          <div className="space-y-4 max-h-[256px] overflow-y-auto custom-scrollbar">
            {data.activities.slice(0, 5).map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 pb-3 border-b border-slate-50 last:border-0">
                <div className={`mt-1 p-2 rounded-full text-xs ${
                  activity.type === 'call' ? 'bg-blue-100 text-blue-600' :
                  activity.type === 'email' ? 'bg-purple-100 text-purple-600' :
                  'bg-slate-100 text-slate-600'
                }`}>
                  <i className={`fa-solid ${
                    activity.type === 'call' ? 'fa-phone' :
                    activity.type === 'email' ? 'fa-envelope' :
                    'fa-note-sticky'
                  }`}></i>
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">{activity.description}</p>
                  <p className="text-xs text-slate-500">
                    {new Date(activity.timestamp).toLocaleDateString()} at {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
