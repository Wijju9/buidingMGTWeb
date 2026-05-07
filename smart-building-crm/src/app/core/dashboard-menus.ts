import { MenuItem } from '../models/menu.model';

export const DashboardMenus: MenuItem[] = [
  { title: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
  { title: 'Complaints', icon: 'report_problem', route: '/complaints' },
  { title: 'Billing', icon: 'account_balance_wallet', route: '/billing' },
  { title: 'Visitors', icon: 'badge', route: '/visitors' },
  { title: 'Vehicles', icon: 'directions_car', route: '/vehicles' },
  { title: 'Family Members', icon: 'group', route: '/family-members' },
  { title: 'Staff', icon: 'engineering', route: '/staff' },
  { title: 'Security', icon: 'security', route: '/security' },
  { title: 'Parking', icon: 'local_parking', route: '/parking' },
  { title: 'Amenities', icon: 'event_available', route: '/amenities' },
  { title: 'Reports', icon: 'bar_chart', route: '/reports' },
  { title: 'Settings', icon: 'settings', route: '/settings' }
];
