import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import LandingPage from './pages/LandingPage';
import LabSelectionPage from './pages/LabSelectionPage';
import MixingLabPage from './pages/MixingLabPage';
import ChangesLabPage from './pages/ChangesLabPage';
import AcidBaseLabPage from './pages/AcidBaseLabPage';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';
import { FEATURES } from './config/features';

const VALID_PAGES = [
  'landing',
  'lab-selection',
  'changes-lab',
  ...(FEATURES.SHOW_MIXING_LAB ? ['mixing-lab'] : []),
  'acid-base-lab',
  'quiz',
  'result',
];

function getPageFromHash() {
  const raw = window.location.hash.replace('#', '').trim();
  return VALID_PAGES.includes(raw) ? raw : 'landing';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);
  const [resultData, setResultData] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const onHashChange = () => setCurrentPage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? '' : curr));
    }, 2800);
  }, []);

  const navigate = useCallback((page) => {
    const target = VALID_PAGES.includes(page) ? page : 'landing';
    window.location.hash = target;
    setCurrentPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleShowResult = useCallback(
    (payload) => {
      setResultData(payload);
      navigate('result');
    },
    [navigate]
  );

  const renderPage = () => {
    switch (currentPage) {
      case 'lab-selection':
        return <LabSelectionPage onNavigate={navigate} onToast={showToast} />;
      case 'changes-lab':
        return (
          <ChangesLabPage
            onNavigate={navigate}
            onShowResult={handleShowResult}
            onToast={showToast}
          />
        );
      case 'mixing-lab':
        return FEATURES.SHOW_MIXING_LAB ? (
          <MixingLabPage
            onNavigate={navigate}
            onShowResult={handleShowResult}
            onToast={showToast}
          />
        ) : (
          <LabSelectionPage onNavigate={navigate} onToast={showToast} />
        );
      case 'acid-base-lab':
        return (
          <AcidBaseLabPage
            onNavigate={navigate}
            onShowResult={handleShowResult}
            onToast={showToast}
          />
        );
      case 'quiz':
        return (
          <QuizPage
            onNavigate={navigate}
            onShowResult={handleShowResult}
            onToast={showToast}
          />
        );
      case 'result':
        return <ResultPage resultData={resultData} onNavigate={navigate} />;
      case 'landing':
      default:
        return <LandingPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="app-shell">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main className="main-content">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <Toast message={toastMessage} />
    </div>
  );
}
