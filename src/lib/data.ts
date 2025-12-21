export const kpiData = [
  { title: 'Active Sprints', value: '3', change: '+1', type: 'jira', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { title: 'Open PRs', value: '12', change: '-2', type: 'github', icon: 'M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.164 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.604 9.604 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.597 1.028 2.688 0 3.848-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z' },
  { title: 'Blockers', value: '2', change: '0', type: 'alert', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
  { title: 'Velocity', value: '45pts', change: '+12%', type: 'success', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' }
];

export const chartData = [
  { month: 'Week 1', mobile: 10, desktop: 30 },
  { month: 'Week 2', mobile: 25, desktop: 45 },
  { month: 'Week 3', mobile: 40, desktop: 60 },
  { month: 'Week 4', mobile: 35, desktop: 55 },
  { month: 'Week 5', mobile: 50, desktop: 80 },
  { month: 'Week 6', mobile: 65, desktop: 75 },
  { month: 'Week 7', mobile: 85, desktop: 95 },
];

export const recentActivity = [
  { id: 1, user: 'Ore', action: 'merged PR #420', time: '2h ago', status: 'completed' },
  { id: 2, user: 'Alice', action: 'moved TKT-101 to Done', time: '4h ago', status: 'completed' },
  { id: 3, user: 'Bob', action: 'commented on TKT-99', time: '5h ago', status: 'pending' },
];
