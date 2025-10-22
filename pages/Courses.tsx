
import React from 'react';
import { COURSES_DATA } from '../constants';
import CourseCard from '../components/CourseCard';

const Courses: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">Our Courses</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COURSES_DATA.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default Courses;
