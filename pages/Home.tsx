
import React from 'react';
import { Page } from '../types';
import CourseCard from '../components/CourseCard';
import { COURSES_DATA } from '../constants';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const featuredCourses = COURSES_DATA.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <div className="text-center bg-gray-100 rounded-lg p-12 md:p-20 mb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-4 leading-tight">
          Unlock Your Potential.
          <br />
          <span className="text-indigo-600">Learn Anything.</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Explore a universe of knowledge with our expert-led courses, stay updated with the latest news, and get instant help from our AI learning assistant.
        </p>
        <button 
          onClick={() => onNavigate('courses')} 
          className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-indigo-700 transition duration-300 transform hover:scale-105"
        >
          Explore Courses
        </button>
      </div>

      {/* Featured Courses Section */}
      <div className="py-12">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Featured Courses</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
