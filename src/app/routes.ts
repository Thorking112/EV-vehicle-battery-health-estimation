import { createBrowserRouter } from 'react-router';
import { Root } from './Root';
import { Dashboard } from './pages/Dashboard';
import { BatteryMonitor } from './pages/BatteryMonitor';
import { Analytics } from './pages/Analytics';
import { History } from './pages/History';
import { Alerts } from './pages/Alerts';
import { Reports } from './pages/Reports';
import { Fleet } from './pages/Fleet';
import { Settings } from './pages/Settings';
import { Login } from './pages/Login';
import { SignUp } from './pages/SignUp';
import { InputData } from './pages/InputData';
import { AIPrediction } from './pages/AIPrediction';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: 'battery-monitor', Component: BatteryMonitor },
      { path: 'analytics', Component: Analytics },
      { path: 'history', Component: History },
      { path: 'alerts', Component: Alerts },
      { path: 'reports', Component: Reports },
      { path: 'fleet', Component: Fleet },
      { path: 'settings', Component: Settings },
      { path: 'input', Component: InputData },
      { path: 'predict', Component: AIPrediction },
    ],
  },
  { path: '/login', Component: Login },
  { path: '/signup', Component: SignUp },
]);
