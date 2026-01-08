
export type Contact = {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
  status: 'Lead' | 'Active' | 'Churned' | 'Passive';
  lastContact: string;
  notes: string[];
};

export type DealStage = 'Discovery' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost';

export type Deal = {
  id: string;
  title: string;
  value: number;
  contactId: string;
  stage: DealStage;
  expectedClose: string;
  probability: number;
};

export type Activity = {
  id: string;
  type: 'email' | 'call' | 'meeting' | 'note';
  timestamp: string;
  description: string;
  contactId: string;
};

export type CRMData = {
  contacts: Contact[];
  deals: Deal[];
  activities: Activity[];
};
