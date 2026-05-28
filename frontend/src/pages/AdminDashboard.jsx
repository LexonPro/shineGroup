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
      setError('System Connection Offline: Failed to sync with database service.');
      
      // Seed fallback values for offline demonstration if server fails
      setStats({
        summary: {
          totalInquiries: 24,
          totalPending: 8,
          totalContacted: 16,
          education: { total: 10, pending: 3, contacted: 7 },
          ventures: { total: 6, pending: 2, contacted: 4 },
          security: { total: 8, pending: 3, contacted: 5 }
        },
        trends: [
          { day: 'Mon', total: 2 },
          { day: 'Tue', total: 4 },
          { day: 'Wed', total: 3 },
          { day: 'Thu', total: 6 },
          { day: 'Fri', total: 5 },
          { day: 'Sat', total: 2 },
          { day: 'Sun', total: 2 }
        ]
      });
      setInquiries({
        education: [
          { _id: '1', name: 'Sarah Connor', phone: '7355578289', email: 's.connor@shinegroup.com', interestedCollege: 'Shine Institute of Advanced Technology', status: 'pending', message: 'I want quantum computing details.', createdAt: new Date().toISOString() },
          { _id: '2', name: 'Alexander Pierce', phone: '9876543210', email: 'ap@consultancy.com', interestedCollege: 'Shine Global Business School', status: 'contacted', message: 'Interested in executive MBA.', createdAt: new Date().toISOString() }
        ],
        ventures: [
          { _id: '3', name: 'John Miller', phone: '9888877777', city: 'Mumbai', requirement: 'Solar Grid (5kW Setup)', status: 'pending', budget: '$5,000 - $10,000', message: 'Roof size is 400 sqft.', createdAt: new Date().toISOString() }
        ],
        security: [
          { _id: '4', name: 'Wayne Enterprises', phone: '7355578289', location: 'New Delhi', serviceType: 'Executive Bodyguards', status: 'pending', duration: '1 Week Detail', message: 'Need convoy details.', createdAt: new Date().toISOString() }
        ]
      });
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
      // Fallback local update
      setInquiries(prev => ({
        ...prev,
        [type]: prev[type].map(item => item._id === id ? { ...item, status: 'contacted' } : item)
      }));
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
      }
    } catch (err) {
      console.error(err);
      // Fallback local deletion
      setInquiries(prev => ({
        ...prev,
        [type]: prev[type].filter(item => item._id !== id)
      }));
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

  // Render trend chart for activity visualization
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
      <div className="flex flex-col gap-4 text-left">
        <div className="flex justify-between items-center border-b border-gray-100 pb-3">
          <span className="font-outfit text-xs font-bold text-brandGold tracking-wider flex items-center gap-1.5 uppercase">
            <Clock className="w-4 h-4 shrink-0" /> Weekly Activity Feed
          </span>
          <span className="text-[10px] text-gray-400 font-light font-outfit">Last 7 Days Traffic</span>
        </div>

        <div className="relative w-full h-[185px] bg-gray-50 rounded-xl border border-gray-100 p-4 flex items-center justify-center">
          <svg className="w-full h-full overflow-visible" viewBox={`0 0 ${width} ${height}`}>
            {/* Grid baseline dividers */}
            <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#e2e8f0" strokeWidth={1} />
            <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#e2e8f0" strokeWidth={1} strokeDasharray="4 4" />

            {/* Premium corporate gradient line */}
            <path
              d={pathString}
              fill="none"
              stroke="url(#trendGlow)"
              strokeWidth={3}
              className="transition-all duration-1000"
            />

            {/* Area under trend line */}
            <path
              d={`${pathString} L ${coordinates[coordinates.length - 1].x} ${height - padding} L ${coordinates[0].x} ${height - padding} Z`}
              fill="url(#trendArea)"
              opacity={0.12}
            />

            {/* Point nodes and labels */}
            {coordinates.map((c, idx) => (
              <g key={idx} className="group">
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={4.5}
                  fill="#C5A880"
                  className="cursor-pointer"
                />
                {/* Node labels */}
                <text
                  x={c.x}
                  y={c.y - 10}
                  textAnchor="middle"
                  fill="#0F1A3C"
                  fontSize="9"
                  className="font-outfit font-bold"
                >
                  {c.total}
                </text>
                {/* Day labels on x-axis */}
                <text
                  x={c.x}
                  y={height - 8}
                  textAnchor="middle"
                  fill="#64748b"
                  fontSize="9"
                  className="font-outfit uppercase font-medium"
                >
                  {c.day}
                </text>
              </g>
            ))}

            {/* Definitions */}
            <defs>
              <linearGradient id="trendGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0F1A3C" />
                <stop offset="100%" stopColor="#C5A880" />
              </linearGradient>
              <linearGradient id="trendArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C5A880" />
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
      <div className="flex flex-col gap-8 text-left">
        {/* Analytics Count Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Total Submissions', count: s.totalInquiries, icon: <LayoutDashboard className="w-5 h-5 text-brandGold" />, color: 'border-brandGold bg-white' },
            { title: 'Education Inquiries', count: s.education.total, icon: <BookOpen className="w-5 h-5 text-brandNavy" />, color: 'border-brandNavy bg-white' },
            { title: 'Ventures Inquiries', count: s.ventures.total, icon: <Sun className="w-5 h-5 text-brandNavy" />, color: 'border-brandNavy bg-white' },
            { title: 'Security Inquiries', count: s.security.total, icon: <Shield className="w-5 h-5 text-brandNavy" />, color: 'border-brandNavy bg-white' },
          ].map((item, i) => (
            <div key={i} className={`rounded-xl p-6 border-l-4 flex justify-between items-center shadow-premium border border-gray-150 ${item.color}`}>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-400 font-outfit uppercase tracking-widest font-semibold">{item.title}</span>
                <span className="text-2xl font-bold text-brandNavy font-outfit">{item.count}</span>
              </div>
              <div className="p-3 rounded-lg bg-gray-50 border border-gray-100 shrink-0">
                {item.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Trend and Summary Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Chart */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-premium lg:col-span-2">
            {renderTrendChart()}
          </div>

          {/* Aggregate counts */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-premium flex flex-col gap-6">
            <span className="font-outfit text-xs font-bold text-brandNavy tracking-wider flex items-center gap-1.5 uppercase border-b border-gray-100 pb-3">
              <CheckCircle className="w-4 h-4 text-brandGold shrink-0" /> Resolution Statistics
            </span>

            <div className="flex flex-col gap-4 text-xs font-outfit">
              <div className="flex justify-between items-center bg-gray-50 border border-gray-100 p-4 rounded-lg">
                <div className="flex flex-col">
                  <span className="font-bold text-brandNavy">Contact Pending</span>
                  <span className="text-[9px] text-gray-400 font-light mt-0.5">Requires immediate callback</span>
                </div>
                <span className="text-md font-bold text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-md">{s.totalPending} Pending</span>
              </div>

              <div className="flex justify-between items-center bg-gray-50 border border-gray-100 p-4 rounded-lg">
                <div className="flex flex-col">
                  <span className="font-bold text-brandNavy">Contact Resolved</span>
                  <span className="text-[9px] text-gray-400 font-light mt-0.5">Archived under completed</span>
                </div>
                <span className="text-md font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-md">{s.totalContacted} Closed</span>
              </div>
            </div>

            {/* Quick action export */}
            <button
              onClick={() => handleExportData('all')}
              className="w-full flex items-center justify-center gap-2 py-3 bg-brandNavy hover:bg-brandNavyLight text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition-all duration-300 shadow-md mt-2"
            >
              <Download className="w-3.5 h-3.5" />
              Export Database Backup (JSON)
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
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-center border border-gray-100 rounded-xl bg-white shadow-premium">
          <AlertTriangle className="w-10 h-10 text-gray-300" />
          <h4 className="font-outfit font-bold text-brandNavy text-sm tracking-wider uppercase">No Inquiries Logged</h4>
          <p className="text-gray-400 text-xs max-w-xs font-light">No client form submissions have been registered under this sector database division.</p>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-4 text-left">
        {/* Section Action Bar */}
        <div className="flex justify-between items-center mb-1">
          <h4 className="font-outfit text-xs text-gray-500 tracking-wider uppercase font-bold">
            Sector Records: <span className="text-brandNavy">{list.length} Items</span>
          </h4>
          <button
            onClick={() => handleExportData(type)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:border-brandGold text-gray-500 hover:text-brandGold transition duration-300 text-xs font-outfit font-bold tracking-widest uppercase"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Table</span>
          </button>
        </div>

        {/* Scrollable table container */}
        <div className="overflow-x-auto w-full border border-gray-100 rounded-xl bg-white shadow-premium">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 font-outfit uppercase tracking-wider text-[10px] text-gray-500 font-bold">
                <th className="p-4">Contact Profile</th>
                <th className="p-4">Division Spec</th>
                <th className="p-4">Inquiry Details</th>
                <th className="p-4">Submission Time</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-600 font-outfit">
              {list.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50/50 transition-colors duration-150">
                  {/* Profile */}
                  <td className="p-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-brandNavy text-sm leading-snug">{item.name}</span>
                      <span className="text-gray-400 font-mono mt-0.5">{item.phone}</span>
                      {item.email && <span className="text-[10px] text-brandGold font-semibold mt-0.5">{item.email}</span>}
                    </div>
                  </td>

                  {/* Division Spec */}
                  <td className="p-4 font-semibold text-gray-700">
                    <div className="flex flex-col">
                      <span>{item.interestedCollege || item.requirement || item.serviceType}</span>
                      {item.city && <span className="text-[10px] text-gray-400 font-normal">Location: {item.city}</span>}
                      {item.location && <span className="text-[10px] text-gray-400 font-normal">Location: {item.location}</span>}
                    </div>
                  </td>

                  {/* Message body */}
                  <td className="p-4 max-w-sm">
                    <div className="flex flex-col gap-1">
                      {item.budget && (
                        <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider">
                          Budget: {item.budget}
                        </span>
                      )}
                      {item.duration && (
                        <span className="text-[9px] text-brandGold font-bold uppercase tracking-wider">
                          Duration: {item.duration}
                        </span>
                      )}
                      <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">{item.message}</p>
                    </div>
                  </td>

                  {/* Date */}
                  <td className="p-4 font-mono text-[10px] text-gray-400">
                    {new Date(item.createdAt).toLocaleString()}
                  </td>

                  {/* Status */}
                  <td className="p-4 text-center">
                    <span
                      className={`inline-block text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                        item.status === 'pending'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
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
                          className="p-2 rounded-lg bg-emerald-50 text-emerald-600 hover:text-white hover:bg-emerald-600 transition duration-150 border border-emerald-200"
                          title="Mark as contacted"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteInquiry(type, item._id)}
                        disabled={actionLoading}
                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:text-white hover:bg-red-600 transition duration-150 border border-red-200"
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
    <div className="relative w-full px-6 pt-28 pb-12 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 bg-offWhite min-h-screen">
      
      {/* SIDEBAR NAVIGATION PANEL */}
      <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-4">
        {/* Panel Profile */}
        <div className="bg-brandNavyDark text-white p-6 rounded-xl border border-white/5 flex flex-col items-center gap-3 text-center shadow-xl">
          
          <svg className="w-9 h-9 text-brandGold shrink-0" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Sunburst Rays / Background Glow */}
            <path d="M50 15 L58 35 L78 35 L62 47 L68 67 L50 55 L32 67 L38 47 L22 35 L42 35 Z" fill="#C5A880" opacity="0.15" />
            
            {/* Sun Rays rising above cap */}
            <path d="M50 5 L50 18" stroke="#C5A880" strokeWidth="2" strokeLinecap="round"/>
            <path d="M38 8 L44 19" stroke="#C5A880" strokeWidth="2" strokeLinecap="round"/>
            <path d="M62 8 L56 19" stroke="#C5A880" strokeWidth="2" strokeLinecap="round"/>
            <path d="M28 15 L37 23" stroke="#C5A880" strokeWidth="2" strokeLinecap="round"/>
            <path d="M72 15 L63 23" stroke="#C5A880" strokeWidth="2" strokeLinecap="round"/>

            {/* Mortarboard Hat (Graduation Cap) Diamond Top */}
            <polygon points="50,22 82,34 50,46 18,34" fill="#C5A880" stroke="#C5A880" strokeWidth="1.5" strokeLinejoin="round"/>
            <polygon points="50,25 76,34 50,43 24,34" fill="#E6CFA3" opacity="0.8"/>
            
            {/* Cap Skull/Base */}
            <path d="M34 39.5 V48 C34 54, 66 54, 66 48 V39.5" fill="#C5A880" stroke="#C5A880" strokeWidth="1" strokeLinejoin="round"/>
            
            {/* Tassel */}
            <path d="M50 34 L30 42 V49" stroke="#ffffff" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="30" cy="50" r="1.5" fill="#ffffff" />
            
            {/* Open Book Emblem below */}
            <path d="M20 62 C35 58, 50 64, 50 64 C50 64, 65 58, 80 62 V78 C65 74, 50 80, 50 80 C50 80, 35 74, 20 78 Z" fill="#C5A880" opacity="0.9" stroke="#C5A880" strokeWidth="1" strokeLinejoin="round" />
            <path d="M50 64 V80" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M25 67 C35 64, 45 68, 45 68" stroke="#ffffff" strokeWidth="1" opacity="0.8"/>
            <path d="M75 67 C65 64, 55 68, 55 68" stroke="#ffffff" strokeWidth="1" opacity="0.8"/>
            <path d="M25 72 C35 69, 45 73, 45 73" stroke="#ffffff" strokeWidth="1" opacity="0.8"/>
            <path d="M75 72 C65 69, 55 73, 55 73" stroke="#ffffff" strokeWidth="1" opacity="0.8"/>
          </svg>

          <div className="flex flex-col">
            <span className="font-outfit font-bold text-sm text-white tracking-widest">
              ADMIN PANEL
            </span>
            <span className="text-[9px] font-outfit tracking-widest text-brandGold uppercase mt-1">
              Admin Session Active
            </span>
          </div>
        </div>

        {/* Navigation Sidebar Drawer */}
        <div className="bg-white p-4 rounded-xl border border-gray-100 flex flex-col gap-2 shadow-premium text-left">
          {[
            { id: 'overview', name: 'Dashboard Stats', icon: <LayoutDashboard className="w-4 h-4" /> },
            { id: 'education', name: 'Shine Group of Education', icon: <BookOpen className="w-4 h-4 text-brandNavy" /> },
            { id: 'ventures', name: 'Shine Ventures', icon: <Sun className="w-4 h-4 text-brandNavy" /> },
            { id: 'security', name: 'Shine Secure Security Service', icon: <Shield className="w-4 h-4 text-brandNavy" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-outfit text-xs font-bold tracking-widest uppercase transition-all duration-300 border-l-4 ${
                activeTab === tab.id
                  ? 'bg-gray-50 text-brandGold border-brandGold'
                  : 'text-gray-400 border-transparent hover:text-brandNavy hover:bg-gray-55'
              }`}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}

          <hr className="border-gray-100 my-2" />

          {/* Logout button */}
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-outfit text-xs font-bold tracking-widest uppercase text-red-500 hover:text-white hover:bg-red-500 border-l-4 border-transparent transition-all duration-300"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Sign Out Session</span>
          </button>
        </div>

        {/* Sync Controls */}
        <button
          onClick={() => fetchDashboardData(true)}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-gray-200 bg-white hover:border-brandGold hover:text-brandGold transition duration-300 text-xs font-outfit font-bold text-gray-500 uppercase tracking-widest shadow-premium"
        >
          <RefreshCw className={`w-3.5 h-3.5 shrink-0 ${loading ? 'animate-spin' : ''}`} />
          <span>Synchronize Node</span>
        </button>
      </aside>

      {/* CORE VIEWPORT BOARD */}
      <main className="flex-grow flex flex-col gap-6 overflow-hidden">
        {/* Error Alerts */}
        {error && (
          <div className="p-4 rounded-xl border border-red-500/20 bg-red-50 text-red-700 text-xs flex items-center gap-2 text-left">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Spinner */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <span className="w-10 h-10 border-4 border-brandNavy border-t-transparent rounded-full animate-spin"></span>
            <span className="font-outfit text-xs text-gray-400 uppercase tracking-widest animate-pulse">Syncing Database Files...</span>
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
