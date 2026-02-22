// Interfaces principales del blog de estadística

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  readTime: number;
  image: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: {
    name: string;
    avatar: string;
    credentials: string;
  };
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  lessonsCount: number;
  price: number;
  rating: number;
  studentsCount: number;
  image: string;
  tags: string[];
  curriculum: CourseLesson[];
  isEnrolled: boolean;
  completionRate?: number;
}

export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'reading' | 'exercise' | 'quiz';
  isCompleted?: boolean;
}

export interface News {
  id: string;
  title: string;
  summary: string;
  content: string;
  source: string;
  publishedAt: string;
  category: 'Industry' | 'Research' | 'Technology' | 'Events';
  image: string;
  tags: string[];
  readTime: number;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  abstract: string;
  journal?: string;
  conference?: string;
  year: number;
  doi?: string;
  url?: string;
  pdfUrl?: string;
  category: 'Journal' | 'Conference' | 'Preprint' | 'Report';
  keywords: string[];
  citationCount: number;
  downloadCount: number;
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: 'Software' | 'Library' | 'Framework' | 'Platform' | 'Service';
  language: string[];
  website: string;
  documentation: string;
  logo: string;
  rating: number;
  usersCount: number;
  isOpenSource: boolean;
  license?: string;
  features: string[];
  pros: string[];
  cons: string[];
  alternatives: string[];
}

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  interesse: 'general' | 'courses' | 'consulting' | 'collaboration' | 'other';
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'admin' | 'author' | 'subscriber';
  bio?: string;
  expertise: string[];
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    orcid?: string;
  };
  joinedAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: {
    name: string;
    avatar: string;
  };
  content: string;
  publishedAt: string;
  likes: number;
  isLiked: boolean;
  replies?: Comment[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  slug: string;
  color: string;
  icon: string;
  postsCount: number;
}