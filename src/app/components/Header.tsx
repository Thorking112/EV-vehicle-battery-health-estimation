import { Bell, Search, Menu, LogOut, Settings2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router';

export function Header() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-zinc-950 border-b border-zinc-800/50 flex items-center justify-between px-6 backdrop-blur-xl">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <button className="lg:hidden text-zinc-400 hover:text-white">
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-lg font-semibold text-white">Battery Health Dashboard</h2>
          <p className="text-xs text-zinc-500">Real-time monitoring and AI predictions</p>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800/50 rounded-lg px-4 py-2 w-64 hover:border-zinc-700/50 transition-all">
          <Search className="w-4 h-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-sm text-white placeholder:text-zinc-600 w-full"
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          onClick={() => navigate('/alerts')}
          className="relative p-2 hover:bg-zinc-900/50 rounded-lg transition-all group"
          title="Notifications"
        >
          <Bell className="w-5 h-5 text-zinc-400 group-hover:text-white" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full shadow-lg shadow-red-500/50 animate-pulse"></span>
        </button>

        {/* Actions Container */}
        <div className="flex items-center gap-2 pl-4 border-l border-zinc-800">
          <Link 
            to="/input" 
            className="p-2 text-zinc-400 hover:text-green-500 hover:bg-zinc-900/50 rounded-lg transition-all"
            title="Update Details"
          >
            <Settings2 className="w-5 h-5" />
          </Link>
          <button 
            onClick={() => signOut()}
            className="p-2 text-zinc-400 hover:text-red-500 hover:bg-zinc-900/50 rounded-lg transition-all"
            title="Log Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
