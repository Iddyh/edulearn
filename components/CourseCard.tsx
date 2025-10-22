
import React from 'react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out flex flex-col">
      <img className="h-56 w-full object-cover" src={course.imageUrl} alt={course.title} />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
        <p className="text-gray-600 text-base flex-grow">{course.description}</p>
        <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-500">Instructor: <span className="font-semibold text-indigo-600">{course.instructor}</span></p>
        </div>
        <button className="mt-6 w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 transition duration-300">
            Start Learning
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
