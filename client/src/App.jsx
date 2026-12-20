import { useEffect, useMemo, useState } from 'react';
import { BriefcaseBusiness, Plus, Search, LayoutDashboard, CalendarDays, MapPin, Pencil, Trash2, X, CheckCircle2, Clock3, XCircle, Send, RefreshCw } from 'lucide-react';
import { getApplications, createApplication, updateApplication, deleteApplication, getErrorMessage } from './api';

const emptyForm = { company: '', role: '', status: 'Applied', location: '', packageLpa: '', appliedDate: new Date().toISOString().slice(0, 10), notes: '' };
const statuses = ['Applied', 'Interview', 'Selected', 'Rejected'];

function App() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function loadApplications() {
    try {
      setLoading(true);
      setError('');
      const { data } = await getApplications();
      setApplications(data.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadApplications(); }, []);

  const visibleApplications = useMemo(() => applications.filter((item) => {
    const matchesSearch = `${item.company} ${item.role}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (filter === 'All' || item.status === filter);
  }), [applications, search, filter]);

  const stats = useMemo(() => ({
    total: applications.length,
    Applied: applications.filter((a) => a.status === 'Applied').length,
    Interview: applications.filter((a) => a.status === 'Interview').length,
    Selected: applications.filter((a) => a.status === 'Selected').length,
    Rejected: applications.filter((a) => a.status === 'Rejected').length
  }), [applications]);

  function openAdd() {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEdit(item) {
    setEditing(item._id);
    setForm({
      company: item.company || '', role: item.role || '', status: item.status || 'Applied',
      location: item.location || '', packageLpa: item.packageLpa ?? '',
      appliedDate: item.appliedDate ? new Date(item.appliedDate).toISOString().slice(0, 10) : '',
      notes: item.notes || ''
    });
    setModalOpen(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.company.trim() || !form.role.trim()) {
      setError('Company and job role are required.');
      return;
    }
    try {
      setSaving(true);
      setError('');
      const payload = { ...form, company: form.company.trim(), role: form.role.trim(), packageLpa: form.packageLpa === '' ? null : Number(form.packageLpa) };
      if (editing) await updateApplication(editing, payload);
      else await createApplication(payload);
      setModalOpen(false);
      await loadApplications();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Delete the application for ${item.company}?`)) return;
    try {
      await deleteApplication(item._id);
      setApplications((current) => current.filter((a) => a._id !== item._id));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><BriefcaseBusiness size={21} /></span><span>jobtrack</span></div>
        <div className="side-label">WORKSPACE</div>
        <div className="nav-item active"><LayoutDashboard size={18} /> Dashboard</div>
        <div className="side-tip"><div className="tip-icon"><CalendarDays size={18} /></div><strong>Stay on track</strong><p>Keep every opportunity organized and take the next step with confidence.</p></div>
        <div className="sidebar-footer"><span className="avatar">PK</span><div><strong>My workspace</strong><small>Personal job search</small></div></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>Dashboard</strong></div><div className="top-right"><span className="today-label">YOUR CAREER OVERVIEW</span><span className="avatar small">PK</span></div></header>
        <section className="page-heading">
          <div><div className="eyebrow">OVERVIEW</div><h1>Job applications</h1><p>Track your opportunities and keep your job search moving forward.</p></div>
          <button className="primary-btn" onClick={openAdd}><Plus size={18} /> Add application</button>
        </section>

        {error && <div className="error-banner"><span>{error}</span><button onClick={() => setError('')} aria-label="Dismiss"><X size={16} /></button></div>}

        <section className="stats-grid">
          <StatCard title="Total applications" value={stats.total} icon={<BriefcaseBusiness />} tone="purple" subtitle="All opportunities" />
          <StatCard title="Applied" value={stats.Applied} icon={<Send />} tone="blue" subtitle="Waiting for response" />
          <StatCard title="Interviews" value={stats.Interview} icon={<Clock3 />} tone="orange" subtitle="Next steps in progress" />
          <StatCard title="Selected" value={stats.Selected} icon={<CheckCircle2 />} tone="green" subtitle="Offers and wins" />
        </section>

        <section className="list-panel">
          <div className="panel-heading"><div><h2>Recent applications</h2><p>Manage and review your job opportunities.</p></div><button className="icon-btn" onClick={loadApplications} title="Refresh"><RefreshCw size={17} /></button></div>
          <div className="toolbar">
            <div className="search-box"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search company or role..." /></div>
            <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status"><option>All</option>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
          </div>
          {loading ? <div className="empty-state">Loading applications...</div> : visibleApplications.length === 0 ? (
            <div className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={25} /></div><h3>{applications.length ? 'No matching applications' : 'Your job tracker is ready'}</h3><p>{applications.length ? 'Try changing your search or filter.' : 'Add your first application to start organizing your job search.'}</p>{!applications.length && <button className="primary-btn" onClick={openAdd}><Plus size={17} /> Add your first application</button>}</div>
          ) : (
            <div className="table-wrap"><table><thead><tr><th>COMPANY / ROLE</th><th>LOCATION</th><th>APPLIED DATE</th><th>PACKAGE</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>
              {visibleApplications.map((item) => <tr key={item._id}>
                <td><div className="company-cell"><div className="company-logo">{item.company.slice(0, 1).toUpperCase()}</div><div><strong>{item.company}</strong><small>{item.role}</small></div></div></td>
                <td className="muted-cell">{item.location ? <span className="location"><MapPin size={13} />{item.location}</span> : '—'}</td>
                <td className="muted-cell">{item.appliedDate ? new Date(item.appliedDate).toLocaleDateString() : '—'}</td>
                <td className="muted-cell">{item.packageLpa !== null && item.packageLpa !== undefined ? `${item.packageLpa} LPA` : '—'}</td>
                <td><StatusBadge status={item.status} /></td>
                <td><div className="actions"><button className="action-btn" onClick={() => openEdit(item)} title="Edit"><Pencil size={15} /></button><button className="action-btn delete" onClick={() => handleDelete(item)} title="Delete"><Trash2 size={15} /></button></div></td>
              </tr>)}
            </tbody></table></div>
          )}
          <div className="panel-footer"><span>Showing {visibleApplications.length} of {applications.length} applications</span><span className="secure-note"><span className="status-dot" /> Data stored in MongoDB</span></div>
        </section>
        <footer className="footer">JobTrack <span>·</span> Keep your next opportunity within reach.</footer>
      </main>

      {modalOpen && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}>
        <form className="modal" onSubmit={handleSubmit}>
          <div className="modal-heading"><div><div className="eyebrow">{editing ? 'UPDATE DETAILS' : 'NEW OPPORTUNITY'}</div><h2>{editing ? 'Edit application' : 'Add application'}</h2></div><button type="button" className="icon-btn" onClick={() => setModalOpen(false)}><X size={19} /></button></div>
          <div className="form-grid">
            <label>Company name *<input required maxLength="100" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="e.g. Frigga" /></label>
            <label>Job role *<input required maxLength="100" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. Software Developer" /></label>
            <label>Application status<select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{statuses.map((s) => <option key={s}>{s}</option>)}</select></label>
            <label>Location<input maxLength="100" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g. Bengaluru" /></label>
            <label>Package (LPA)<input type="number" min="0" step="0.1" value={form.packageLpa} onChange={(e) => setForm({ ...form, packageLpa: e.target.value })} placeholder="e.g. 6" /></label>
            <label>Applied date<input type="date" value={form.appliedDate} onChange={(e) => setForm({ ...form, appliedDate: e.target.value })} /></label>
            <label className="full-width">Notes<textarea rows="3" maxLength="1000" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Interview details, follow-up reminders, etc." /></label>
          </div>
          <div className="modal-actions"><button type="button" className="secondary-btn" onClick={() => setModalOpen(false)}>Cancel</button><button className="primary-btn" disabled={saving}>{saving ? 'Saving...' : editing ? 'Save changes' : 'Save application'}</button></div>
        </form>
      </div>}
    </div>
  );
}

function StatCard({ title, value, icon, tone, subtitle }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-title">{title}</div><div className="stat-value">{value}</div><div className="stat-subtitle">{subtitle}</div></div>;
}

function StatusBadge({ status }) {
  const className = status.toLowerCase();
  const Icon = status === 'Selected' ? CheckCircle2 : status === 'Rejected' ? XCircle : status === 'Interview' ? Clock3 : Send;
  return <span className={`status-badge ${className}`}><Icon size={13} />{status}</span>;
}

export default App;
