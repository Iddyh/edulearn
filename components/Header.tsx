
import React from 'react';
import { NAV_LINKS } from '../constants';
import { Page } from '../types';

interface HeaderProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
  isLoggedIn: boolean;
  onLogout: () => void;
  onSignIn: () => void;
  onSignUp: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage, isLoggedIn, onLogout, onSignIn, onSignUp }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <button onClick={() => onNavigate('home')} className="flex items-center space-x-2">
              <svg className="h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
              <span className="text-2xl font-bold text-gray-900">EduLearn AI</span>
            </button>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id as Page)}
                className={`text-lg font-medium transition-colors duration-200 ${
                  currentPage === link.id
                    ? 'text-indigo-600'
                    : 'text-gray-500 hover:text-indigo-600'
                }`}
              >
                {link.title}
              </button>
            ))}
          </nav>
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <span className="text-gray-600 font-medium hidden sm:block">Welcome!</span>
                <button
                  onClick={onLogout}
                  className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onSignIn}
                  className="px-4 py-2 text-sm font-semibold text-indigo-600 bg-white border border-indigo-200 rounded-md hover:bg-indigo-50"
                >
                  Sign In
                </button>
                <button
                  onClick={onSignUp}
                  className="hidden sm:inline-block px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
