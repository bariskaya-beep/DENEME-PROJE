
import React from 'react';
import { Contact } from '../types';

interface Props {
  contacts: Contact[];
  onSelect: (contact: Contact) => void;
}

const ContactList: React.FC<Props> = ({ contacts, onSelect }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company & Role</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Last Contact</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {contacts.map((contact) => (
              <tr 
                key={contact.id} 
                className="hover:bg-slate-50 cursor-pointer transition-colors"
                onClick={() => onSelect(contact)}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold uppercase">
                      {contact.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{contact.name}</p>
                      <p className="text-sm text-slate-500">{contact.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-slate-900 font-medium">{contact.company}</p>
                  <p className="text-sm text-slate-500">{contact.role}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    contact.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
                    contact.status === 'Lead' ? 'bg-blue-100 text-blue-700' :
                    contact.status === 'Passive' ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {contact.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {contact.lastContact}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                    <i className="fa-solid fa-ellipsis-vertical"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ContactList;
