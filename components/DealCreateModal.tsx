
import React, { useState } from 'react';
import { Contact, Deal, DealStage } from '../types';

interface Props {
  contacts: Contact[];
  initialStage: DealStage;
  onClose: () => void;
  onSubmit: (deal: Deal) => void;
}

const DealCreateModal: React.FC<Props> = ({ contacts, initialStage, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    value: '',
    contactId: contacts[0]?.id || '',
    stage: initialStage,
    expectedClose: new Date().toISOString().split('T')[0],
    probability: 50
  });

  const stages: DealStage[] = ['Discovery', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newDeal: Deal = {
      id: `d-${Date.now()}`,
      title: formData.title,
      value: Number(formData.value),
      contactId: formData.contactId,
      stage: formData.stage,
      expectedClose: formData.expectedClose,
      probability: Number(formData.probability)
    };
    onSubmit(newDeal);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Create New Deal</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-all">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Deal Title</label>
            <input 
              required
              type="text"
              placeholder="e.g. Enterprise License Expansion"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Value ($)</label>
              <input 
                required
                type="number"
                placeholder="5000"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                value={formData.value}
                onChange={e => setFormData({ ...formData, value: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Expected Close</label>
              <input 
                required
                type="date"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                value={formData.expectedClose}
                onChange={e => setFormData({ ...formData, expectedClose: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Primary Contact</label>
            <select 
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
              value={formData.contactId}
              onChange={e => setFormData({ ...formData, contactId: e.target.value })}
            >
              {contacts.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.company})</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Stage</label>
              <select 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                value={formData.stage}
                onChange={e => setFormData({ ...formData, stage: e.target.value as DealStage })}
              >
                {stages.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Probability (%)</label>
              <input 
                type="number"
                min="0"
                max="100"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                value={formData.probability}
                onChange={e => setFormData({ ...formData, probability: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-xl font-semibold transition-all shadow-md shadow-blue-100"
            >
              Save Deal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DealCreateModal;
