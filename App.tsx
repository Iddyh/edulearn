
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import News from './pages/News';
import About from './pages/About';
import Chat from './pages/Chat';
import Modal from './components/Modal';
import { Page, ModalType } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [modalOpen, setModalOpen] = useState<ModalType | null>(null);

  const handleNavigation = useCallback((page: Page) => {
    setCurrentPage(page);
  }, []);
  
  const handleLogin = () => {
    setIsLoggedIn(true);
    setModalOpen(null);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };
  
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigation} />;
      case 'courses':
        return <Courses />;
      case 'news':
        return <News />;
      case 'about':
        return <About />;
      case 'chat':
        return <Chat />;
      default:
        return <Home onNavigate={handleNavigation} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header 
        onNavigate={handleNavigation} 
        currentPage={currentPage}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        onSignIn={() => setModalOpen('signIn')}
        onSignUp={() => setModalOpen('signUp')}
      />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderPage()}
      </main>
      <Footer />
      {modalOpen && (
        <Modal 
          type={modalOpen} 
          onClose={() => setModalOpen(null)}
          onSuccess={handleLogin}
        />
      )}
    </div>
  );
};

export default App;
