import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PortfolioProvider } from './hooks/usePortfolioContext';
import { MainLayout } from './layouts/MainLayout';
import { AdminPortalPage } from './pages/AdminPortalPage';
import { ContactPage } from './pages/ContactPage';
import { HirePage } from './pages/HirePage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudyPage';

export default function App() {
  return (
    <PortfolioProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projetos/:slug" element={<ProjectCaseStudyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/hire" element={<HirePage />} />
            <Route path="/privacidade" element={<PrivacyPage />} />
            <Route path="/admin" element={<AdminPortalPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </PortfolioProvider>
  );
}
