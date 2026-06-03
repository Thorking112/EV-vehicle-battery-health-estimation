import { 
  LayoutDashboard, 
  Battery, 
  LineChart, 
  Settings, 
  AlertCircle,
  History,
  Brain,
  FileText,
  Users,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

interface SidebarProps {
  activeItem?: string;
}

export function Sidebar({ activeItem }: SidebarProps = {}) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { user } = useAuth();
  
  const userEmail = user?.email || 'Guest User';
  const userName = userEmail.split('@')[0];
  const initials = userName.substring(0, 2).toUpperCase();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard', path: '/' },
    { icon: Battery, label: 'Battery Monitor', id: 'battery', path: '/battery-monitor' },
    { icon: LineChart, label: 'Analytics', id: 'analytics', path: '/analytics' },
    { icon: History, label: 'History', id: 'history', path: '/history' },
    { icon: Brain, label: 'AI Predictor', id: 'predict', path: '/predict' },
    { icon: AlertCircle, label: 'Alerts', id: 'alerts', path: '/alerts' },
    { icon: FileText, label: 'Reports', id: 'reports', path: '/reports' },
    { icon: Users, label: 'Fleet', id: 'fleet', path: '/fleet' },
    { icon: Settings, label: 'Settings', id: 'settings', path: '/settings' },
  ];

  return (
    <div 
      className={`bg-zinc-950 border-r border-zinc-800/50 h-screen flex flex-col transition-all duration-300 relative ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Collapse Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-8 z-10 w-6 h-6 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-full flex items-center justify-center transition-all hover:shadow-lg hover:shadow-blue-500/20"
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3 text-zinc-400" />
        ) : (
          <ChevronLeft className="w-3 h-3 text-zinc-400" />
        )}
      </button>

      {/* Logo */}
      <div className="p-6 border-b border-zinc-800/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/20">
            <Battery className="w-6 h-6 text-white" />
          </div>
          {!collapsed && (
            <div className="transition-opacity duration-300">
              <h1 className="font-semibold text-white">EV Battery</h1>
              <p className="text-xs text-zinc-400">Health System</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem ? item.id === activeItem : location.pathname === item.path;
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all relative group ${
                isActive
                  ? 'bg-gradient-to-r from-green-500/20 via-blue-500/20 to-purple-500/20 text-white shadow-lg shadow-green-500/10'
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-white'
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-blue-500/10 to-purple-500/10 rounded-lg blur-xl"></div>
              )}
              <Icon className={`w-5 h-5 relative z-10 ${isActive ? 'drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]' : ''}`} />
              {!collapsed && (
                <span className="text-sm font-medium relative z-10">{item.label}</span>
              )}
              {!isActive && (
                <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/5 rounded-lg transition-all"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-zinc-800/50">
          <div className="bg-zinc-900/50 backdrop-blur-sm rounded-lg p-4 border border-zinc-800/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-zinc-700 to-zinc-800 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-sm font-medium text-white">{initials}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate capitalize">{userName}</p>
                <p className="text-xs text-zinc-400 truncate">Admin</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}