
import { CRMData } from './types';

export const INITIAL_DATA: CRMData = {
  contacts: [
    {
      id: 'c1',
      name: 'Sarah Jenkins',
      email: 'sarah.j@acmetech.com',
      company: 'Acme Tech',
      role: 'CTO',
      status: 'Active',
      lastContact: '2024-05-15',
      notes: ['Interested in enterprise license', 'Met at Web Summit']
    },
    {
      id: 'c2',
      name: 'Michael Chen',
      email: 'm.chen@globus.co',
      company: 'Globus Corp',
      role: 'Head of Sales',
      status: 'Lead',
      lastContact: '2024-05-18',
      notes: ['Follow up regarding Q3 budget']
    },
    {
      id: 'c3',
      name: 'Elena Rodriguez',
      email: 'elena@innovate.io',
      company: 'Innovate.io',
      role: 'Founder',
      status: 'Active',
      lastContact: '2024-05-20',
      notes: ['Very happy with current integration']
    }
  ],
  deals: [
    {
      id: 'd1',
      title: 'Enterprise License - Acme',
      value: 45000,
      contactId: 'c1',
      stage: 'Negotiation',
      expectedClose: '2024-06-30',
      probability: 75
    },
    {
      id: 'd2',
      title: 'API Integration - Globus',
      value: 12000,
      contactId: 'c2',
      stage: 'Discovery',
      expectedClose: '2024-07-15',
      probability: 20
    },
    {
      id: 'd3',
      title: 'Consulting Project - Innovate',
      value: 8500,
      contactId: 'c3',
      stage: 'Closed Won',
      expectedClose: '2024-05-10',
      probability: 100
    }
  ],
  activities: [
    {
      id: 'a1',
      type: 'call',
      timestamp: '2024-05-18T10:30:00Z',
      description: 'Discussed pricing tiers with Michael',
      contactId: 'c2'
    },
    {
      id: 'a2',
      type: 'email',
      timestamp: '2024-05-15T14:15:00Z',
      description: 'Sent proposal v2 to Sarah',
      contactId: 'c1'
    }
  ]
};

export const STAGES: { [key: string]: string } = {
  'Discovery': 'bg-blue-100 text-blue-700 border-blue-200',
  'Proposal': 'bg-purple-100 text-purple-700 border-purple-200',
  'Negotiation': 'bg-amber-100 text-amber-700 border-amber-200',
  'Closed Won': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Closed Lost': 'bg-rose-100 text-rose-700 border-rose-200'
};
