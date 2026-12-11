import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { PWAProvider } from './context/PWAContext';
import { BibleProvider } from './context/BibleContext';
import { SongProvider } from './context/SongContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AudioBar } from './components/layout/AudioBar';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { PWABanners } from './components/pwa/PWABanners';

// Pages
import { Home } from './pages/Home';
import { BibleReader } from './pages/BibleReader';
import { BibleSearch } from './pages/BibleSearch';
import { DailyVerse } from './pages/DailyVerse';
import { BibleStudy } from './pages/BibleStudy';
import { BibleStudyDetail } from './pages/BibleStudyDetail';
import { ReadingPlans } from './pages/ReadingPlans';
import { ReadingPlanDetail } from './pages/ReadingPlanDetail';
import { TopicDetail } from './pages/TopicDetail';
import { Prayer } from './pages/Prayer';
import { Community } from './pages/Community';
import { SongSangrah } from './pages/SongSangrah';
import { SongDetail } from './pages/SongDetail';
import { SongAdmin } from './pages/SongAdmin';
import { Dashboard } from './pages/Dashboard';
import { About } from './pages/About';
import { NotFound } from './pages/NotFound';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <ToastProvider>
          <PWAProvider>
            <BibleProvider>
              <SongProvider>
                <div className="flex flex-col min-h-screen bg-ivory dark:bg-darkBg text-vachanText-main dark:text-gray-100 transition-colors pb-16 lg:pb-0">
                  <ScrollToTop />
                  <PWABanners />
                  <Navbar />
                <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/read" element={<BibleReader />} />
                  <Route path="/read/:bookId" element={<BibleReader />} />
                  <Route path="/read/:bookId/:chapter" element={<BibleReader />} />
                  <Route path="/search" element={<BibleSearch />} />
                  <Route path="/daily-verse" element={<DailyVerse />} />
                  <Route path="/study" element={<BibleStudy />} />
                  <Route path="/study/:slug" element={<StudyOrTopicRouter />} />
                  <Route path="/plans" element={<ReadingPlans />} />
                  <Route path="/plans/:planId" element={<ReadingPlanDetail />} />
                  <Route path="/prayer" element={<Prayer />} />
                  <Route path="/community" element={<Community />} />
                  <Route path="/songs" element={<SongSangrah />} />
                  <Route path="/songs/admin" element={<SongAdmin />} />
                  <Route path="/songs/:songId" element={<SongDetail />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/about" element={<About />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <AudioBar />
              <Footer />
              <MobileBottomNav />
            </div>
            </SongProvider>
          </BibleProvider>
          </PWAProvider>
        </ToastProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}

// Helper to determine if /study/:slug is a Topic or Bible Study module
import { BIBLE_TOPICS } from './data/topicsData';

function StudyOrTopicRouter() {
  const { pathname } = useLocation();
  const slug = pathname.replace('/study/', '');
  const isTopic = BIBLE_TOPICS.some((t) => t.slug === slug);

  if (isTopic) {
    return <TopicDetail />;
  }
  return <BibleStudyDetail />;
}

export default App;
