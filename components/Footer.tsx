
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <p>&copy; {new Date().getFullYear()} EduLearn AI Platform. All rights reserved.</p>
          <p className="text-sm text-gray-400 mt-2">Empowering Minds Through Technology</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
