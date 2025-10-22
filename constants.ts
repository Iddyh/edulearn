
import { Course, NewsArticle } from './types';

export const NAV_LINKS = [
  { id: 'home', title: 'Home' },
  { id: 'courses', title: 'Courses' },
  { id: 'news', title: 'News' },
  { id: 'about', title: 'About Us' },
  { id: 'chat', title: 'AI Chat' },
];

export const COURSES_DATA: Course[] = [
  {
    id: 1,
    title: 'Modern React with TypeScript',
    description: 'Dive deep into React and TypeScript to build scalable web applications.',
    imageUrl: 'https://picsum.photos/seed/react/600/400',
    instructor: 'Jane Doe',
  },
  {
    id: 2,
    title: 'Advanced CSS and Tailwind',
    description: 'Master modern CSS techniques and the Tailwind CSS framework for rapid UI development.',
    imageUrl: 'https://picsum.photos/seed/css/600/400',
    instructor: 'John Smith',
  },
  {
    id: 3,
    title: 'UI/UX Design Fundamentals',
    description: 'Learn the core principles of user interface and user experience design.',
    imageUrl: 'https://picsum.photos/seed/uiux/600/400',
    instructor: 'Alice Johnson',
  },
  {
    id: 4,
    title: 'Introduction to Gemini API',
    description: 'Explore the power of Google\'s Gemini API to build intelligent applications.',
    imageUrl: 'https://picsum.photos/seed/gemini/600/400',
    instructor: 'Bob Williams',
  },
  {
    id: 5,
    title: 'Data Structures & Algorithms',
    description: 'Strengthen your foundational knowledge of computer science with this comprehensive course.',
    imageUrl: 'https://picsum.photos/seed/dsa/600/400',
    instructor: 'Emily Brown',
  },
  {
    id: 6,
    title: 'Full-Stack Web Development',
    description: 'Become a full-stack developer by learning both front-end and back-end technologies.',
    imageUrl: 'https://picsum.photos/seed/fullstack/600/400',
    instructor: 'Michael Clark',
  },
];

export const NEWS_DATA: NewsArticle[] = [
  {
    id: 1,
    title: 'The Future of AI in Education',
    date: 'October 26, 2023',
    snippet: 'Artificial intelligence is poised to revolutionize the way we learn, from personalized tutoring to automated grading.',
    imageUrl: 'https://picsum.photos/seed/news1/600/400',
  },
  {
    id: 2,
    title: 'Why Lifelong Learning is Key to Career Success',
    date: 'October 24, 2023',
    snippet: 'In a rapidly changing world, continuous learning is no longer an option but a necessity for professional growth.',
    imageUrl: 'https://picsum.photos/seed/news2/600/400',
  },
  {
    id: 3,
    title: 'EduLearn AI Platform Launches New AI Chat Feature',
    date: 'October 22, 2023',
    snippet: 'Our new AI-powered chat assistant is here to help you with your learning journey, 24/7.',
    imageUrl: 'https://picsum.photos/seed/news3/600/400',
  },
];
