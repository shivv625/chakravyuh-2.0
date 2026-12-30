'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Shield,
  Users,
  IndianRupee,
  CheckCircle2,
  Search,
  Download,
  RefreshCw,
  LogOut,
  Eye,
  Trash2,
  X,
  Mail,
  ExternalLink,
  AlertTriangle,
  Lock,
  Database,
  Trophy,
  Bot,
} from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import { RegistrationDocument } from '@/lib/mongodb';
import {
  applyControlOverrides,
  computeFrontendStats,
  hideTeamLocally,
  loadControlState,
  type ControlFrontendState,
} from '@/lib/controlOverrides';

export default function ControlDashboardPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [mongoConfigured, setMongoConfigured] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [rawRegistrations, setRawRegistrations] = useState<RegistrationDocument[]>([]);
  const [controlState, setControlState] = useState<ControlFrontendState>({
    overrides: {},
    hiddenTeamIds: [],
  });
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [psFilter, setPsFilter] = useState('ALL');
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);

  const syncControlState = useCallback(() => {
    setControlState(loadControlState());
  }, []);

  const fetchRegistrations = useCallback(async () => {
    setLoadingData(true);
    setDataError('');
    try {
      const res = await fetch('/api/admin/registrations');
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (!res.ok || !data.success) {
        setDataError(data.error || 'Failed to load registrations.');
      } else {
        setMongoConfigured(Boolean(data.mongoConfigured));
        setRawRegistrations(data.registrations || []);
      }
    } catch {
      setDataError('Network error loading registrations.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    syncControlState();
    const handleVisibilityOrStorage = () => syncControlState();
    window.addEventListener('storage', handleVisibilityOrStorage);
    window.addEventListener('focus', handleVisibilityOrStorage);
    return () => {
      window.removeEventListener('storage', handleVisibilityOrStorage);
      window.removeEventListener('focus', handleVisibilityOrStorage);
    };
  }, [syncControlState]);

  useEffect(() => {
    fetch('/api/admin/login')
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        setMongoConfigured(Boolean(d.mongoConfigured));
        if (d.authenticated) {
          fetchRegistrations();
        }
      })
      .catch(() => {})
      .finally(() => setAuthChecked(true));
  }, [fetchRegistrations]);

  const registrations = useMemo(
    () => applyControlOverrides(rawRegistrations, controlState),
    [rawRegistrations, controlState]
  );

  const stats = useMemo(
    () => computeFrontendStats(registrations),
    [registrations]
  );

  const selectedTeam = useMemo(
    () => (selectedTeamId ? registrations.find((r) => r.teamId === selectedTeamId) ?? null : null),
    [registrations, selectedTeamId]
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.authenticated) {
        setLoginError(data.error || 'Invalid passcode');
      } else {
        setAuthenticated(true);
        setMongoConfigured(Boolean(data.mongoConfigured));
        setPassword('');
        fetchRegistrations();
      }
    } catch {
      setLoginError('Network error logging in.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' });
    setAuthenticated(false);
    setRawRegistrations([]);
  };

  const handleLocalHide = (teamId: string) => {
    if (!confirm(`Remove team ${teamId} from this console view?`)) return;
    const next = hideTeamLocally(teamId);
    setControlState(next);
    if (selectedTeamId === teamId) setSelectedTeamId(null);
  };

  const filteredRegistrations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return registrations.filter((doc) => {
      const matchesPs =
        psFilter === 'ALL' || doc.problemStatementId === psFilter;
      if (!matchesPs) return false;
      if (!q) return true;
      return (
        doc.teamId.toLowerCase().includes(q) ||
        doc.teamName.toLowerCase().includes(q) ||
        doc.collegeName.toLowerCase().includes(q) ||
        doc.leader.name.toLowerCase().includes(q) ||
        doc.leader.email.toLowerCase().includes(q) ||
        doc.leader.phone.includes(q) ||
        doc.paymentId.toLowerCase().includes(q) ||
        doc.orderId.toLowerCase().includes(q)
      );
    });
  }, [registrations, searchQuery, psFilter]);

  const handleExportCsv = () => {
    const headers = [
      'Team ID',
      'Team Name',
      'College Name',
      'PS Code',
      'PS Title',
      'Team Size',
      'Amount (INR)',
      'Payment Status',
      'Payment ID',
      'Order ID',
      'Email Sent',
      'Registered At',
      'Leader Name',
      'Leader Phone',
      'Leader Email',
      'Leader Roll No. / Registration No',
      'Leader GitHub',
      'Members Roster',
    ];

    const escapeCsv = (val: unknown) => {
      let str = String(val ?? '');
      if (/^[=+\-@\t\r]/.test(str)) {
        str = `'${str}`;
      }
      return `"${str.replace(/"/g, '""')}"`;
    };

    const rows = filteredRegistrations.map((r) => {
      const memberList = (r.members || [])
        .map(
          (m, i) =>
            `M${i + 2}: ${m.name} (${m.collegeName || r.collegeName}, Roll/Reg: ${m.rollNo}, ${m.phone}, ${m.email})`
        )
        .join(' | ');
      return [
        r.teamId,
        r.teamName,
        r.collegeName,
        r.problemStatementCode,
        r.problemStatementTitle,
        r.teamSize,
        r.amountInr,
        r.paymentStatus,
        r.paymentId,
        r.orderId,
        r.emailSent ? 'Yes' : 'No',
        r.registeredAt,
        r.leader.name,
        r.leader.phone,
        r.leader.email,
        r.leader.rollNo,
        r.leader.github,
        memberList,
      ]
        .map(escapeCsv)
        .join(',');
    });

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chakravyuh2-registrations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#1A0B04] flex items-center justify-center text-gold-highlight font-headline">
        Loading War Room Console...
      </div>
    );
  }

  // Login Gate
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#1A0B04] text-cream-parchment flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-cream-parchment text-navy-ink border-4 border-gold-rich rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex items-center gap-3 border-b border-gold-rich/50 pb-4">
            <div className="w-11 h-11 rounded-full bg-dark-chocolate border-2 border-gold-highlight flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-gold-highlight" />
            </div>
            <div>
              <span className="font-label text-[11px] uppercase text-bronze-brown font-bold tracking-widest block">
                Chakravyuh 2.0 · Organizers
              </span>
              <h1 className="font-headline text-xl font-black text-dark-chocolate">
                War Room Admin Panel
              </h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-xs uppercase text-bronze-brown font-bold">
                Commander Passcode *
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter commander passcode"
                className="w-full bg-light-surface-container-lowest border-0 border-b-2 border-gold-rich px-3 py-2.5 font-body text-navy-ink focus:border-saffron focus:ring-0"
              />
            </label>

            {loginError && (
              <p className="text-xs font-bold text-red-700 bg-red-50 border border-red-300 rounded px-3 py-2">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-xl bg-dark-chocolate text-gold-highlight font-headline text-sm uppercase font-black tracking-wider border-2 border-gold-rich hover:bg-bronze-brown transition-colors"
            >
              {loggingIn ? 'Verifying...' : 'Unlock Admin Panel'}
            </button>
          </form>

          <Link
            href="/"
            className="text-center text-xs text-bronze-brown hover:underline font-bold"
          >
            ← Back to Website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-parchment text-navy-ink flex flex-col">
      {/* Top Navbar */}
      <header className="bg-dark-chocolate text-cream-parchment border-b-2 border-gold-rich px-4 sm:px-6 py-3.5 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gold-highlight bg-dark-chocolate">
              <Image
                src="/assets/chakravyuh_logo.png"
                alt="Chakravyuh"
                fill
                sizes="36px"
                className="object-contain p-0.5"
              />
            </div>
            <div>
              <h1 className="font-display text-base sm:text-lg text-gold-highlight font-black leading-none">
                CHAKRAVYUH 2.0 · ADMIN PANEL
              </h1>
              <span className="text-[11px] text-cream-parchment/75 font-mono">
                MongoDB Atlas Registrations &amp; Razorpay Payment Ledger
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                mongoConfigured
                  ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                  : 'bg-amber-950/60 border-amber-400/50 text-amber-200'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>{mongoConfigured ? 'Atlas Connected' : 'Atlas URI Pending'}</span>
            </span>

            <button
              type="button"
              onClick={fetchRegistrations}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bronze-brown/70 hover:bg-bronze-brown text-gold-highlight text-xs font-bold border border-gold-rich/50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredRegistrations.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-rich hover:bg-gold-highlight text-dark-chocolate text-xs font-black uppercase disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>

            <Link
              href="/control/edit"
              aria-label="Assistant"
              title="Assistant"
              className="inline-flex items-center justify-center p-1.5 rounded-lg border border-gold-rich/50 hover:bg-bronze-brown/70 text-gold-highlight transition-colors"
            >
              <Bot className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gold-rich/50 hover:bg-red-950/50 text-cream-parchment text-xs font-bold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6 flex-1">
        {/* MongoDB Atlas Pending Notice */}
        {!mongoConfigured && (
          <div className="bg-amber-50 border-2 border-gold-rich rounded-xl p-4 flex items-start gap-3 text-sm text-dark-chocolate shadow-xs">
            <AlertTriangle className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">MongoDB Atlas connection URI is not configured yet.</p>
              <p className="text-xs text-navy-ink/85 mt-1">
                Add your <code>MONGODB_URI=&quot;mongodb+srv://...&quot;</code> inside{' '}
                <code>.env.local</code> and restart the server. All registrations and Razorpay payments will automatically save here once connected.
              </p>
            </div>
          </div>
        )}

        {dataError && (
          <div className="bg-red-50 border-2 border-red-400 text-red-800 rounded-xl p-4 text-sm font-bold">
            {dataError}
          </div>
        )}

        {/* Stats Bento Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-light-surface-container-low border-2 border-gold-rich/70 rounded-xl p-4 shadow-xs">
            <div className="flex items-center justify-between text-bronze-brown mb-1">
              <span className="font-label text-xs uppercase font-bold">Registered Teams</span>
              <Shield className="w-4 h-4 text-saffron" />
            </div>
            <p className="font-display text-3xl font-black text-dark-chocolate tabular-nums">
              {stats.totalTeams}
            </p>
          </div>

          <div className="bg-light-surface-container-low border-2 border-gold-rich/70 rounded-xl p-4 shadow-xs">
            <div className="flex items-center justify-between text-bronze-brown mb-1">
              <span className="font-label text-xs uppercase font-bold">Total Participants</span>
              <Users className="w-4 h-4 text-krishna-blue" />
            </div>
            <p className="font-display text-3xl font-black text-dark-chocolate tabular-nums">
              {stats.totalParticipants}
            </p>
          </div>

          <div className="bg-light-surface-container-low border-2 border-gold-rich/70 rounded-xl p-4 shadow-xs">
            <div className="flex items-center justify-between text-bronze-brown mb-1">
              <span className="font-label text-xs uppercase font-bold">Confirmed Payments</span>
              <CheckCircle2 className="w-4 h-4 text-peacock-green" />
            </div>
            <p className="font-display text-3xl font-black text-dark-chocolate tabular-nums">
              {stats.confirmedPayments}
            </p>
          </div>

          <div className="bg-dark-chocolate text-cream-parchment border-2 border-gold-highlight rounded-xl p-4 shadow-md">
            <div className="flex items-center justify-between text-gold-highlight mb-1">
              <span className="font-label text-xs uppercase font-bold">Total Revenue</span>
              <IndianRupee className="w-4 h-4 text-gold-highlight" />
            </div>
            <p className="font-display text-3xl font-black text-gold-highlight tabular-nums">
              ₹{stats.totalRevenueInr.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        {/* Search & PS Filters */}
        <div className="bg-light-surface-container-low border-2 border-gold-rich/70 rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-bronze-brown absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Team ID, Team Name, College, Leader, Phone, Email or Payment ID..."
              className="w-full pl-9 pr-4 py-2 rounded-lg bg-cream-parchment border border-gold-rich/70 text-sm text-navy-ink focus:outline-none focus:border-saffron"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPsFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors border ${
                psFilter === 'ALL'
                  ? 'bg-dark-chocolate text-gold-highlight border-gold-highlight'
                  : 'bg-cream-parchment text-bronze-brown border-gold-rich/50 hover:bg-light-surface-container'
              }`}
            >
              All ({stats.totalTeams})
            </button>
            {SITE_CONFIG.PROBLEM_STATEMENTS.map((ps) => (
              <button
                key={ps.id}
                type="button"
                onClick={() => setPsFilter(ps.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors border ${
                  psFilter === ps.id
                    ? 'bg-dark-chocolate text-gold-highlight border-gold-highlight'
                    : 'bg-cream-parchment text-bronze-brown border-gold-rich/50 hover:bg-light-surface-container'
                }`}
              >
                {ps.code} ({stats.byPS[ps.code] || 0})
              </button>
            ))}
          </div>
        </div>

        {/* Registrations Table */}
        <div className="bg-light-surface-container-lowest border-2 border-gold-rich rounded-xl overflow-hidden shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-dark-chocolate text-gold-highlight font-label uppercase text-xs tracking-wider border-b-2 border-gold-rich">
                  <th className="py-3 px-4">Team ID</th>
                  <th className="py-3 px-4">Team &amp; College</th>
                  <th className="py-3 px-4">Problem Statement</th>
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4">Leader</th>
                  <th className="py-3 px-4">Razorpay Payment</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold-rich/30">
                {filteredRegistrations.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 px-4 text-center text-navy-ink/70">
                      <Trophy className="w-8 h-8 mx-auto mb-2 text-gold-rich/60" />
                      <p className="font-bold">
                        {mongoConfigured
                          ? 'No matching registrations found yet.'
                          : 'Waiting for MongoDB Atlas URI to display live registrations.'}
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredRegistrations.map((doc) => (
                    <tr
                      key={doc.teamId}
                      className="hover:bg-light-surface-container-low/70 transition-colors"
                    >
                      <td className="py-3 px-4 font-mono font-bold text-dark-chocolate whitespace-nowrap">
                        <div>{doc.teamId}</div>
                        <div className="text-[10px] font-normal text-navy-ink/65">
                          {Number.isNaN(Date.parse(doc.registeredAt))
                            ? doc.registeredAt
                            : new Date(doc.registeredAt).toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                              })}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-dark-chocolate">{doc.teamName}</div>
                        <div className="text-xs text-navy-ink/75">{doc.collegeName}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-block px-2 py-0.5 rounded bg-bronze-brown/15 text-bronze-brown font-bold text-xs">
                          {doc.problemStatementCode}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-bold">{doc.teamSize}</td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-dark-chocolate">{doc.leader.name}</div>
                        <div className="text-xs text-navy-ink/75">
                          {doc.leader.phone} · {doc.leader.email}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="inline-flex items-center gap-1 font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded text-xs">
                          <CheckCircle2 className="w-3 h-3" />₹{doc.amountInr} · {doc.paymentStatus}
                        </div>
                        <div className="text-[11px] font-mono text-navy-ink/70 mt-0.5">
                          {doc.paymentId}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold ${
                            doc.emailSent
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                              : 'bg-amber-50 text-amber-800 border border-amber-300'
                          }`}
                        >
                          <Mail className="w-3 h-3" />
                          {doc.emailSent ? 'Sent' : 'Pending'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedTeamId(doc.teamId)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-dark-chocolate text-gold-highlight text-xs font-bold hover:bg-bronze-brown"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Details</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleLocalHide(doc.teamId)}
                            className="p-1.5 rounded-lg border border-red-300 text-red-700 hover:bg-red-50"
                            title="Hide record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Full Squad & Payment Details Drawer/Modal */}
      {selectedTeam && (
        <div
          className="fixed inset-0 z-50 bg-dark-chocolate/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-cream-parchment border-4 border-gold-rich rounded-2xl max-w-2xl w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto text-navy-ink">
            <button
              type="button"
              onClick={() => setSelectedTeamId(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-bronze-brown flex items-center justify-center text-bronze-brown hover:bg-light-surface-container"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="border-b border-gold-rich/50 pb-3 mb-4 pr-8">
              <span className="font-mono text-xs font-bold text-saffron uppercase">
                {selectedTeam.teamId} · {selectedTeam.problemStatementCode}
              </span>
              <h2 className="font-display text-2xl font-black text-dark-chocolate">
                {selectedTeam.teamName}
              </h2>
              <p className="text-sm text-bronze-brown font-semibold">
                {selectedTeam.collegeName}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-xs sm:text-sm">
              <div className="bg-light-surface-container-lowest border border-gold-rich/60 rounded-xl p-3">
                <span className="font-label text-[11px] uppercase text-bronze-brown font-bold block mb-1">
                  Razorpay Transaction
                </span>
                <p><strong>Status:</strong> {selectedTeam.paymentStatus} ({selectedTeam.paymentMode})</p>
                <p><strong>Amount:</strong> ₹{selectedTeam.amountInr}</p>
                <p className="font-mono text-xs"><strong>Pay ID:</strong> {selectedTeam.paymentId}</p>
                <p className="font-mono text-xs"><strong>Order ID:</strong> {selectedTeam.orderId}</p>
              </div>
              <div className="bg-light-surface-container-lowest border border-gold-rich/60 rounded-xl p-3">
                <span className="font-label text-[11px] uppercase text-bronze-brown font-bold block mb-1">
                  Metadata &amp; SMTP
                </span>
                <p><strong>PS:</strong> {selectedTeam.problemStatementTitle}</p>
                <p><strong>Team Size:</strong> {selectedTeam.teamSize} Members</p>
                <p><strong>SMTP Email:</strong> {selectedTeam.emailStatusMessage}</p>
                <p className="text-xs text-navy-ink/70 mt-1">
                  Registered: {new Date(selectedTeam.registeredAt).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Leader Details */}
            <div className="bg-light-surface-container-lowest border border-gold-rich/70 rounded-xl p-4 mb-4 text-sm">
              <span className="font-label text-xs uppercase text-saffron font-black block mb-1">
                Team Leader
              </span>
              <p className="font-bold text-dark-chocolate">
                {selectedTeam.leader.name} · Roll / Reg. No.: {selectedTeam.leader.rollNo}
              </p>
              <p className="text-xs text-navy-ink">
                Phone: {selectedTeam.leader.phone} · Email: {selectedTeam.leader.email}
              </p>
              <a
                href={selectedTeam.leader.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-krishna-blue hover:underline font-bold mt-1"
              >
                <span>{selectedTeam.leader.github}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Squad Members */}
            <div className="bg-light-surface-container-lowest border border-gold-rich/70 rounded-xl p-4 text-sm">
              <span className="font-label text-xs uppercase text-bronze-brown font-black block mb-2">
                Squad Members ({selectedTeam.members.length})
              </span>
              <div className="divide-y divide-gold-rich/25">
                {selectedTeam.members.map((m, idx) => (
                  <div key={idx} className="py-2 first:pt-0 last:pb-0 flex flex-col gap-0.5 text-xs sm:text-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <div>
                        <strong className="text-dark-chocolate">Member {idx + 2}: {m.name}</strong>{' '}
                        <span className="text-bronze-brown">(Roll / Reg. No.: {m.rollNo})</span>
                      </div>
                      <div className="text-navy-ink/85 text-xs">
                        {m.phone} · {m.email}
                      </div>
                    </div>
                    <div className="text-xs text-navy-ink/75">
                      College: {m.collegeName || selectedTeam.collegeName}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
