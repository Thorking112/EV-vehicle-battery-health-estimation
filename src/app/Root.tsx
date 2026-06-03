import { Outlet, Navigate } from 'react-router';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { useAuth } from './contexts/AuthContext';
import { Loader2 } from 'lucide-react';
import { Toaster } from 'sonner';

export function Root() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen bg-black items-center justify-center">
        <Loader2 className="w-8 h-8 text-green-500 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Toaster theme="dark" position="bottom-right" />
      <div className="flex h-screen bg-black overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <Header />

          {/* Dashboard Content */}
          <main className="flex-1 overflow-y-auto bg-black p-6">
            <div className="max-w-[1800px] mx-auto">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
