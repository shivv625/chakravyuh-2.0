'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  EyeOff,
  Lock,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
} from 'lucide-react';
import { SITE_CONFIG } from '@/content/site';
import type { RegistrationDocument } from '@/lib/mongodb';
import {
  applyControlOverrides,
  clearTeamOverride,
  loadControlState,
  resetControlState,
  saveTeamOverride,
  unhideTeamLocally,
  type ControlFrontendState,
} from '@/lib/controlOverrides';

function toDatetimeLocalValue(isoString: string): string {
  const timestamp = Date.parse(isoString);
  if (Number.isNaN(timestamp)) {
    return '';
  }
  const date = new Date(timestamp);
  const pad = (n: number) => String(n).padStart(2, '0');
  const yyyy = date.getFullYear();
  const mm = pad(date.getMonth() + 1);
  const dd = pad(date.getDate());
  const hh = pad(date.getHours());
  const min = pad(date.getMinutes());
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

function fromDatetimeLocalValue(localValue: string, fallbackIso: string): string {
  if (!localValue) return fallbackIso;
  const parsed = new Date(localValue);
  if (Number.isNaN(parsed.getTime())) return fallbackIso;
  return parsed.toISOString();
}

export default function ControlEditPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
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
  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);

  // Strictly the 4 editable frontend-only fields
  const [teamNameInput, setTeamNameInput] = useState('');
  const [psIdInput, setPsIdInput] = useState(
    SITE_CONFIG.PROBLEM_STATEMENTS[0]?.id || 'ps-01'
  );
  const [registeredAtInput, setRegisteredAtInput] = useState('');
  const [amountInrInput, setAmountInrInput] = useState('');
  const [saveNotice, setSaveNotice] = useState('');
  const loadedTeamIdRef = useRef<string | null>(null);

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
  }, [syncControlState]);

  useEffect(() => {
    fetch('/api/admin/login')
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        if (d.authenticated) {
          fetchRegistrations();
        }
      })
      .catch(() => {})
      .finally(() => setAuthChecked(true));
  }, [fetchRegistrations]);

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
        setPassword('');
        fetchRegistrations();
      }
    } catch {
      setLoginError('Network error logging in.');
    } finally {
      setLoggingIn(false);
    }
  };

  // All teams with local overrides applied (including showing hidden flag)
  const displayTeams = useMemo(() => {
    const visibleMap = new Map(
      applyControlOverrides(rawRegistrations, {
        overrides: controlState.overrides,
        hiddenTeamIds: [],
      }).map((doc) => [doc.teamId, doc])
    );
    const hiddenSet = new Set(controlState.hiddenTeamIds);
    return rawRegistrations.map((raw) => ({
      raw,
      effective: visibleMap.get(raw.teamId) ?? raw,
      hasOverride: Boolean(controlState.overrides[raw.teamId]),
      isHidden: hiddenSet.has(raw.teamId),
    }));
  }, [rawRegistrations, controlState]);

  const filteredTeams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return displayTeams;
    return displayTeams.filter(({ effective }) => {
      return (
        effective.teamId.toLowerCase().includes(q) ||
        effective.teamName.toLowerCase().includes(q) ||
        effective.problemStatementCode.toLowerCase().includes(q) ||
        effective.leader.name.toLowerCase().includes(q)
      );
    });
  }, [displayTeams, searchQuery]);

  // Select first available team if none selected
  useEffect(() => {
    if (!selectedTeamId && rawRegistrations.length > 0) {
      setSelectedTeamId(rawRegistrations[0].teamId);
    }
  }, [rawRegistrations, selectedTeamId]);

  const activeEntry = useMemo(
    () => displayTeams.find((t) => t.raw.teamId === selectedTeamId) ?? null,
    [displayTeams, selectedTeamId]
  );

  const populateFormFromDoc = useCallback((doc: RegistrationDocument) => {
    setTeamNameInput(doc.teamName);
    setPsIdInput(doc.problemStatementId || SITE_CONFIG.PROBLEM_STATEMENTS[0]?.id || 'ps-01');
    setRegisteredAtInput(toDatetimeLocalValue(doc.registeredAt));
    setAmountInrInput(String(doc.amountInr ?? ''));
  }, []);

  // Populate editor inputs only when switching teams
  useEffect(() => {
    if (!activeEntry) return;
    if (loadedTeamIdRef.current === activeEntry.raw.teamId) return;
    loadedTeamIdRef.current = activeEntry.raw.teamId;
    populateFormFromDoc(activeEntry.effective);
    setSaveNotice('');
  }, [activeEntry, populateFormFromDoc]);

  const handleSaveTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeEntry) return;

    const parsedAmount = Number(amountInrInput);
    if (!Number.isFinite(parsedAmount) || parsedAmount < 0) {
      setSaveNotice('Enter a valid non-negative payment amount.');
      return;
    }

    const trimmedName = teamNameInput.trim();
    if (!trimmedName) {
      setSaveNotice('Team name cannot be empty.');
      return;
    }

    const nextIsoDate = fromDatetimeLocalValue(
      registeredAtInput,
      activeEntry.effective.registeredAt
    );

    const nextState = saveTeamOverride(activeEntry.raw.teamId, {
      teamName: trimmedName,
      problemStatementId: psIdInput,
      registeredAt: nextIsoDate,
      amountInr: parsedAmount,
    });
    setControlState(nextState);
    setSaveNotice(
      `Saved frontend-only changes for ${activeEntry.raw.teamId}. Database untouched.`
    );
  };

  const handleRevertTeam = () => {
    if (!activeEntry) return;
    const nextState = clearTeamOverride(activeEntry.raw.teamId);
    setControlState(nextState);
    populateFormFromDoc(activeEntry.raw);
    setSaveNotice(`Reverted ${activeEntry.raw.teamId} back to fetched view.`);
  };

  const handleRestoreHidden = (teamId: string) => {
    const nextState = unhideTeamLocally(teamId);
    setControlState(nextState);
    setSaveNotice(`Restored ${teamId} to frontend console view.`);
  };

  const handleResetAll = () => {
    if (!confirm('Reset all local frontend changes in this browser?')) return;
    const nextState = resetControlState();
    setControlState(nextState);
    if (activeEntry) {
      populateFormFromDoc(activeEntry.raw);
    }
    setSaveNotice('All local frontend changes cleared.');
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#1A0B04] flex items-center justify-center text-gold-highlight font-headline">
        Loading Assistant Console...
      </div>
    );
  }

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
                War Room Access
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
              {loggingIn ? 'Verifying...' : 'Unlock'}
            </button>
          </form>

          <Link
            href="/control"
            className="text-center text-xs text-bronze-brown hover:underline font-bold"
          >
            ← Back to Console
          </Link>
        </div>
      </div>
    );
  }

  const overrideCount = Object.keys(controlState.overrides).length;
  const hiddenCount = controlState.hiddenTeamIds.length;

  return (
    <div className="min-h-screen bg-cream-parchment text-navy-ink flex flex-col">
      {/* Header */}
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
              <h1 className="font-display text-base sm:text-lg text-gold-highlight font-black leading-none flex items-center gap-2">
                <Bot className="w-4 h-4" />
                <span>CHAKRAVYUH 2.0 · FRONTEND CONTROLS</span>
              </h1>
              <span className="text-[11px] text-cream-parchment/75 font-mono">
                Browser-only view adjustments (Zero database writes)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={fetchRegistrations}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bronze-brown/70 hover:bg-bronze-brown text-gold-highlight text-xs font-bold border border-gold-rich/50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh List</span>
            </button>

            <button
              type="button"
              onClick={handleResetAll}
              disabled={overrideCount === 0 && hiddenCount === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gold-rich/50 hover:bg-bronze-brown/70 text-cream-parchment text-xs font-bold disabled:opacity-40"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All ({overrideCount + hiddenCount})</span>
            </button>

            <Link
              href="/control"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-rich hover:bg-gold-highlight text-dark-chocolate text-xs font-black uppercase"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Console</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6 flex-1">
        {dataError && (
          <div className="bg-red-50 border-2 border-red-400 text-red-800 rounded-xl p-4 text-sm font-bold">
            {dataError}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Searchable Team List */}
          <div className="lg:col-span-5 bg-light-surface-container-lowest border-2 border-gold-rich rounded-xl overflow-hidden shadow-md">
            <div className="p-3 border-b border-gold-rich/40 bg-light-surface-container-low">
              <div className="relative">
                <Search className="w-4 h-4 text-bronze-brown absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter teams by ID, name, PS or leader..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-cream-parchment border border-gold-rich/70 text-xs sm:text-sm text-navy-ink focus:outline-none focus:border-saffron"
                />
              </div>
            </div>

            <div className="max-h-[540px] overflow-y-auto divide-y divide-gold-rich/25">
              {filteredTeams.length === 0 ? (
                <div className="p-8 text-center text-xs text-navy-ink/70">
                  No teams loaded yet.
                </div>
              ) : (
                filteredTeams.map(({ raw, effective, hasOverride, isHidden }) => {
                  const isSelected = selectedTeamId === raw.teamId;
                  return (
                    <button
                      key={raw.teamId}
                      type="button"
                      onClick={() => setSelectedTeamId(raw.teamId)}
                      className={`w-full text-left px-4 py-3 transition-colors flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-dark-chocolate text-cream-parchment'
                          : 'hover:bg-light-surface-container-low text-navy-ink'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-mono text-xs font-bold ${
                              isSelected ? 'text-gold-highlight' : 'text-saffron'
                            }`}
                          >
                            {effective.teamId}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                              isSelected
                                ? 'bg-bronze-brown text-gold-highlight'
                                : 'bg-bronze-brown/15 text-bronze-brown'
                            }`}
                          >
                            {effective.problemStatementCode}
                          </span>
                          {hasOverride && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-600 border border-emerald-500/40">
                              Modified
                            </span>
                          )}
                          {isHidden && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-500/20 text-red-600 border border-red-500/40">
                              Hidden
                            </span>
                          )}
                        </div>
                        <p className="font-bold text-sm truncate mt-0.5">
                          {effective.teamName}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <div
                          className={`text-xs font-bold ${
                            isSelected ? 'text-gold-highlight' : 'text-emerald-700'
                          }`}
                        >
                          ₹{effective.amountInr}
                        </div>
                        <div
                          className={`text-[10px] ${
                            isSelected ? 'text-cream-parchment/70' : 'text-navy-ink/60'
                          }`}
                        >
                          {Number.isNaN(Date.parse(effective.registeredAt))
                            ? effective.registeredAt
                            : new Date(effective.registeredAt).toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'short',
                              })}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Column: Scoped 4-Field Frontend Editor */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest border-2 border-gold-rich rounded-xl p-5 sm:p-6 shadow-md">
            {!activeEntry ? (
              <div className="py-16 text-center text-sm text-navy-ink/70">
                Select a team from the list to adjust its local frontend display fields.
              </div>
            ) : (
              <form onSubmit={handleSaveTeam} className="flex flex-col gap-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gold-rich/40 pb-4">
                  <div>
                    <span className="font-mono text-xs font-bold text-saffron uppercase">
                      {activeEntry.raw.teamId} · {activeEntry.raw.collegeName}
                    </span>
                    <h2 className="font-display text-xl font-black text-dark-chocolate mt-0.5">
                      {activeEntry.effective.teamName}
                    </h2>
                    <p className="text-xs text-navy-ink/70 mt-0.5">
                      Leader: {activeEntry.raw.leader.name} ({activeEntry.raw.leader.phone})
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {activeEntry.isHidden && (
                      <button
                        type="button"
                        onClick={() => handleRestoreHidden(activeEntry.raw.teamId)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 border border-amber-400 text-amber-900 text-xs font-bold"
                      >
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Restore to Console</span>
                      </button>
                    )}
                    {activeEntry.hasOverride && (
                      <button
                        type="button"
                        onClick={handleRevertTeam}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-bronze-brown/60 text-bronze-brown hover:bg-light-surface-container text-xs font-bold"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Revert Team</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* 1. Team Name */}
                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="font-label text-xs uppercase text-bronze-brown font-bold">
                      Team Name
                    </span>
                    <input
                      type="text"
                      required
                      value={teamNameInput}
                      onChange={(e) => setTeamNameInput(e.target.value)}
                      className="w-full rounded-lg bg-cream-parchment border-2 border-gold-rich/60 px-3 py-2.5 text-sm font-semibold text-dark-chocolate focus:outline-none focus:border-saffron"
                    />
                  </label>

                  {/* 2. PS Number */}
                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="font-label text-xs uppercase text-bronze-brown font-bold">
                      Problem Statement (PS Number)
                    </span>
                    <select
                      value={psIdInput}
                      onChange={(e) => setPsIdInput(e.target.value)}
                      className="w-full rounded-lg bg-cream-parchment border-2 border-gold-rich/60 px-3 py-2.5 text-sm font-semibold text-dark-chocolate focus:outline-none focus:border-saffron"
                    >
                      {SITE_CONFIG.PROBLEM_STATEMENTS.map((ps) => (
                        <option key={ps.id} value={ps.id}>
                          {ps.code} — {ps.heading}
                        </option>
                      ))}
                    </select>
                  </label>

                  {/* 3. Registration Date / Day */}
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs uppercase text-bronze-brown font-bold">
                      Registration Date &amp; Time
                    </span>
                    <input
                      type="datetime-local"
                      required
                      value={registeredAtInput}
                      onChange={(e) => setRegisteredAtInput(e.target.value)}
                      className="w-full rounded-lg bg-cream-parchment border-2 border-gold-rich/60 px-3 py-2.5 text-sm font-semibold text-dark-chocolate focus:outline-none focus:border-saffron"
                    />
                  </label>

                  {/* 4. Payment Amount Paid */}
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-xs uppercase text-bronze-brown font-bold">
                      Payment Amount Paid (₹)
                    </span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      required
                      value={amountInrInput}
                      onChange={(e) => setAmountInrInput(e.target.value)}
                      className="w-full rounded-lg bg-cream-parchment border-2 border-gold-rich/60 px-3 py-2.5 text-sm font-semibold text-dark-chocolate focus:outline-none focus:border-saffron"
                    />
                  </label>
                </div>

                {saveNotice && (
                  <div className="bg-emerald-50 border border-emerald-400 text-emerald-900 rounded-lg px-3 py-2.5 text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />
                    <span>{saveNotice}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gold-rich/30">
                  <span className="text-[11px] text-navy-ink/70 font-medium">
                    Applies only inside your browser&apos;s local view of /control.
                  </span>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-dark-chocolate hover:bg-bronze-brown text-gold-highlight font-headline text-xs sm:text-sm uppercase font-black tracking-wider border-2 border-gold-rich transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    <span>Apply Changes</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
