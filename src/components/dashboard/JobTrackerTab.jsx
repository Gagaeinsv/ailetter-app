import React, { useState, useEffect } from 'react';

const getStatuses = (dict) => {
  const t = (k, fb) => dict?.[k] || fb;
  return [
    { key: 'applied',   label: t('trackerStatusApplied',   'Applied'),   color: '#6366f1', bg: 'bg-indigo-500/10',  border: 'border-indigo-500/20',  dot: 'bg-indigo-400'  },
    { key: 'interview', label: t('trackerStatusInterview', 'Interview'), color: '#f59e0b', bg: 'bg-amber-500/10',   border: 'border-amber-500/20',   dot: 'bg-amber-400'   },
    { key: 'offer',     label: t('trackerStatusOffer',     'Offer'),     color: '#22c55e', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', dot: 'bg-emerald-400' },
    { key: 'rejected',  label: t('trackerStatusRejected',  'Rejected'),  color: '#ef4444', bg: 'bg-red-500/10',     border: 'border-red-500/20',     dot: 'bg-red-400'     },
  ];
};

const daysSince = (dateStr) => {
  if (!dateStr) return null;
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
};

const JobCard = ({ job, onEdit, onDelete, onStatusChange, onOpenCv, dict }) => {
  const t = (k, fb) => dict?.[k] || fb;
  const STATUSES = getStatuses(dict);
  const st   = STATUSES.find(s => s.key === job.status) || STATUSES[0];
  const days = daysSince(job.date);
  return (
    <div className="bg-[#0f172a] border border-[#334155] rounded-xl p-4 space-y-2 group hover:border-[#475569] transition-all">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-black text-white text-sm truncate">{job.company || '—'}</p>
          <p className="text-[11px] text-slate-400 truncate">{job.role || '—'}</p>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button onClick={() => onEdit(job)} className="p-1.5 text-slate-500 hover:text-white rounded-lg hover:bg-[#1e293b] transition-all" title="Edit">✏️</button>
          <button onClick={() => onDelete(job.id)} className="p-1.5 text-slate-500 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all" title="Delete">🗑</button>
        </div>
      </div>
      {job.notes && <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">{job.notes}</p>}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
          <select value={job.status} onChange={e => onStatusChange(job.id, e.target.value)}
            className="text-[10px] font-bold bg-transparent outline-none cursor-pointer" style={{ color: st.color }}>
            {STATUSES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
        </div>
        {days !== null && (
          <span className="text-[9px] text-slate-600">
            {days === 0 ? t('trackerToday', 'Today') : `${days}${t('trackerDaysAgo', 'd ago')}`}
          </span>
        )}
      </div>
      {job.linkedCvName && (
        <button
          type="button"
          onClick={() => onOpenCv && onOpenCv(job)}
          className="inline-flex items-center gap-1.5 max-w-full px-2.5 py-1 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/25 text-[10px] font-bold text-indigo-300 truncate transition-colors"
          title="Open attached CV in CV Maker"
        >
          <span>📄</span>
          <span className="truncate">{job.linkedCvName}</span>
        </button>
      )}
      {job.url && (
        <a href={job.url} target="_blank" rel="noopener noreferrer"
          className="text-[10px] text-indigo-400 hover:text-indigo-300 truncate block transition-colors">
          ↗ {job.url.replace(/^https?:\/\//, '').substring(0, 40)}
        </a>
      )}
    </div>
  );
};

const JobForm = ({ initial, savedCvs = [], onSave, onCancel, dict }) => {
  const t = (k, fb) => dict?.[k] || fb;
  const STATUSES = getStatuses(dict);
  const [form, setForm] = useState(initial || {
    company: '',
    role: '',
    url: '',
    notes: '',
    status: 'applied',
    date: new Date().toISOString().slice(0, 10),
    linkedCvId: '',
    linkedCvName: '',
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-5 space-y-3">
      <h3 className="font-black text-white text-sm">{initial?.id ? t('trackerEdit', 'Edit Application') : t('trackerAdd', 'Add Application')}</h3>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">{t('trackerCompany', 'Company')} *</label>
          <input value={form.company} onChange={e => set('company', e.target.value)} placeholder="Google"
            className="w-full bg-[#0f172a] border border-[#334155] rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-[#6366f1] transition-colors" />
        </div>
        <div>
          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">{t('trackerRole', 'Role')} *</label>
          <input value={form.role} onChange={e => set('role', e.target.value)} placeholder="Product Manager"
            className="w-full bg-[#0f172a] border border-[#334155] rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-[#6366f1] transition-colors" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">{t('trackerStatus', 'Status')}</label>
          <select value={form.status} onChange={e => set('status', e.target.value)}
            className="w-full bg-[#0f172a] border border-[#334155] rounded-xl px-3 py-2 text-sm text-white outline-none">
            {STATUSES.map(s => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
        </div>
        <div>
          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">{t('trackerDate', 'Date Applied')}</label>
          <input type="date" value={form.date} onChange={e => set('date', e.target.value)}
            className="w-full bg-[#0f172a] border border-[#334155] rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-[#6366f1] transition-colors" />
        </div>
      </div>
      <div>
        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">{t('trackerUrl', 'Job URL')}</label>
        <input value={form.url} onChange={e => set('url', e.target.value)} placeholder="https://..."
          className="w-full bg-[#0f172a] border border-[#334155] rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-[#6366f1] transition-colors" />
      </div>
      <div>
        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">{t('trackerCvVersion', 'Attached CV Version')}</label>
        {savedCvs.length > 0 ? (
          <select
            value={form.linkedCvId || ''}
            onChange={(e) => {
              const selectedId = e.target.value;
              const match = savedCvs.find((c) => String(c.id) === selectedId);
              setForm((f) => ({
                ...f,
                linkedCvId: selectedId,
                linkedCvName: match ? (match.fileName || match.profession || 'Saved CV') : '',
              }));
            }}
            className="w-full bg-[#0f172a] border border-[#334155] rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-[#6366f1] transition-colors"
          >
            <option value="">{t('trackerNoCv', '— No CV attached —')}</option>
            {savedCvs.map((cv) => (
              <option key={cv.id} value={String(cv.id)}>
                {cv.fileName || cv.profession || 'Saved CV'}
              </option>
            ))}
          </select>
        ) : (
          <p className="text-[11px] text-slate-500 bg-[#0f172a]/60 border border-[#334155]/60 rounded-xl px-3 py-2">
            {t('trackerNoSavedCvs', 'Save a CV in CV Maker to attach versions here.')}
          </p>
        )}
      </div>
      <div>
        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">{t('trackerNotes', 'Notes')}</label>
        <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={2}
          placeholder="Interview date, contact name, salary range..."
          className="w-full bg-[#0f172a] border border-[#334155] rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-[#6366f1] resize-none transition-colors" />
      </div>
      <div className="flex gap-3 pt-1">
        <button onClick={() => { if (!form.company || !form.role) return; onSave(form); }}
          disabled={!form.company || !form.role}
          className="flex-1 py-2.5 bg-[#6366f1] hover:bg-[#5458ee] disabled:opacity-50 rounded-xl font-black text-xs uppercase tracking-widest transition-all active:scale-95">
          {initial?.id ? t('trackerSaveEdit', 'Save Changes') : t('trackerSave', 'Add Application')}
        </button>
        <button onClick={onCancel} className="px-5 py-2.5 bg-[#0f172a] text-slate-400 border border-[#334155] rounded-xl font-semibold text-xs transition-all active:scale-95">
          {t('trackerCancel', 'Cancel')}
        </button>
      </div>
    </div>
  );
};

const JobTrackerTab = ({
  dict,
  user,
  trackerJobs = [],
  trackerSyncStatus,
  upsertTrackerJob,
  patchTrackerJob,
  removeTrackerJob,
  trackerFilter,
  setTrackerFilter,
  trackerEditJob,
  setTrackerEditJob,
  trackerAddDate,
  setTrackerAddDate,
  savedCvs = [],
  handleSelectSavedCv,
  setActiveTab,
  showNotification,
}) => {
  const t = (k, fb) => dict?.[k] || fb;
  const STATUSES = getStatuses(dict);

  const jobs = Array.isArray(trackerJobs) ? trackerJobs : [];
  const [showForm, setShowForm]         = useState(false);
  const [editJob, setEditJob]           = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [search, setSearch]             = useState('');

  // Sync filter status
  useEffect(() => {
    if (trackerFilter) {
      setFilterStatus(trackerFilter);
    }
  }, [trackerFilter]);

  // Sync edit job state
  useEffect(() => {
    if (trackerEditJob) {
      setEditJob(trackerEditJob);
      setShowForm(true);
      if (setTrackerEditJob) setTrackerEditJob(null);
    }
  }, [trackerEditJob, setTrackerEditJob]);

  // Sync add date state
  const [prefilledDate, setPrefilledDate] = useState('');
  useEffect(() => {
    if (trackerAddDate) {
      setEditJob(null);
      setPrefilledDate(trackerAddDate);
      setShowForm(true);
      if (setTrackerAddDate) setTrackerAddDate(null);
    }
  }, [trackerAddDate, setTrackerAddDate]);

  const addJob = (form) => {
    upsertTrackerJob?.({ ...form, id: Date.now() });
    setShowForm(false);
  };
  const updateJob = (form) => {
    upsertTrackerJob?.({ ...form, id: form.id });
    setEditJob(null);
  };
  const deleteJob = (id) => {
    if (!window.confirm(t('trackerDeleteConfirm', 'Delete this application?'))) return;
    removeTrackerJob?.(id);
  };
  const changeStatus = (id, status) => patchTrackerJob?.(id, { status });

  const openLinkedCv = (job) => {
    const match = savedCvs.find((c) => String(c.id) === String(job.linkedCvId))
      || savedCvs.find((c) => c.fileName === job.linkedCvName);
    if (match && handleSelectSavedCv) {
      handleSelectSavedCv(match);
    }
    if (setActiveTab) setActiveTab('cv-maker');
    if (showNotification && job.linkedCvName) {
      showNotification(`Opened CV: ${job.linkedCvName}`);
    }
  };

  const filtered = jobs.filter(j => {
    const matchStatus = filterStatus === 'all' || j.status === filterStatus;
    const matchSearch = !search || j.company?.toLowerCase().includes(search.toLowerCase()) || j.role?.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const countByStatus = (key) => jobs.filter(j => j.status === key).length;

  return (
    <div className="h-full overflow-y-auto bg-[#0f172a] p-4 md:p-8 custom-scrollbar">
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-black text-white">{t('trackerTitle', 'Job Tracker')}</h2>
            <p className="text-slate-500 text-sm mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{jobs.length} {t('trackerSubtitle', 'applications tracked')}</span>
              {user?.uid && trackerSyncStatus === 'syncing' && (
                <span className="text-indigo-400 text-xs">{dict?.trackerJobsSyncing}</span>
              )}
              {user?.uid && trackerSyncStatus === 'error' && (
                <span className="text-amber-400 text-xs">{dict?.trackerJobsSyncError}</span>
              )}
              {user?.uid && trackerSyncStatus === 'synced' && (
                <span className="text-emerald-500/80 text-xs">{dict?.trackerJobsSynced}</span>
              )}
            </p>
          </div>
          <button onClick={() => { setEditJob(null); setShowForm(true); }}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#6366f1] hover:bg-[#5458ee] rounded-xl font-black text-sm transition-all active:scale-95 shadow-lg shadow-indigo-500/20">
            {t('trackerAdd', '+ Add Application')}
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {STATUSES.map(s => (
            <div key={s.key} className={`${s.bg} border ${s.border} rounded-xl p-4`}>
              <p className="text-2xl font-black" style={{ color: s.color }}>{countByStatus(s.key)}</p>
              <p className="text-xs font-bold text-slate-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {(showForm || editJob) && (
          <div className="mb-6">
            <JobForm
              initial={editJob || (prefilledDate ? { company: '', role: '', url: '', notes: '', status: 'applied', date: prefilledDate, linkedCvId: '', linkedCvName: '' } : undefined)}
              savedCvs={savedCvs}
              onSave={editJob ? updateJob : addJob}
              onCancel={() => { setShowForm(false); setEditJob(null); setPrefilledDate(''); }}
              dict={dict}
            />
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder={t('trackerSearch', 'Search company or role…')}
            className="flex-1 bg-[#1e293b] border border-[#334155] rounded-xl py-2.5 px-4 text-sm text-white outline-none focus:border-[#6366f1] transition-colors" />
          <div className="flex bg-[#1e293b] rounded-xl p-1 border border-[#334155] overflow-x-auto max-w-full shrink-0 custom-scrollbar">
            <button onClick={() => setFilterStatus('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${filterStatus === 'all' ? 'bg-[#6366f1] text-white' : 'text-slate-400 hover:text-white'}`}>
              {t('trackerAll', 'All')}
            </button>
            {STATUSES.map(s => (
              <button key={s.key} onClick={() => setFilterStatus(s.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${filterStatus === s.key ? 'text-white' : 'text-slate-400 hover:text-white'}`}
                style={filterStatus === s.key ? { background: s.color } : {}}>
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">📋</p>
            <p className="text-white font-bold text-lg mb-2">
              {jobs.length === 0 ? t('trackerEmpty', 'Start tracking your applications') : t('trackerNoResults', 'No applications found')}
            </p>
            <p className="text-slate-500 text-sm">
              {jobs.length === 0 ? t('trackerEmptyDesc', 'Click "Add Application" to log your first job application.') : t('trackerNoResultsDesc', 'Try a different filter or search term.')}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(job => (
              <JobCard key={String(job.id)} job={job}
                onEdit={(j) => { setEditJob(j); setShowForm(false); }}
                onDelete={deleteJob}
                onStatusChange={changeStatus}
                onOpenCv={openLinkedCv}
                dict={dict}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobTrackerTab;
