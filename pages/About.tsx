
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-6">About EduLearn AI</h1>
        <p className="text-lg text-gray-600 mb-6 text-center">
          Our mission is to make quality education accessible to everyone, everywhere, by leveraging the power of technology and artificial intelligence.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 my-10">
          <div className="bg-indigo-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-indigo-800 mb-3">Our Vision</h2>
            <p className="text-gray-700">
              We envision a world where anyone can learn any skill they desire, unconstrained by geography or financial barriers. Our platform is designed to be a lifelong learning companion, adapting to your needs and helping you achieve your personal and professional goals.
            </p>
          </div>
          <div className="bg-teal-50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-teal-800 mb-3">Our Technology</h2>
            <p className="text-gray-700">
              At the heart of EduLearn AI is a commitment to cutting-edge technology. We use state-of-the-art AI, including Google's Gemini models, to create personalized learning paths, provide instant support, and deliver a truly interactive and engaging educational experience.
            </p>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Join Us on Our Journey</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Whether you're a student, a professional looking to upskill, or simply a curious mind, we invite you to explore our platform and discover the future of learning.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
