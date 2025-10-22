
export type Page = 'home' | 'courses' | 'news' | 'about' | 'chat';

export type ModalType = 'signIn' | 'signUp';

export interface Course {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  instructor: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  date: string;
  snippet: string;
  imageUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
