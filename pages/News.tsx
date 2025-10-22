
import React from 'react';
import { NEWS_DATA } from '../constants';
import NewsArticleCard from '../components/NewsArticle';

const News: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">Latest News</h1>
      <div className="space-y-12">
        {NEWS_DATA.map(article => (
          <NewsArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
};

export default News;
