import type { RegistrationDocument } from '@/lib/mongodb';
import { SITE_CONFIG } from '@/content/site';

export const CONTROL_STORAGE_KEY = 'ckv2_control_overrides_v1';

export interface TeamFrontendOverride {
  teamName?: string;
  problemStatementId?: string;
  problemStatementCode?: string;
  problemStatementTitle?: string;
  registeredAt?: string;
  amountInr?: number;
}

export interface ControlFrontendState {
  overrides: Record<string, TeamFrontendOverride>;
  hiddenTeamIds: string[];
}

export interface ControlFrontendStats {
  totalTeams: number;
  totalParticipants: number;
  confirmedPayments: number;
  totalRevenueInr: number;
  byPS: Record<string, number>;
}

const DEFAULT_STATE: ControlFrontendState = {
  overrides: {},
  hiddenTeamIds: [],
};

export function loadControlState(): ControlFrontendState {
  if (typeof window === 'undefined') {
    return { overrides: {}, hiddenTeamIds: [] };
  }
  try {
    const raw = window.localStorage.getItem(CONTROL_STORAGE_KEY);
    if (!raw) return { overrides: {}, hiddenTeamIds: [] };
    const parsed = JSON.parse(raw) as Partial<ControlFrontendState>;
    const overrides =
      parsed && typeof parsed.overrides === 'object' && parsed.overrides !== null
        ? parsed.overrides
        : {};
    const hiddenTeamIds = Array.isArray(parsed?.hiddenTeamIds)
      ? parsed.hiddenTeamIds.filter((id): id is string => typeof id === 'string')
      : [];
    return { overrides, hiddenTeamIds };
  } catch {
    return { ...DEFAULT_STATE, overrides: {}, hiddenTeamIds: [] };
  }
}

function persistControlState(state: ControlFrontendState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONTROL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted browser modes
  }
}

export function saveTeamOverride(teamId: string, patch: TeamFrontendOverride): ControlFrontendState {
  const current = loadControlState();
  const existing = current.overrides[teamId] ?? {};
  const merged: TeamFrontendOverride = { ...existing, ...patch };

  if (patch.problemStatementId) {
    const matchedPs = SITE_CONFIG.PROBLEM_STATEMENTS.find(
      (ps) => ps.id === patch.problemStatementId,
    );
    if (matchedPs) {
      merged.problemStatementId = matchedPs.id;
      merged.problemStatementCode = matchedPs.code;
      merged.problemStatementTitle = matchedPs.heading;
    }
  }

  const next: ControlFrontendState = {
    ...current,
    overrides: {
      ...current.overrides,
      [teamId]: merged,
    },
  };
  persistControlState(next);
  return next;
}

export function clearTeamOverride(teamId: string): ControlFrontendState {
  const current = loadControlState();
  const nextOverrides = { ...current.overrides };
  delete nextOverrides[teamId];
  const next: ControlFrontendState = {
    overrides: nextOverrides,
    hiddenTeamIds: current.hiddenTeamIds.filter((id) => id !== teamId),
  };
  persistControlState(next);
  return next;
}

export function hideTeamLocally(teamId: string): ControlFrontendState {
  const current = loadControlState();
  const hiddenTeamIds = current.hiddenTeamIds.includes(teamId)
    ? current.hiddenTeamIds
    : [...current.hiddenTeamIds, teamId];
  const next: ControlFrontendState = {
    ...current,
    hiddenTeamIds,
  };
  persistControlState(next);
  return next;
}

export function unhideTeamLocally(teamId: string): ControlFrontendState {
  const current = loadControlState();
  const next: ControlFrontendState = {
    ...current,
    hiddenTeamIds: current.hiddenTeamIds.filter((id) => id !== teamId),
  };
  persistControlState(next);
  return next;
}

export function resetControlState(): ControlFrontendState {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(CONTROL_STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  }
  return { overrides: {}, hiddenTeamIds: [] };
}

export function applyControlOverrides(
  docs: RegistrationDocument[],
  state: ControlFrontendState = loadControlState(),
): RegistrationDocument[] {
  const hiddenSet = new Set(state.hiddenTeamIds);
  const result: RegistrationDocument[] = [];

  for (const doc of docs) {
    if (hiddenSet.has(doc.teamId)) continue;
    const ov = state.overrides[doc.teamId];
    if (!ov) {
      result.push(doc);
      continue;
    }
    result.push({
      ...doc,
      teamName: ov.teamName !== undefined ? ov.teamName : doc.teamName,
      problemStatementId:
        ov.problemStatementId !== undefined ? ov.problemStatementId : doc.problemStatementId,
      problemStatementCode:
        ov.problemStatementCode !== undefined
          ? ov.problemStatementCode
          : doc.problemStatementCode,
      problemStatementTitle:
        ov.problemStatementTitle !== undefined
          ? ov.problemStatementTitle
          : doc.problemStatementTitle,
      registeredAt: ov.registeredAt !== undefined ? ov.registeredAt : doc.registeredAt,
      amountInr:
        ov.amountInr !== undefined && Number.isFinite(ov.amountInr)
          ? ov.amountInr
          : doc.amountInr,
    });
  }

  return result;
}

export function computeFrontendStats(docs: RegistrationDocument[]): ControlFrontendStats {
  const byPS: Record<string, number> = {};
  let totalParticipants = 0;
  let confirmedPayments = 0;
  let totalRevenueInr = 0;

  for (const doc of docs) {
    totalParticipants += Number(doc.teamSize || 0);

    if (doc.paymentStatus === 'CONFIRMED') {
      confirmedPayments += 1;
      totalRevenueInr += Number(doc.amountInr || 0);
    }

    const psCode = doc.problemStatementCode || doc.problemStatementId;
    byPS[psCode] = (byPS[psCode] || 0) + 1;
  }

  return {
    totalTeams: docs.length,
    totalParticipants,
    confirmedPayments,
    totalRevenueInr: Math.round(totalRevenueInr * 100) / 100,
    byPS,
  };
}
