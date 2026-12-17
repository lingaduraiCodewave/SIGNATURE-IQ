import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  Contribution,
  JourneyStageStatus,
  Opportunity,
  Project,
  WorkspaceState,
} from '../types/signature';
import { INITIAL_WORKSPACE_STATE } from '../data/mockWorkspace';

const STORAGE_KEY = 'signature_iq_workspace_v1';

interface WorkspaceContextValue {
  state: WorkspaceState;
  getProjectById: (id: string) => Project | undefined;
  getProjectProgress: (project: Project) => number;
  acceptOpportunity: (id: string) => void;
  rejectOpportunity: (id: string) => void;
  proposeOpportunity: (id: string) => void;
  addOpportunity: (opp: Omit<Opportunity, 'id' | 'createdAt'>) => void;
  togglePerspectiveValuable: (oppId: string, perspectiveId: string) => void;
  addPerspectiveComment: (oppId: string, perspectiveId: string, comment: string) => void;
  saveCombinedRecommendation: (oppId: string, recommendation: string) => void;
  updateJourneyStageStatus: (projectId: string, stageNumber: string, status: JourneyStageStatus) => void;
  addJourneyStageNote: (projectId: string, stageNumber: string, note: string) => void;
  markSignatureMomentDelivered: (projectId: string, stageNumber: string) => void;
  addContribution: (contrib: Omit<Contribution, 'id' | 'createdAt'>) => void;
  toggleContributionRecognized: (id: string) => void;
  recordAIActivity: (record: Omit<import('../types/ai').AIActivityRecord, 'id' | 'createdAt'>) => void;
  resetDemoData: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<WorkspaceState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as WorkspaceState;
      }
    } catch {
      // Fallback to initial state if localStorage is unavailable
    }
    return INITIAL_WORKSPACE_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const getProjectById = (id: string) => state.projects.find((p) => p.id === id);

  const getProjectProgress = (project: Project) => {
    if (!project.journey.length) return 0;
    const delivered = project.journey.filter((s) => s.status === 'Delivered').length;
    const inProgress = project.journey.filter((s) => s.status === 'In progress').length;
    return Math.round(((delivered + inProgress * 0.4) / project.journey.length) * 100);
  };

  const acceptOpportunity = (id: string) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === id ? { ...o, status: 'Accepted' } : o
      ),
    }));
  };

  const rejectOpportunity = (id: string) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === id ? { ...o, status: 'Rejected' } : o
      ),
    }));
  };

  const proposeOpportunity = (id: string) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === id ? { ...o, status: 'Proposed to customer' } : o
      ),
    }));
  };

  const addOpportunity = (opp: Omit<Opportunity, 'id' | 'createdAt'>) => {
    const newOpp: Opportunity = {
      ...opp,
      id: `opp-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      opportunities: [newOpp, ...prev.opportunities],
    }));
  };

  const togglePerspectiveValuable = (oppId: string, perspectiveId: string) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === oppId
          ? {
              ...o,
              perspectives: o.perspectives.map((p) =>
                p.id === perspectiveId ? { ...p, valuable: !p.valuable } : p
              ),
            }
          : o
      ),
    }));
  };

  const addPerspectiveComment = (oppId: string, perspectiveId: string, comment: string) => {
    if (!comment.trim()) return;
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === oppId
          ? {
              ...o,
              perspectives: o.perspectives.map((p) =>
                p.id === perspectiveId ? { ...p, comments: [...p.comments, comment.trim()] } : p
              ),
            }
          : o
      ),
    }));
  };

  const saveCombinedRecommendation = (oppId: string, recommendation: string) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === oppId ? { ...o, combinedRecommendation: recommendation } : o
      ),
    }));
  };

  const updateJourneyStageStatus = (
    projectId: string,
    stageNumber: string,
    status: JourneyStageStatus
  ) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              journey: p.journey.map((s) =>
                s.number === stageNumber
                  ? {
                      ...s,
                      status,
                      signatureDelivered: status === 'Delivered' ? true : s.signatureDelivered,
                    }
                  : s
              ),
            }
          : p
      ),
    }));
  };

  const addJourneyStageNote = (projectId: string, stageNumber: string, note: string) => {
    if (!note.trim()) return;
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              journey: p.journey.map((s) =>
                s.number === stageNumber ? { ...s, notes: [...s.notes, note.trim()] } : s
              ),
            }
          : p
      ),
    }));
  };

  const markSignatureMomentDelivered = (projectId: string, stageNumber: string) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              journey: p.journey.map((s) =>
                s.number === stageNumber
                  ? { ...s, status: 'Delivered', signatureDelivered: true }
                  : s
              ),
            }
          : p
      ),
    }));
  };

  const addContribution = (contrib: Omit<Contribution, 'id' | 'createdAt'>) => {
    const newContrib: Contribution = {
      ...contrib,
      id: `contrib-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      contributions: [newContrib, ...prev.contributions],
    }));
  };

  const toggleContributionRecognized = (id: string) => {
    setState((prev) => ({
      ...prev,
      contributions: prev.contributions.map((c) =>
        c.id === id ? { ...c, recognized: !c.recognized } : c
      ),
    }));
  };

  const recordAIActivity = (
    record: Omit<import('../types/ai').AIActivityRecord, 'id' | 'createdAt'>
  ) => {
    const entry: import('../types/ai').AIActivityRecord = {
      ...record,
      id: `ai-${Date.now()}`,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setState((prev) => ({
      ...prev,
      aiHistory: [entry, ...(prev.aiHistory ?? [])].slice(0, 20),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_WORKSPACE_STATE);
  };

  return (
    <WorkspaceContext.Provider
      value={{
        state,
        getProjectById,
        getProjectProgress,
        acceptOpportunity,
        rejectOpportunity,
        proposeOpportunity,
        addOpportunity,
        togglePerspectiveValuable,
        addPerspectiveComment,
        saveCombinedRecommendation,
        updateJourneyStageStatus,
        addJourneyStageNote,
        markSignatureMomentDelivered,
        addContribution,
        toggleContributionRecognized,
        recordAIActivity,
        resetDemoData,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used within WorkspaceProvider');
  }
  return ctx;
}
