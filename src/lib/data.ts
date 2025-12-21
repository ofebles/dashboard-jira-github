export interface Ticket {
  id: string;
  description: string;
  avatar: string; // URL or placeholder
  status: 'open' | 'in-progress' | 'to-review';
  isSafe?: boolean; // For "Filtering message with rules" vs "Health Check" styling nuances if needed
  flag?: boolean; // For the red flag icon
}

export const activeTickets: Ticket[] = [
  // Open Tickets
  { id: 'EOM-2862', description: 'OMM - EPG circuit breaker erro...', status: 'open', avatar: '' },
  { id: 'EOM-2869', description: 'OMM horizontal scaling - prepa...', status: 'open', avatar: 'https://cdn.pravatar.cc/150?u=1' },
  { id: 'ECA-71', description: 'ECA - refactor rendering mecha...', status: 'open', avatar: '' },
  { id: 'EOM-2758', description: 'Health Check OMM Service error', status: 'open', avatar: '' },
  { id: 'EOM-2816', description: 'Remove: Tag 142 (code cleanup)', status: 'open', avatar: '' },
  { id: 'REG-3720', description: 'CTR_DM - POM : Payment & Order...', status: 'open', avatar: '' },

  // In Progress
  { id: 'MDS-105', description: 'Filtering message with rules', status: 'in-progress', avatar: 'https://cdn.pravatar.cc/150?u=2' },
  { id: 'EOM-2887', description: '[SP28 RETRO] Analize the new a...', status: 'in-progress', avatar: 'https://cdn.pravatar.cc/150?u=3', flag: true },
  { id: 'VOP-38', description: '[KAIZEN SP25 RETRO] Introduce ...', status: 'in-progress', avatar: 'https://cdn.pravatar.cc/150?u=4' },
  { id: 'EOM-2895', description: '[S32 - RETRO] Review Team Agi...', status: 'in-progress', avatar: 'https://cdn.pravatar.cc/150?u=5' },
  { id: 'VOP-61', description: 'DRP Procedure', status: 'in-progress', avatar: 'https://cdn.pravatar.cc/150?u=6' },
  { id: 'VOP-62', description: 'Operability of the data throug...', status: 'in-progress', avatar: 'https://cdn.pravatar.cc/150?u=7' },

  // To Review
  { id: 'EOM-2936', description: 'Add MOET Initiation system(Cod...', status: 'to-review', avatar: 'https://cdn.pravatar.cc/150?u=8' },
  { id: 'EOM-2935', description: 'Problem sending email in case...', status: 'to-review', avatar: 'https://cdn.pravatar.cc/150?u=9', flag: true },
  { id: 'EOM-2860', description: 'OMM - Security Vulnerability -...', status: 'to-review', avatar: 'https://cdn.pravatar.cc/150?u=10', flag: true },
  { id: 'EOM-2934', description: 'OMM - EPG - Unrecoverable erro...', status: 'to-review', avatar: 'https://cdn.pravatar.cc/150?u=11' },
  { id: 'EPG-1117', description: 'EPG - PAM FX flow in PROD to be...', status: 'to-review', avatar: 'https://cdn.pravatar.cc/150?u=12' },
];

export const teamProgress = [
  { group: 'G1', tickets: 14, open: 0, inProgress: 1 },
  { group: 'G2', tickets: 6, open: 1, inProgress: 2 },
  { group: 'G3', tickets: 7, open: 0, inProgress: 1 },
  { group: 'G4', tickets: 11, open: 5, inProgress: 2 },
  { group: 'G5', tickets: 5, open: 0, inProgress: 1 }, // Assuming values based on visual bars
];

export const testResults = {
  epg: { success: 4, failed: 2 },
  obapi: { success: 5, failed: 1 },
  payments: { success: 3, failed: 3 }
};

export const metrics = [
  { category: 'PMA - Front', ioclq: '4.0.0', ctlo: '4.0.2' },
  { category: 'PMA - Mocks', ioclq: '4.0.0', ctlo: '4.0.2' },
  { category: 'PMA', ioclq: '3.0.0', ctlo: '3.0.1' },
  { category: 'VOP', ioclq: '4.0.0', ctlo: '4.0.2' },
];

export const facilitator = {
  name: 'Vinicius',
  role: 'S34 Facilitator',
  period: 'Dec 10 - Dec 23',
  avatar: 'https://cdn.pravatar.cc/150?u=vinicius'
};

export const crypto = {
  symbol: 'BTC',
  price: '€ 73,951',
  change: '(0.51%)'
};

export const weather = {
  date: 'Dec 18',
  tempRange: '18°C / 9°C',
  icon: 'sun-cloud'
};
