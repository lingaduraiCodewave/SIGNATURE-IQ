import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { WorkspaceProvider } from './context/WorkspaceContext';
import { AppShell } from './components/layout/AppShell';
import { OverviewPage } from './pages/OverviewPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { OpportunityEnginePage } from './pages/OpportunityEnginePage';
import { CustomerJourneyPage } from './pages/CustomerJourneyPage';
import { ContributionsPage } from './pages/ContributionsPage';
import { PassportPage } from './pages/PassportPage';
import { BusinessImpactPage } from './pages/BusinessImpactPage';
import { SignatureExperiencePage } from './pages/SignatureExperiencePage';
import { HumanVsAIPage } from './pages/HumanVsAIPage';
import { UnaskedQuestionsPage } from './pages/UnaskedQuestionsPage';
import { RevealStudioPage } from './pages/RevealStudioPage';
import { SignatureGraphPage } from './pages/SignatureGraphPage';
import { WowTimelinePage } from './pages/WowTimelinePage';
import { PrioritizationMatrixPage } from './pages/PrioritizationMatrixPage';

export function App() {
  return (
    <WorkspaceProvider>
      <BrowserRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
            <Route path="/opportunity-engine" element={<OpportunityEnginePage />} />
            <Route path="/customer-journey" element={<CustomerJourneyPage />} />
            <Route path="/contributions" element={<ContributionsPage />} />
            <Route path="/passport" element={<PassportPage />} />
            <Route path="/business-impact" element={<BusinessImpactPage />} />
            <Route path="/signature-experience" element={<SignatureExperiencePage />} />
            <Route path="/human-vs-ai" element={<HumanVsAIPage />} />
            <Route path="/unasked-questions" element={<UnaskedQuestionsPage />} />
            <Route path="/reveal-studio" element={<RevealStudioPage />} />
            <Route path="/signature-graph" element={<SignatureGraphPage />} />
            <Route path="/wow-timeline" element={<WowTimelinePage />} />
            <Route path="/prioritization-matrix" element={<PrioritizationMatrixPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </WorkspaceProvider>
  );
}

export default App;
