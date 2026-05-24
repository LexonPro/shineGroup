import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  BookOpen,
  Sun,
  Shield,
  Trash2,
  Check,
  Download,
  LogOut,
  RefreshCw,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import API from '../utils/api';

const AdminDashboard = () => {
  const { logout } = useAuth();
  
  // Dashboard state
  const [activeTab, setActiveTab] = useState('overview'); // overview, education, ventures, security
  const [inquiries, setInquiries] = useState({ education: [], ventures: [], security: [] });
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchDashboardData = async (showSpinner = false) => {
    if (showSpinner) {
      setLoading(true);
    }
    setError('');
    try {
      // Parallel requests for inquiries & stats aggregates
      const [inquiriesRes, statsRes] = await Promise.all([
        API.get('/inquiries'),
        API.get('/stats/dashboard')
      ]);

      if (inquiriesRes.data.success && statsRes.data.success) {
        setInquiries(inquiriesRes.data.data);
        setStats(statsRes.data.data);
      }
    } catch (err) {
      console.error(err);
      setError('System Failure: Failed to sync with central database core.');
    } finally {
      setLoading(false);
    }
  };

  // Load metrics and list values on mount
  useEffect(() => {
    let isMounted = true;
    Promise.resolve().then(() => {
      if (isMounted) {
        fetchDashboardData(false);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Perform mark contacted status update
  const handleMarkContacted = async (type, id) => {
    setActionLoading(true);
    try {
      const res = await API.put(`/inquiries/${type}/${id}/contacted`);
      if (res.data.success) {
        // Sync locally instead of re-fetching
        setInquiries(prev => ({
          ...prev,
          [type]: prev[type].map(item => item._id === id ? { ...item, status: 'contacted' } : item)
        }));
        // Update stats
        setStats(prev => {
          if (!prev) return prev;
          return {
            ...prev,
            summary: {
              ...prev.summary,
              totalPending: prev.summary.totalPending - 1,
              totalContacted: prev.summary.totalContacted + 1,
              [type]: {
                ...prev.summary[type],
                pending: prev.summary[type].pending - 1,
                contacted: prev.summary[type].contacted + 1
              }
            }
          };
        });
      }
    } catch (err) {
      console.error(err);
      alert('Status modification failed.');
    } finally {
      setActionLoading(false);
    }
  };

  // Perform inquiry deletion
  const handleDeleteInquiry = async (type, id) => {
    if (!window.confirm('WARNING: Are you sure you want to permanently delete this inquiry record?')) return;
    
    setActionLoading(true);
    try {
      const res = await API.delete(`/inquiries/${type}/${id}`);
      if (res.data.success) {
        // Sync local list
        setInquiries(prev => ({
          ...prev,
          [type]: prev[type].filter(item => item._id !== id)
        }));
        // Recalculate stats counts
        setStats(prev => {
          if (!prev) return prev;
          const targetItem = inquiries[type].find(item => item._id === id);
          const wasPending = targetItem?.status === 'pending';
          
          return {
            ...prev,
            summary: {
              ...prev.summary,
              totalInquiries: prev.summary.totalInquiries - 1,
              totalPending: wasPending ? prev.summary.totalPending - 1 : prev.summary.totalPending,
              totalContacted: !wasPending ? prev.summary.totalContacted - 1 : prev.summary.totalContacted,
              [type]: {
                ...prev.summary[type],
                total: prev.summary[type].total - 1,
                pending: wasPending ? prev.summary[type].pending - 1 : prev.summary[type].pending,
                contacted: !wasPending ? prev.summary[type].contacted - 1 : prev.summary[type].contacted
              }
            }
          };
        });
      }
    } catch (err) {
      console.error(err);
      alert('Deletion procedure failed.');
    } finally {
      setActionLoading(false);
    }
  };

  // Export Inquiries of a specific type as a JSON file download
  const handleExportData = (type) => {
    const dataToExport = type === 'all' ? inquiries : inquiries[type];
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dataToExport, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `shine_group_${type}_inquiries_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Render glowing SVG Polyline Chart for trend visualization
  const renderTrendChart = () => {
    if (!stats || !stats.trends || stats.trends.length === 0) return null;

    const points = stats.trends;
    const maxVal = Math.max(...points.map(p => p.total), 5); // default min height 5
    const width = 500;
    const height = 150;
    const padding = 25;

    // Map trends points into SVG coordinates
    const coordinates = points.map((p, index) => {
      const x = padding + (index * (width - 2 * padding)) / (points.length - 1);
      const y = height - padding - (p.total * (height - 2 * padding)) / maxVal;
      return { x, y, ...p };
    });

    const pathString = coordinates.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');

    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-glassBorder pb-3">
          <span className="font-orbitron text-xs text-neonCyan tracking-wider flex items-center gap-1.5 uppercase font-bold text-glow-cyan">
            <Clock className="w-4 h-4 shrink-0 animate-pulse" /> Grid Weekly Activity Feed
          </span>
          <span className="text-[10px] text-gray-500 font-orbitron">Last 7 Days Traffic</span>
        </div>

        <div className="relative w-full h-[180px] bg-darkCanvas/40 rounded border border-glassBorder p-4 flex items-center justify-center">
          <svg className="w-full h-full overflow-visible" viewBox={`0 0 ${width} ${height}`}>
            {/* Grid baseline dividers */}
            <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(255,255,255,0.05)" strokeWidth={1} />
            <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="rgba(255,255,255,0.05)" strokeWidth={1} strokeDasharray="4 4" />

            {/* Glowing neon trend line */}
            <path
              d={pathString}
              fill="none"
              stroke="url(#trendGlow)"
              strokeWidth={3}
              filter="drop-shadow(0 0 5px rgba(0, 240, 255, 0.6))"
              className="transition-all duration-1000"
            />

            {/* Area under trend line */}
            <path
              d={`${pathString} L ${coordinates[coordinates.length - 1].x} ${height - padding} L ${coordinates[0].x} ${height - padding} Z`}
              fill="url(#trendArea)"
              opacity={0.15}
            />

            {/* Point nodes and labels */}
            {coordinates.map((c, idx) => (
              <g key={idx} className="group">
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={4}
                  fill="#00f0ff"
                  className="cursor-pointer hover:r-6 transition duration-200"
                />
                {/* Node labels */}
                <text
                  x={c.x}
                  y={c.y - 10}
                  textAnchor="middle"
                  fill="#fff"
                  fontSize="8"
                  className="font-orbitron font-bold opacity-70 group-hover:opacity-100 transition-opacity"
                >
                  {c.total}
                </text>
                {/* Day labels on x-axis */}
                <text
                  x={c.x}
                  y={height - 8}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.4)"
                  fontSize="8"
                  className="font-orbitron uppercase"
                >
                  {c.day}
                </text>
              </g>
            ))}

            {/* Definitions */}
            <defs>
              <linearGradient id="trendGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#bd00ff" />
                <stop offset="100%" stopColor="#00f0ff" />
              </linearGradient>
              <linearGradient id="trendArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00f0ff" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    );
  };

  const renderOverview = () => {
    if (!stats) return null;
    const s = stats.summary;

    return (
      <div className="flex flex-col gap-8">
        {/* Neon Analytics Count Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Total Submissions', count: s.totalInquiries, icon: <LayoutDashboard className="w-5 h-5 text-neonCyan" />, color: 'border-neonCyan shadow-neon-cyan/20' },
            { title: 'Education Inquiries', count: s.education.total, icon: <BookOpen className="w-5 h-5 text-neonPurple" />, color: 'border-neonPurple shadow-neon-purple/20' },
            { title: 'Ventures Inquiries', count: s.ventures.total, icon: <Sun className="w-5 h-5 text-neonGreen" />, color: 'border-neonGreen shadow-neon-green/20' },
            { title: 'Security Inquiries', count: s.security.total, icon: <Shield className="w-5 h-5 text-neonPink" />, color: 'border-neonPink shadow-neon-pink/20' },
          ].map((item, i) => (
            <div key={i} className={`glass-card p-6 rounded-lg border-l-4 flex justify-between items-center ${item.color}`}>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-500 font-orbitron uppercase tracking-widest">{item.title}</span>
                <span className="text-2xl font-black text-white font-orbitron">{item.count}</span>
              </div>
              <div className="p-3 rounded-md bg-white/5 border border-white/10 shrink-0">
                {item.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Trend and Summary Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart element */}
          <div className="glass-card p-6 rounded-lg border border-glassBorder lg:col-span-2">
            {renderTrendChart()}
          </div>

          {/* Aggregate counts */}
          <div className="glass-card p-6 rounded-lg border border-glassBorder flex flex-col gap-6">
            <span className="font-orbitron text-xs text-neonPurple tracking-wider flex items-center gap-1.5 uppercase font-bold text-glow-purple border-b border-glassBorder pb-3">
              <CheckCircle className="w-4 h-4 text-neonPurple" /> SECURE RESOLUTION STATS
            </span>

            <div className="flex flex-col gap-4 text-xs">
              <div className="flex justify-between items-center bg-white/5 border border-glassBorder p-3 rounded">
                <div className="flex flex-col">
                  <span className="font-semibold text-white">Contact Pending</span>
                  <span className="text-[10px] text-gray-500 font-orbitron">Requires prompt callback</span>
                </div>
                <span className="text-lg font-bold font-orbitron text-amber-400">{s.totalPending} Items</span>
              </div>

              <div className="flex justify-between items-center bg-white/5 border border-glassBorder p-3 rounded">
                <div className="flex flex-col">
                  <span className="font-semibold text-white">Contact Completed</span>
                  <span className="text-[10px] text-gray-500 font-orbitron">Logged under closed file</span>
                </div>
                <span className="text-lg font-bold font-orbitron text-neonGreen text-glow-green">{s.totalContacted} Items</span>
              </div>
            </div>

            {/* Quick action export */}
            <button
              onClick={() => handleExportData('all')}
              className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-neonPurple to-neonCyan hover:scale-[1.02] text-white text-xs font-orbitron uppercase tracking-widest font-semibold rounded futuristic-btn shadow-neon-purple mt-2"
            >
              <Download className="w-3.5 h-3.5" />
              Backup Console Core (JSON)
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderTable = (type) => {
    const list = inquiries[type];
    
    if (!list || list.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-center border border-glassBorder rounded bg-darkCanvas/20">
          <AlertTriangle className="w-10 h-10 text-gray-600" />
          <h4 className="font-orbitron font-semibold text-gray-400 text-sm tracking-wider uppercase">NO INQUIRIES LOGGED</h4>
          <p className="text-gray-500 text-xs max-w-xs">No client form submissions have been registered under this sector database division.</p>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-4">
        {/* Section Action Bar */}
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-orbitron text-xs text-gray-400 tracking-widest uppercase font-bold">
            Sector Records: <span className="text-white">{list.length} Items</span>
          </h4>
          <button
            onClick={() => handleExportData(type)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 border border-glassBorder text-gray-400 hover:text-white hover:border-neonCyan transition duration-300 text-xs font-orbitron font-semibold tracking-wider uppercase"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Table</span>
          </button>
        </div>

        {/* Scrollable table container */}
        <div className="overflow-x-auto w-full border border-glassBorder rounded-lg bg-darkCanvas/40">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-glassBorder bg-white/5 font-orbitron uppercase tracking-wider text-[10px] text-gray-400">
                <th className="p-4">Contact Profile</th>
                <th className="p-4">Division Spec</th>
                <th className="p-4">Inquiry details</th>
                <th className="p-4">Submission Time</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-glassBorder text-gray-300">
              {list.map((item) => (
                <tr key={item._id} className="hover:bg-white/5 transition-colors duration-150">
                  {/* Profile */}
                  <td className="p-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-white text-sm leading-snug">{item.name}</span>
                      <span className="text-gray-500 font-mono mt-0.5">{item.phone}</span>
                      {item.email && <span className="text-[10px] text-neonCyan">{item.email}</span>}
                    </div>
                  </td>

                  {/* Division Spec */}
                  <td className="p-4 font-orbitron font-semibold text-gray-300">
                    <div className="flex flex-col">
                      <span>{item.interestedCollege || item.requirement || item.serviceType}</span>
                      {item.city && <span className="text-[10px] text-gray-500 font-normal">Location: {item.city}</span>}
                      {item.location && <span className="text-[10px] text-gray-500 font-normal">Location: {item.location}</span>}
                    </div>
                  </td>

                  {/* Message body */}
                  <td className="p-4 max-w-sm">
                    <div className="flex flex-col gap-1">
                      {item.budget && (
                        <span className="text-[9px] text-neonGreen font-semibold uppercase tracking-wider font-orbitron">
                          Budget Limit: {item.budget}
                        </span>
                      )}
                      {item.duration && (
                        <span className="text-[9px] text-neonPurple font-semibold uppercase tracking-wider font-orbitron">
                          Detail Duration: {item.duration}
                        </span>
                      )}
                      <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">{item.message}</p>
                    </div>
                  </td>

                  {/* Date */}
                  <td className="p-4 font-mono text-[10px] text-gray-500">
                    {new Date(item.createdAt).toLocaleString()}
                  </td>

                  {/* Status */}
                  <td className="p-4 text-center">
                    <span
                      className={`inline-block font-orbitron text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        item.status === 'pending'
                          ? 'bg-amber-400/10 text-amber-400 border border-amber-400/30'
                          : 'bg-emerald-600/10 text-emerald-500 border border-emerald-500/30'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {item.status === 'pending' && (
                        <button
                          onClick={() => handleMarkContacted(type, item._id)}
                          disabled={actionLoading}
                          className="p-2 rounded bg-emerald-600/20 text-emerald-400 hover:text-white hover:bg-emerald-600 transition duration-150 border border-emerald-500/30"
                          title="Mark as contacted"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteInquiry(type, item._id)}
                        disabled={actionLoading}
                        className="p-2 rounded bg-red-600/20 text-red-400 hover:text-white hover:bg-red-600 transition duration-150 border border-red-500/30"
                        title="Delete Inquiry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="relative w-full px-6 py-6 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
      {/* Sci-Fi Grid lines */}
      <div className="absolute inset-0 cyber-grid -z-20 pointer-events-none opacity-20"></div>

      {/* SIDEBAR NAVIGATION PANEL */}
      <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-4">
        {/* Panel Profile */}
        <div className="glass-card p-6 rounded-lg border border-glassBorder flex flex-col items-center gap-3 text-center">
          <div className="relative flex items-center justify-center w-10 h-10 rounded bg-gradient-to-tr from-neonPurple to-neonCyan p-[1px] shadow-neon-purple animate-pulse-glow">
            <div className="w-full h-full rounded bg-darkCanvas flex items-center justify-center text-neonCyan font-orbitron font-bold">
              SYS
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-orbitron font-black text-sm text-white tracking-widest">
              CONSOLE CORE
            </span>
            <span className="text-[9px] font-mono text-neonPurple mt-0.5 font-semibold">
              ADMINISTRATIVE NODE ACTIVE
            </span>
          </div>
        </div>

        {/* Navigation Sidebar Drawer */}
        <div className="glass-card p-4 rounded-lg border border-glassBorder flex flex-col gap-2">
          {[
            { id: 'overview', name: 'Dashboard Stats', icon: <LayoutDashboard className="w-4 h-4" /> },
            { id: 'education', name: 'Shine Education', icon: <BookOpen className="w-4 h-4 text-neonCyan" /> },
            { id: 'ventures', name: 'Shine Ventures', icon: <Sun className="w-4 h-4 text-neonGreen" /> },
            { id: 'security', name: 'Shine Security', icon: <Shield className="w-4 h-4 text-neonPink" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded font-orbitron text-xs tracking-wider uppercase transition-colors duration-300 border-l-2 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-neonPurple/20 to-neonCyan/20 text-neonCyan border-neonCyan'
                  : 'text-gray-400 border-transparent hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}

          <hr className="border-glassBorder my-2" />

          {/* Logout button */}
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded font-orbitron text-xs tracking-wider uppercase text-red-400 hover:text-white hover:bg-red-950/20 border-l-2 border-transparent transition-colors duration-300"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Terminate Session</span>
          </button>
        </div>

        {/* Sync Controls */}
        <button
          onClick={() => fetchDashboardData(true)}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded border border-glassBorder hover:border-neonCyan bg-darkCanvas/40 hover:shadow-[0_0_10px_rgba(0,240,255,0.2)] transition duration-300 text-xs font-orbitron text-gray-400 hover:text-white uppercase tracking-wider disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 shrink-0 ${loading ? 'animate-spin' : ''}`} />
          <span>Synchronize Node</span>
        </button>
      </aside>

      {/* CORE VIEWPORT BOARD */}
      <main className="flex-grow flex flex-col gap-6 overflow-hidden">
        {/* Error Alerts */}
        {error && (
          <div className="p-4 rounded border border-red-500/30 bg-red-950/20 text-red-400 text-xs flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Spinner */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <span className="w-10 h-10 border-4 border-neonCyan border-t-transparent rounded-full animate-spin"></span>
            <span className="font-orbitron text-xs text-gray-500 uppercase tracking-widest animate-pulse">Syncing Central Data Files...</span>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'overview' && renderOverview()}
              {activeTab === 'education' && renderTable('education')}
              {activeTab === 'ventures' && renderTable('ventures')}
              {activeTab === 'security' && renderTable('security')}
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
