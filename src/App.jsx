import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth, AuthProvider } from './context/AuthContext';
import { PricingProvider } from './context/PricingContext';
import { ChatProvider } from './context/ChatContext';
import { BrowserRouter } from 'react-router-dom';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Landing from './pages/Landing';
import Profile from './pages/Profile';
import Counseling from './pages/Counseling';
import Resources from './pages/Resources';
import JobBoard from './pages/JobBoard';
import Forum from './pages/Forum';
import AdminPanel from './pages/AdminPanel';
import Pricing from './pages/Pricing';
import MeetingRoom from './pages/MeetingRoom';
import Community from './pages/Community';
import Layout from './components/Layout';

import { isSupabaseConfigured } from './utils/supabase';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (!isSupabaseConfigured) {
    return (
      <div className="flex h-screen flex-col items-center justify-center p-8 text-center bg-slate-50">
        <div className="max-w-md bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
          <div className="h-16 w-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Configuration Required</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Please add your Supabase credentials to the platform's <strong>Secrets</strong> or <strong>.env</strong> file to enable the backend.
          </p>
          <div className="space-y-3 text-left bg-slate-50 p-4 rounded-xl font-mono text-xs text-slate-600 mb-8">
            <p>VITE_SUPABASE_URL=your_url</p>
            <p>VITE_SUPABASE_ANON_KEY=your_key</p>
          </div>
          <p className="text-xs text-slate-400">
            Once added, the application will automatically connect to your database.
          </p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" />;

  return <Layout>{children}</Layout>;
};

function AppRoutes() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />


        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/counseling" element={<ProtectedRoute><Counseling /></ProtectedRoute>} />
        <Route path="/resources" element={<ProtectedRoute><Resources /></ProtectedRoute>} />
        <Route path="/jobs" element={<ProtectedRoute><JobBoard /></ProtectedRoute>} />
        <Route path="/forum" element={<ProtectedRoute><Forum /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />
        <Route path="/pricing" element={<ProtectedRoute><Pricing /></ProtectedRoute>} />
        <Route path="/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />
        <Route path="/meeting" element={<ProtectedRoute><MeetingRoom /></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PricingProvider>
          <ChatProvider>
            <AppRoutes />
          </ChatProvider>
        </PricingProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
