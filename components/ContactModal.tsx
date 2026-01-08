
import React, { useState } from 'react';
import { Contact, Deal } from '../types';
import { generateFollowUpEmail } from '../services/geminiService';

interface Props {
  contact: Contact;
  deals: Deal[];
  onClose: () => void;
}

const ContactModal: React.FC<Props> = ({ contact, deals, onClose }) => {
  const [emailText, setEmailText] = useState<string | null>(null);
  const [loadingEmail, setLoadingEmail] = useState(false);

  const contactDeals = deals.filter(d => d.contactId === contact.id);

  const handleGenerateEmail = async () => {
    setLoadingEmail(true);
    const text = await generateFollowUpEmail(contact, contactDeals[0]);
    setEmailText(text || '');
    setLoadingEmail(false);
  };

  const getStatusStyles = (status: Contact['status']) => {
    switch (status) {
      case 'Active': return 'bg-emerald-100 text-emerald-700';
      case 'Lead': return 'bg-blue-100 text-blue-700';
      case 'Passive': return 'bg-amber-100 text-amber-700';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center space-x-4">
            <div className="h-14 w-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
              {contact.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{contact.name}</h2>
              <p className="text-slate-500 font-medium">{contact.role} at {contact.company}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-all">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">AI Assistant</h3>
                <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                  <div className="flex items-center space-x-2 text-blue-700 font-semibold mb-3">
                    <i className="fa-solid fa-wand-magic-sparkles"></i>
                    <span>Smart Follow-up</span>
                  </div>
                  <p className="text-sm text-slate-600 mb-4">
                    Generate a personalized follow-up email based on recent interactions and active deals.
                  </p>
                  
                  {emailText ? (
                    <div className="bg-white rounded-lg p-4 border border-blue-200 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed shadow-sm">
                      {emailText}
                    </div>
                  ) : (
                    <button 
                      onClick={handleGenerateEmail}
                      disabled={loadingEmail}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50"
                    >
                      {loadingEmail ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-robot"></i>}
                      Generate Email Draft
                    </button>
                  )}
                </div>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Active Deals</h3>
                <div className="space-y-3">
                  {contactDeals.length > 0 ? contactDeals.map(deal => (
                    <div key={deal.id} className="p-4 rounded-xl border border-slate-200 flex items-center justify-between hover:border-blue-200 transition-all">
                      <div>
                        <p className="font-bold text-slate-900">{deal.title}</p>
                        <p className="text-sm text-slate-500">{deal.stage}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-blue-600">${deal.value.toLocaleString()}</p>
                        <p className="text-xs text-slate-400">Exp. {deal.expectedClose}</p>
                      </div>
                    </div>
                  )) : (
                    <p className="text-slate-500 text-sm italic">No active deals found.</p>
                  )}
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <section>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Contact Info</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-slate-400">Email Address</p>
                    <p className="text-sm font-medium text-slate-700">{contact.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Status</p>
                    <span className={`inline-block mt-1 px-2 py-0.5 rounded text-xs font-semibold uppercase ${getStatusStyles(contact.status)}`}>
                      {contact.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Last Contact</p>
                    <p className="text-sm font-medium text-slate-700">{contact.lastContact}</p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Recent Notes</h3>
                <div className="space-y-3">
                  {contact.notes.map((note, i) => (
                    <div key={i} className="p-3 bg-slate-50 rounded-lg text-sm text-slate-600 border border-slate-100">
                      {note}
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
