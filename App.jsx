import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';
import Businesses from './pages/Businesses';
import BusinessDetails from './pages/BusinessDetails';
import Goals from './pages/Goals';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';
import InvestorDashboard from './pages/InvestorDashboard';
import { useBusinesses } from './hooks/useBusinesses';
import { calculateHealthScore } from './utils/analytics';
import { ComparisonBarChart } from './components/AnalyticsCharts';
import { Plus, ArrowRight, Monitor, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

// Basic layouts and pages (placeholders)
const Layout = ({ children }) => (
  <div className="min-h-screen bg-background text-foreground transition-colors duration-300 font-sans">
    {children}
  </div>
);

const Dashboard = () => {
  const { businesses, loading } = useBusinesses();

  const totals = businesses.reduce((acc, biz) => ({
    revenue: acc.revenue + (biz.stats?.totalRevenue || 0),
    profit: acc.profit + (biz.stats?.totalProfit || 0),
    expenses: acc.expenses + (biz.stats?.totalExpenses || 0),
  }), { revenue: 0, profit: 0, expenses: 0 });

  const avgHealth = businesses.length > 0 
    ? Math.round(businesses.reduce((acc, biz) => acc + calculateHealthScore(biz, []), 0) / businesses.length)
    : 0;

  return (
    <DashboardLayout>
      <header className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Dashboard</h1>
          <p className="mt-2 text-lg text-zinc-500 dark:text-zinc-400 font-medium">Welcome back to FlintBase.</p>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/businesses" className="apple-card px-4 py-2 flex items-center gap-2 bg-primary text-primary-foreground hover:opacity-90 transition-opacity">
            <Plus size={18} />
            <span className="text-sm font-semibold">New Business</span>
          </Link>
        </div>
      </header>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Total Revenue', value: `₹${totals.revenue}`, trend: '+0%', color: 'emerald' },
              { label: 'Total Profit', value: `₹${totals.profit}`, trend: '+0%', color: 'blue' },
              { label: 'Total Expenses', value: `₹${totals.expenses}`, trend: '-0%', color: 'rose' },
              { label: 'Avg. Health Score', value: avgHealth, trend: 'N/A', color: 'indigo' },
            ].map((stat, i) => (
              <div key={i} className="apple-card p-6 group">
                <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">{stat.label}</p>
                <div className="mt-3 flex items-baseline justify-between">
                  <h3 className="text-3xl font-bold tracking-tight">{stat.value}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 apple-card p-8">
              <h3 className="text-xl font-bold mb-6">Business Comparison</h3>
              <div className="h-[300px]">
                {businesses.length > 0 ? (
                  <ComparisonBarChart businesses={businesses} />
                ) : (
                  <div className="h-full flex items-center justify-center text-zinc-400 italic">No business data available</div>
                )}
              </div>
            </div>
            <div className="apple-card p-8">
              <h3 className="text-xl font-bold mb-6">Recent Businesses</h3>
              <div className="space-y-4">
                {businesses.slice(0, 5).map(biz => (
                  <Link key={biz.id} to={`/business/${biz.id}`} className="flex items-center justify-between p-4 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                    <div>
                      <p className="font-bold">{biz.name}</p>
                      <p className="text-xs text-zinc-500 font-medium">{biz.category}</p>
                    </div>
                    <ArrowRight size={16} className="text-zinc-400" />
                  </Link>
                ))}
                {businesses.length === 0 && (
                  <p className="text-center text-zinc-400 italic py-10">No businesses yet</p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
};

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) login(email);
  };

  return (
    <div className="flex h-screen flex-col items-center justify-center p-4 bg-zinc-50 dark:bg-zinc-950">
      <div className="apple-card w-full max-w-md p-8">
        <h2 className="text-2xl font-bold">Sign In to FlintBase</h2>
        <p className="mt-2 text-sm text-muted-foreground">Manage your business with ease.</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input 
            type="email" 
            placeholder="Enter your email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          <button type="submit" className="w-full rounded-xl bg-primary px-4 py-2 text-primary-foreground font-medium">
            Continue
          </button>
        </form>
      </div>

      <div className="mt-12 flex flex-col items-center">
        <p className="text-sm font-semibold text-zinc-400 uppercase tracking-widest mb-4">Available on Desktop</p>
        <a 
          href="/downloads/Flintbase-Setup.exe" 
          download 
          className="flex items-center gap-3 px-6 py-3 rounded-2xl glass hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all group"
        >
          <div className="p-2 rounded-lg bg-zinc-900 text-white">
            <Monitor size={20} />
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Download for Windows</p>
            <p className="text-sm font-bold group-hover:text-primary transition-colors">Flintbase v1.0.exe</p>
          </div>
          <Download size={18} className="text-zinc-400 ml-2" />
        </a>
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/login" element={<Login />} />
              
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/businesses" element={<Businesses />} />
                <Route path="/business/:id" element={<BusinessDetails />} />
                 <Route path="/goals" element={<Goals />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/investor" element={<InvestorDashboard />} />
                  <Route path="/notifications" element={<Notifications />} />
                  <Route path="/" element={<Navigate to="/dashboard" />} />
              </Route>
              
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
          </Layout>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
