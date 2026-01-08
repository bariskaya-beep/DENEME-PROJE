
import React, { useState } from 'react';
import { Deal, Contact, DealStage } from '../types';
import { STAGES } from '../constants';
import DealCreateModal from './DealCreateModal';

interface Props {
  deals: Deal[];
  contacts: Contact[];
  onAddDeal: (deal: Deal) => void;
}

const Pipeline: React.FC<Props> = ({ deals, contacts, onAddDeal }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [initialStage, setInitialStage] = useState<DealStage>('Discovery');
  
  const stagesList: DealStage[] = ['Discovery', 'Proposal', 'Negotiation', 'Closed Won'];

  const openModal = (stage: DealStage = 'Discovery') => {
    setInitialStage(stage);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-sm font-medium text-slate-500">Sales Opportunities</h2>
          <p className="text-2xl font-bold text-slate-900">Manage Pipeline</p>
        </div>
        <button 
          onClick={() => openModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-200 transition-all flex items-center gap-2 group"
        >
          <i className="fa-solid fa-plus transition-transform group-hover:rotate-90"></i>
          Add New Deal
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pb-4 custom-scrollbar">
        {stagesList.map((stage) => {
          const stageDeals = deals.filter(d => d.stage === stage);
          const stageTotal = stageDeals.reduce((sum, d) => sum + d.value, 0);

          return (
            <div key={stage} className="min-w-[280px]">
              <div className="flex items-center justify-between mb-4 px-2">
                <h5 className="font-semibold text-slate-700 flex items-center gap-2">
                  {stage}
                  <span className="text-xs font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{stageDeals.length}</span>
                </h5>
                <span className="text-sm font-bold text-slate-500">${stageTotal.toLocaleString()}</span>
              </div>
              
              <div className="space-y-4 bg-slate-100/50 p-3 rounded-xl min-h-[500px]">
                {stageDeals.map((deal) => {
                  const contact = contacts.find(c => c.id === deal.contactId);
                  return (
                    <div key={deal.id} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                      <h6 className="font-semibold text-slate-900 mb-1 leading-tight">{deal.title}</h6>
                      <div className="flex items-center space-x-2 mb-3">
                        <div className="h-5 w-5 rounded-full bg-blue-100 text-[10px] flex items-center justify-center text-blue-600 font-bold uppercase">
                          {contact?.name.charAt(0)}
                        </div>
                        <span className="text-xs text-slate-500 truncate">{contact?.company}</span>
                      </div>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <span className="font-bold text-slate-900">${deal.value.toLocaleString()}</span>
                        <div className="flex items-center space-x-1">
                          <i className="fa-solid fa-calendar-days text-[10px] text-slate-400"></i>
                          <span className="text-[10px] text-slate-500">{new Date(deal.expectedClose).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                        </div>
                      </div>

                      <div className="mt-3 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            deal.probability > 70 ? 'bg-emerald-500' :
                            deal.probability > 30 ? 'bg-amber-500' : 'bg-blue-500'
                          }`}
                          style={{ width: `${deal.probability}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
                
                <button 
                  onClick={() => openModal(stage)}
                  className="w-full py-2 border-2 border-dashed border-slate-200 rounded-lg text-slate-400 hover:text-slate-600 hover:border-slate-300 transition-all flex items-center justify-center gap-2 text-sm font-medium"
                >
                  <i className="fa-solid fa-plus text-xs"></i> Add Deal
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <DealCreateModal 
          contacts={contacts} 
          initialStage={initialStage}
          onClose={() => setIsModalOpen(false)}
          onSubmit={(deal) => {
            onAddDeal(deal);
            setIsModalOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default Pipeline;
