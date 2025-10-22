
import React from 'react';
import { NewsArticle } from '../types';

interface NewsArticleProps {
  article: NewsArticle;
}

const NewsArticleCard: React.FC<NewsArticleProps> = ({ article }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row transform hover:shadow-2xl transition-shadow duration-300">
      <img className="h-64 w-full md:w-1/3 object-cover" src={article.imageUrl} alt={article.title} />
      <div className="p-6 flex flex-col justify-between">
        <div>
            <p className="text-sm text-indigo-600 font-semibold">{article.date}</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-3">{article.title}</h3>
            <p className="text-gray-700">{article.snippet}</p>
        </div>
        <button className="mt-4 text-indigo-600 font-semibold hover:text-indigo-800 self-start">
            Read More &rarr;
        </button>
      </div>
    </div>
  );
};

export default NewsArticleCard;
