import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import NoIndex from '../components/NoIndex';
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
  AlertTriangle,
  Users,
  UserPlus,
  KeyRound,
  Search,
  Power,
} from 'lucide-react';
import API from '../utils/api';

const checkPasswordRules = (password) => ({
  length: password.length >= 12 && new TextEncoder().encode(password).length <= 72,
  lower: /[a-z]/.test(password),
  upper: /[A-Z]/.test(password),
  digit: /\d/.test(password),
  special: /[^a-zA-Z0-9\s]/.test(password),
});

const AdminDashboard = () => {
  const { admin, isSuperAdmin, logout, logoutAll } = useAuth();

  const [activeTab, setActiveTab] = useState('overview');
  const [inquiries, setInquiries] = useState({ education: [], ventures: [], security: [] });
  const [pagination, setPagination] = useState(null);
  const [stats, setStats] = useState(null);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [actionId, setActionId] = useState(null);

  // Table filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Create Admin form state
  const [newAdminForm, setNewAdminForm] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    role: 'admin',
  });
  const [creatingAdmin, setCreatingAdmin] = useState(false);

  // Change Password form state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [changingPassword, setChangingPassword] = useState(false);

  const handleAuthFailure = useCallback(
    async (err) => {
      if (err.response?.status === 401) {
        await logout();
        return true;
      }
      return false;
    },
    [logout]
  );

  const fetchDashboardData = useCallback(
    async (showSpinner = false) => {
      if (showSpinner) setLoading(true);
      setError('');
      try {
        const [inquiriesRes, statsRes, adminsRes] = await Promise.all([
          API.get('/inquiries?page=1&limit=100'),
          API.get('/stats/dashboard'),
          API.get('/auth/admins'),
        ]);

        if (inquiriesRes.data?.success) {
          setInquiries(inquiriesRes.data.data);
          setPagination(inquiriesRes.data.pagination || null);
        }
        if (statsRes.data?.success) {
          setStats(statsRes.data.data);
        }
        if (adminsRes.data?.success) {
          setAdmins(adminsRes.data.data || []);
        }
      } catch (err) {
        if (await handleAuthFailure(err)) return;
        setError(err.response?.data?.message || 'Unable to load dashboard data from the server. Please retry.');
      } finally {
        setLoading(false);
      }
    },
    [handleAuthFailure]
  );

  useEffect(() => {
    let isMounted = true;

    Promise.all([
      API.get('/inquiries?page=1&limit=100'),
      API.get('/stats/dashboard'),
      API.get('/auth/admins'),
    ])
      .then(([inquiriesRes, statsRes, adminsRes]) => {
        if (!isMounted) return;
        if (inquiriesRes.data?.success) {
          setInquiries(inquiriesRes.data.data);
          setPagination(inquiriesRes.data.pagination || null);
        }
        if (statsRes.data?.success) {
          setStats(statsRes.data.data);
        }
        if (adminsRes.data?.success) {
          setAdmins(adminsRes.data.data || []);
        }
      })
      .catch(async (err) => {
        if (!isMounted) return;
        if (await handleAuthFailure(err)) return;
        setError(err.response?.data?.message || 'Unable to load dashboard data from the server. Please retry.');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [handleAuthFailure]);

  const showNotice = (msg) => {
    setNotice(msg);
    setError('');
  };

  const handleMarkContacted = async (type, id) => {
    setActionId(id);
    setError('');
    setNotice('');
    try {
      const res = await API.put(`/inquiries/${type}/${id}/contacted`);
      if (res.data?.success) {
        await fetchDashboardData(false);
        showNotice('Inquiry marked as contacted.');
      }
    } catch (err) {
      if (await handleAuthFailure(err)) return;
      setError(err.response?.data?.message || 'Failed to update inquiry status.');
    } finally {
      setActionId(null);
    }
  };

  const handleDeleteInquiry = async (type, id) => {
    if (!window.confirm('Permanently delete this inquiry record?')) return;
    setActionId(id);
    setError('');
    setNotice('');
    try {
      const res = await API.delete(`/inquiries/${type}/${id}`);
      if (res.data?.success) {
        await fetchDashboardData(false);
        showNotice('Inquiry deleted permanently.');
      }
    } catch (err) {
      if (await handleAuthFailure(err)) return;
      setError(err.response?.data?.message || 'Failed to delete inquiry.');
    } finally {
      setActionId(null);
    }
  };

  const handleExportData = (type) => {
    const dataToExport = type === 'all' ? inquiries : inquiries[type] || [];
    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', url);
    downloadAnchor.setAttribute(
      'download',
      `shine_group_${type}_inquiries_${new Date().toISOString().split('T')[0]}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    const rules = checkPasswordRules(newAdminForm.password);
    if (!Object.values(rules).every(Boolean)) {
      setError('Password must be 12-72 bytes and include uppercase, lowercase, number, and special character.');
      return;
    }

    setCreatingAdmin(true);
    try {
      const payload = {
        username: newAdminForm.username.trim().toLowerCase(),
        name: newAdminForm.name.trim(),
        password: newAdminForm.password,
        role: isSuperAdmin ? newAdminForm.role : 'admin',
      };
      if (newAdminForm.email.trim()) {
        payload.email = newAdminForm.email.trim().toLowerCase();
      }

      const res = await API.post('/auth/admins', payload);
      if (res.data?.success) {
        setNewAdminForm({ username: '', name: '', email: '', password: '', role: 'admin' });
        await fetchDashboardData(false);
        showNotice(`Created ${res.data.admin.role} account "${res.data.admin.username}".`);
      }
    } catch (err) {
      if (await handleAuthFailure(err)) return;
      setError(err.response?.data?.message || 'Failed to create administrator account.');
    } finally {
      setCreatingAdmin(false);
    }
  };

  const handleToggleAdminStatus = async (targetAdmin) => {
    const nextState = !targetAdmin.isActive;
    const actionLabel = nextState ? 'activate' : 'deactivate';
    if (!window.confirm(`Are you sure you want to ${actionLabel} "${targetAdmin.username}"?`)) return;

    setActionId(targetAdmin.id);
    setError('');
    setNotice('');
    try {
      const res = await API.patch(`/auth/admins/${targetAdmin.id}/status`, { isActive: nextState });
      if (res.data?.success) {
        await fetchDashboardData(false);
        showNotice(res.data.message);
      }
    } catch (err) {
      if (await handleAuthFailure(err)) return;
      setError(err.response?.data?.message || `Failed to ${actionLabel} account.`);
    } finally {
      setActionId(null);
    }
  };

  const handleDeleteAdmin = async (targetAdmin) => {
    if (!window.confirm(`Permanently delete administrator "${targetAdmin.username}"?`)) return;

    setActionId(targetAdmin.id);
    setError('');
    setNotice('');
    try {
      const res = await API.delete(`/auth/admins/${targetAdmin.id}`);
      if (res.data?.success) {
        await fetchDashboardData(false);
        showNotice(res.data.message);
      }
    } catch (err) {
      if (await handleAuthFailure(err)) return;
      setError(err.response?.data?.message || 'Failed to delete administrator account.');
    } finally {
      setActionId(null);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setError('New password and confirmation do not match.');
      return;
    }

    const rules = checkPasswordRules(passwordForm.newPassword);
    if (!Object.values(rules).every(Boolean)) {
      setError('New password must be 12-72 bytes and include uppercase, lowercase, number, and special character.');
      return;
    }

    setChangingPassword(true);
    try {
      const res = await API.put('/auth/change-password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      if (res.data?.success) {
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        showNotice(res.data.message || 'Password updated successfully.');
      }
    } catch (err) {
      if (await handleAuthFailure(err)) return;
      setError(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setChangingPassword(false);
    }
  };

  const handleLogoutAll = async () => {
    if (!window.confirm('Sign out from all active devices and sessions?')) return;
    await logoutAll();
  };

  const renderTrendChart = () => {
    if (!stats || !stats.trends || stats.trends.length < 2) return null;

    const points = stats.trends;
    const maxVal = Math.max(...points.map((p) => p.total), 5);
    const width = 500;
    const height = 150;
    const padding = 25;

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
          <span className="text-[10px] text-gray-400 font-light font-outfit">Last 7 Days (UTC)</span>
        </div>

        <div className="relative w-full h-[185px] bg-gray-50 rounded-xl border border-gray-100 p-4 flex items-center justify-center">
          <svg
            className="w-full h-full overflow-visible"
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label="7-day inquiry trend chart"
          >
            <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#e2e8f0" strokeWidth={1} />
            <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#e2e8f0" strokeWidth={1} strokeDasharray="4 4" />

            <path d={pathString} fill="none" stroke="url(#trendGlow)" strokeWidth={3} className="transition-all duration-1000" />
            <path
              d={`${pathString} L ${coordinates[coordinates.length - 1].x} ${height - padding} L ${coordinates[0].x} ${height - padding} Z`}
              fill="url(#trendArea)"
              opacity={0.12}
            />

            {coordinates.map((c, idx) => (
              <g key={idx}>
                <circle cx={c.x} cy={c.y} r={4.5} fill="#C5A880" />
                <text x={c.x} y={c.y - 10} textAnchor="middle" fill="#0F1A3C" fontSize="9" className="font-outfit font-bold">
                  {c.total}
                </text>
                <text x={c.x} y={height - 8} textAnchor="middle" fill="#64748b" fontSize="9" className="font-outfit uppercase font-medium">
                  {c.day}
                </text>
              </g>
            ))}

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
    if (!stats) {
      return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-premium p-12 text-center flex flex-col items-center gap-4">
          <AlertTriangle className="w-10 h-10 text-gray-300" />
          <p className="font-outfit text-sm font-bold text-brandNavy uppercase tracking-wider">No Statistics Available</p>
          <button
            onClick={() => fetchDashboardData(true)}
            className="px-5 py-2 rounded-lg bg-brandNavy text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest transition"
          >
            Retry Sync
          </button>
        </div>
      );
    }
    const s = stats.summary;

    return (
      <div className="flex flex-col gap-8 text-left">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Total Submissions', count: s.totalInquiries, icon: <LayoutDashboard className="w-5 h-5 text-brandGold" />, color: 'border-brandGold bg-white' },
            { title: 'Education Inquiries', count: s.education.total, icon: <BookOpen className="w-5 h-5 text-brandNavy" />, color: 'border-brandNavy bg-white' },
            { title: 'Ventures Inquiries', count: s.ventures.total, icon: <Sun className="w-5 h-5 text-brandNavy" />, color: 'border-brandNavy bg-white' },
            { title: 'Security Inquiries', count: s.security.total, icon: <Shield className="w-5 h-5 text-brandNavy" />, color: 'border-brandNavy bg-white' },
          ].map((item) => (
            <div key={item.title} className={`rounded-xl p-6 border-l-4 flex justify-between items-center shadow-premium border border-gray-200 ${item.color}`}>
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-premium lg:col-span-2">
            {renderTrendChart()}
          </div>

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
                <span className="text-sm font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-md">{s.totalPending} Pending</span>
              </div>

              <div className="flex justify-between items-center bg-gray-50 border border-gray-100 p-4 rounded-lg">
                <div className="flex flex-col">
                  <span className="font-bold text-brandNavy">Contact Resolved</span>
                  <span className="text-[9px] text-gray-400 font-light mt-0.5">Archived under completed</span>
                </div>
                <span className="text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-md">{s.totalContacted} Closed</span>
              </div>
            </div>

            <button
              onClick={() => handleExportData('all')}
              className="w-full flex items-center justify-center gap-2 py-3 bg-brandNavy hover:bg-brandNavyLight text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition-all duration-300 shadow-md mt-2"
            >
              <Download className="w-3.5 h-3.5" />
              Export Inquiries (JSON)
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderTable = (type) => {
    const rawList = inquiries[type] || [];
    const normalizedSearch = searchQuery.trim().toLowerCase();
    const list = rawList.filter((item) => {
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      if (!normalizedSearch) return matchesStatus;
      const haystack = [
        item.name,
        item.phone,
        item.email,
        item.interestedCollege,
        item.requirement,
        item.serviceType,
        item.city,
        item.location,
        item.message,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return matchesStatus && haystack.includes(normalizedSearch);
    });

    const totalForType = pagination?.totals?.[type] ?? rawList.length;
    const hasMore = pagination?.hasMore?.[type] ?? false;

    return (
      <div className="flex flex-col gap-4 text-left">
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 bg-white p-4 rounded-xl border border-gray-100 shadow-premium">
          <div className="flex flex-col sm:flex-row gap-3 flex-grow">
            <div className="relative flex-grow max-w-xs">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, phone, city..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg glass-input"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-xs rounded-lg glass-input font-outfit text-gray-600 bg-white"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending Only</option>
              <option value="contacted">Contacted Only</option>
            </select>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-3">
            <span className="font-outfit text-xs text-gray-500 tracking-wider uppercase font-bold">
              {list.length} / {totalForType} Records
            </span>
            <button
              onClick={() => handleExportData(type)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:border-brandGold text-gray-500 hover:text-brandGold transition duration-300 text-xs font-outfit font-bold tracking-widest uppercase"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {hasMore && (
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs">
            Showing the latest {rawList.length} of {totalForType} records for performance.
          </div>
        )}

        {list.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-center border border-gray-100 rounded-xl bg-white shadow-premium">
            <AlertTriangle className="w-10 h-10 text-gray-300" />
            <h4 className="font-outfit font-bold text-brandNavy text-sm tracking-wider uppercase">No Inquiries Found</h4>
            <p className="text-gray-400 text-xs max-w-xs font-light">
              No records match this division or filter criteria.
            </p>
          </div>
        ) : (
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
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-brandNavy text-sm leading-snug">{item.name}</span>
                        <span className="text-gray-400 font-mono mt-0.5">{item.phone}</span>
                        {item.email && <span className="text-[10px] text-brandGold font-semibold mt-0.5">{item.email}</span>}
                      </div>
                    </td>

                    <td className="p-4 font-semibold text-gray-700">
                      <div className="flex flex-col">
                        <span>{item.interestedCollege || item.requirement || item.serviceType}</span>
                        {item.city && <span className="text-[10px] text-gray-400 font-normal">Location: {item.city}</span>}
                        {item.location && <span className="text-[10px] text-gray-400 font-normal">Location: {item.location}</span>}
                      </div>
                    </td>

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
                        <p className="text-gray-500 text-xs leading-relaxed break-words">{item.message}</p>
                      </div>
                    </td>

                    <td className="p-4 font-mono text-[10px] text-gray-400 whitespace-nowrap">
                      {new Date(item.createdAt).toLocaleString()}
                    </td>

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

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {item.status === 'pending' && (
                          <button
                            onClick={() => handleMarkContacted(type, item._id)}
                            disabled={actionId === item._id}
                            className="p-2 rounded-lg bg-emerald-50 text-emerald-600 hover:text-white hover:bg-emerald-600 transition duration-150 border border-emerald-200 disabled:opacity-50"
                            title="Mark as contacted"
                            aria-label="Mark as contacted"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteInquiry(type, item._id)}
                          disabled={actionId === item._id}
                          className="p-2 rounded-lg bg-red-50 text-red-600 hover:text-white hover:bg-red-600 transition duration-150 border border-red-200 disabled:opacity-50"
                          title="Delete Inquiry"
                          aria-label="Delete inquiry"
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
        )}
      </div>
    );
  };

  const renderAdmins = () => {
    const pwdRules = checkPasswordRules(newAdminForm.password);

    return (
      <div className="flex flex-col gap-8 text-left">
        {/* Create New Admin Form */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-gray-100 shadow-premium">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-4 mb-6">
            <UserPlus className="w-4 h-4 text-brandGold" />
            <h3 className="font-outfit font-bold text-sm text-brandNavy uppercase tracking-wider">
              Create New Administrator
            </h3>
          </div>

          <form onSubmit={handleCreateAdmin} className="grid grid-cols-1 md:grid-cols-2 gap-5" autoComplete="off">
            <div className="flex flex-col gap-1.5">
              <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Username
              </label>
              <input
                type="text"
                required
                minLength={3}
                maxLength={40}
                pattern="[a-zA-Z0-9._-]+"
                placeholder="e.g. ops.admin"
                value={newAdminForm.username}
                onChange={(e) => setNewAdminForm((prev) => ({ ...prev, username: e.target.value }))}
                className="px-3 py-2 text-xs rounded-lg glass-input"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Full Name
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                placeholder="e.g. Rahul Verma"
                value={newAdminForm.name}
                onChange={(e) => setNewAdminForm((prev) => ({ ...prev, name: e.target.value }))}
                className="px-3 py-2 text-xs rounded-lg glass-input"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Email (Optional)
              </label>
              <input
                type="email"
                maxLength={254}
                placeholder="admin@shinegroup.com"
                value={newAdminForm.email}
                onChange={(e) => setNewAdminForm((prev) => ({ ...prev, email: e.target.value }))}
                className="px-3 py-2 text-xs rounded-lg glass-input"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Role
              </label>
              <select
                value={isSuperAdmin ? newAdminForm.role : 'admin'}
                disabled={!isSuperAdmin}
                onChange={(e) => setNewAdminForm((prev) => ({ ...prev, role: e.target.value }))}
                className="px-3 py-2 text-xs rounded-lg glass-input font-outfit text-gray-600 bg-white disabled:bg-gray-100"
              >
                <option value="admin">Admin (manage inquiries &amp; create admins)</option>
                {isSuperAdmin && <option value="superadmin">Superadmin (full RBAC control)</option>}
              </select>
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                Temporary Strong Password
              </label>
              <input
                type="password"
                required
                minLength={12}
                maxLength={72}
                autoComplete="new-password"
                placeholder="Minimum 12 chars with upper, lower, number, and symbol"
                value={newAdminForm.password}
                onChange={(e) => setNewAdminForm((prev) => ({ ...prev, password: e.target.value }))}
                className="px-3 py-2 text-xs rounded-lg glass-input"
              />
              <div className="flex flex-wrap gap-2 mt-1 text-[10px]">
                {[
                  { ok: pwdRules.length, label: '12–72 chars' },
                  { ok: pwdRules.upper, label: 'Uppercase' },
                  { ok: pwdRules.lower, label: 'Lowercase' },
                  { ok: pwdRules.digit, label: 'Number' },
                  { ok: pwdRules.special, label: 'Symbol' },
                ].map((r) => (
                  <span
                    key={r.label}
                    className={`px-2 py-0.5 rounded border ${
                      r.ok
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-gray-50 text-gray-400 border-gray-200'
                    }`}
                  >
                    {r.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={creatingAdmin}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-brandNavy hover:bg-brandNavyLight text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition disabled:opacity-50"
              >
                <UserPlus className="w-4 h-4" />
                {creatingAdmin ? 'Creating...' : 'Create Admin Account'}
              </button>
            </div>
          </form>
        </div>

        {/* Admins Directory */}
        <div className="overflow-x-auto w-full border border-gray-100 rounded-xl bg-white shadow-premium">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 font-outfit uppercase tracking-wider text-[10px] text-gray-500 font-bold">
                <th className="p-4">Administrator</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Last Sign In</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-600 font-outfit">
              {admins.map((item) => {
                const isSelf = item.id === admin?.id;
                return (
                  <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-brandNavy">
                          {item.name} {isSelf && <span className="text-[10px] text-brandGold">(You)</span>}
                        </span>
                        <span className="font-mono text-[11px] text-gray-400">@{item.username}</span>
                        {item.email && <span className="text-[10px] text-gray-500">{item.email}</span>}
                      </div>
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-block text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                          item.role === 'superadmin'
                            ? 'bg-brandNavy text-brandGold border-brandNavy'
                            : 'bg-gray-100 text-gray-700 border-gray-200'
                        }`}
                      >
                        {item.role}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`inline-block text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                          item.isActive
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-red-50 text-red-700 border-red-200'
                        }`}
                      >
                        {item.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="p-4 font-mono text-[10px] text-gray-400">
                      {item.lastLoginAt ? new Date(item.lastLoginAt).toLocaleString() : 'Never'}
                    </td>
                    <td className="p-4 text-right">
                      {isSuperAdmin && !isSelf ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleToggleAdminStatus(item)}
                            disabled={actionId === item.id}
                            className="p-2 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-600 hover:text-white border border-amber-200 transition disabled:opacity-50"
                            title={item.isActive ? 'Deactivate admin' : 'Activate admin'}
                            aria-label={item.isActive ? 'Deactivate admin' : 'Activate admin'}
                          >
                            <Power className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteAdmin(item)}
                            disabled={actionId === item.id}
                            className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 transition disabled:opacity-50"
                            title="Delete admin"
                            aria-label="Delete admin"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] text-gray-400">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderAccountSecurity = () => (
    <div className="flex flex-col gap-6 text-left max-w-xl">
      <div className="bg-white p-6 sm:p-8 rounded-xl border border-gray-100 shadow-premium">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-4 mb-6">
          <KeyRound className="w-4 h-4 text-brandGold" />
          <h3 className="font-outfit font-bold text-sm text-brandNavy uppercase tracking-wider">
            Change My Password
          </h3>
        </div>

        <form onSubmit={handleChangePassword} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
              Current Password
            </label>
            <input
              type="password"
              required
              autoComplete="current-password"
              maxLength={72}
              value={passwordForm.currentPassword}
              onChange={(e) => setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }))}
              className="px-3 py-2 text-xs rounded-lg glass-input"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
              New Strong Password
            </label>
            <input
              type="password"
              required
              minLength={12}
              maxLength={72}
              autoComplete="new-password"
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }))}
              className="px-3 py-2 text-xs rounded-lg glass-input"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-outfit text-[11px] font-bold text-gray-500 uppercase tracking-wider">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              minLength={12}
              maxLength={72}
              autoComplete="new-password"
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm((prev) => ({ ...prev, confirmPassword: e.target.value }))}
              className="px-3 py-2 text-xs rounded-lg glass-input"
            />
          </div>

          <button
            type="submit"
            disabled={changingPassword}
            className="w-fit inline-flex items-center gap-2 px-6 py-2.5 bg-brandNavy hover:bg-brandNavyLight text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest rounded-lg transition disabled:opacity-50 mt-2"
          >
            {changingPassword ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl border border-red-100 shadow-premium flex flex-col gap-3">
        <h4 className="font-outfit font-bold text-xs text-red-700 uppercase tracking-wider">
          Session Revocation
        </h4>
        <p className="text-xs text-gray-500 font-light">
          Immediately invalidate all active tokens and cookies across every device signed into your account.
        </p>
        <button
          onClick={handleLogoutAll}
          className="w-fit inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-600 hover:text-white text-xs font-outfit font-bold uppercase tracking-widest transition"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out All Devices
        </button>
      </div>
    </div>
  );

  const tabs = [
    { id: 'overview', name: 'Dashboard Stats', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'education', name: 'Education Inquiries', icon: <BookOpen className="w-4 h-4 text-brandNavy" /> },
    { id: 'ventures', name: 'Ventures Inquiries', icon: <Sun className="w-4 h-4 text-brandNavy" /> },
    { id: 'security', name: 'Security Inquiries', icon: <Shield className="w-4 h-4 text-brandNavy" /> },
    { id: 'admins', name: 'Manage Admins', icon: <Users className="w-4 h-4 text-brandNavy" /> },
    { id: 'account', name: 'Account Security', icon: <KeyRound className="w-4 h-4 text-brandNavy" /> },
  ];

  return (
    <div className="relative w-full px-6 pt-28 pb-12 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 bg-offWhite min-h-screen">
      <NoIndex />

      <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-4">
        <div className="bg-brandNavyDark text-white p-6 rounded-xl border border-white/5 flex flex-col items-center gap-2 text-center shadow-xl">
          <Shield className="w-9 h-9 text-brandGold shrink-0" />
          <span className="font-outfit font-bold text-sm text-white tracking-widest">
            ADMIN PANEL
          </span>
          {admin && (
            <>
              <span className="text-xs text-gray-300 font-medium">{admin.name}</span>
              <span className="text-[10px] font-mono text-gray-400">@{admin.username}</span>
              <span className="mt-1 text-[9px] font-outfit font-bold tracking-widest uppercase px-2.5 py-0.5 rounded bg-brandGold/20 text-brandGold border border-brandGold/30">
                {admin.role}
              </span>
            </>
          )}
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-100 flex flex-col gap-2 shadow-premium text-left">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSearchQuery('');
                setStatusFilter('all');
                setError('');
                setNotice('');
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-outfit text-xs font-bold tracking-widest uppercase transition-all duration-300 border-l-4 ${
                activeTab === tab.id
                  ? 'bg-gray-50 text-brandGold border-brandGold'
                  : 'text-gray-500 border-transparent hover:text-brandNavy hover:bg-gray-50'
              }`}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}

          <hr className="border-gray-100 my-2" />

          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-outfit text-xs font-bold tracking-widest uppercase text-red-500 hover:text-white hover:bg-red-500 border-l-4 border-transparent transition-all duration-300"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>

        <button
          onClick={() => fetchDashboardData(true)}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-gray-200 bg-white hover:border-brandGold hover:text-brandGold transition duration-300 text-xs font-outfit font-bold text-gray-500 uppercase tracking-widest shadow-premium"
        >
          <RefreshCw className={`w-3.5 h-3.5 shrink-0 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Data</span>
        </button>
      </aside>

      <main className="flex-grow flex flex-col gap-6 min-w-0">
        {error && (
          <div role="alert" className="p-4 rounded-xl border border-red-500/20 bg-red-50 text-red-700 text-xs flex items-center gap-2 text-left">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {notice && (
          <div role="status" className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-50 text-emerald-700 text-xs flex items-center gap-2 text-left">
            <CheckCircle className="w-5 h-5 shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <span className="w-10 h-10 border-4 border-brandNavy border-t-transparent rounded-full animate-spin"></span>
            <span className="font-outfit text-xs text-gray-400 uppercase tracking-widest animate-pulse">Loading Secure Workspace...</span>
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
              {activeTab === 'admins' && renderAdmins()}
              {activeTab === 'account' && renderAccountSecurity()}
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
