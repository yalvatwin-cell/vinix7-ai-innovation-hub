import { useCallback, useEffect, useState } from 'react';
import type { ModalContent, PageRoute } from './types';
import { PATH_TO_ROUTE, ROUTE_PATHS } from './data/hubData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DetailModal } from './components/DetailModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { VisionMissionPage } from './pages/VisionMissionPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { AiDevelopmentPage } from './pages/AiDevelopmentPage';
import { MlAnalyticsPage } from './pages/MlAnalyticsPage';
import { AiAutomationPage } from './pages/AiAutomationPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { InsightsPage } from './pages/InsightsPage';
import { ContactPage } from './pages/ContactPage';

function resolveInitialRoute(): PageRoute {
  const hashPath = window.location.hash.replace(/^#/, '');
  if (hashPath && PATH_TO_ROUTE[hashPath]) {
    return PATH_TO_ROUTE[hashPath];
  }
  const pathname = window.location.pathname.replace(/\/$/, '') || '/';
  return PATH_TO_ROUTE[pathname] ?? 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(resolveInitialRoute);
  const [modalContent, setModalContent] = useState<ModalContent | null>(null);

  const handleNavigate = useCallback((nextRoute: PageRoute) => {
    setRoute(nextRoute);
    const nextPath = ROUTE_PATHS[nextRoute];
    try {
      window.history.pushState({ route: nextRoute }, '', nextPath);
    } catch {
      window.location.hash = nextPath;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  const renderPage = () => {
    switch (route) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage />;
      case 'vision-mission':
        return <VisionMissionPage />;
      case 'solutions':
        return <SolutionsPage onNavigate={handleNavigate} />;
      case 'ai-development':
        return <AiDevelopmentPage onNavigate={handleNavigate} />;
      case 'ml-analytics':
        return <MlAnalyticsPage onNavigate={handleNavigate} />;
      case 'ai-automation':
        return <AiAutomationPage onNavigate={handleNavigate} />;
      case 'projects':
        return <ProjectsPage onNavigate={handleNavigate} onOpenModal={setModalContent} />;
      case 'insights':
        return <InsightsPage onOpenModal={setModalContent} />;
      case 'contact':
        return <ContactPage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#041238]">
      <Navbar currentRoute={route} onNavigate={handleNavigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={handleNavigate} onOpenModal={setModalContent} />
      <DetailModal
        content={modalContent}
        onClose={() => setModalContent(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
