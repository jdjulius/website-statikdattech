import type { Post, Course, News, Publication, Tool, Category } from '../types';

export const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Introducción al Análisis Estadístico con R: Guía Completa para Principiantes',
    excerpt: 'Aprende los fundamentos del análisis estadístico usando R desde cero. Incluye ejemplos prácticos y datasets reales.',
    content: 'El análisis estadístico es fundamental en la ciencia de datos...',
    author: {
      name: 'Dr. María González',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      role: 'PhD en Estadística'
    },
    category: 'Tutorial',
    tags: ['R', 'Estadística', 'Principiantes', 'Tutorial'],
    publishedAt: '2024-02-15T10:30:00Z',
    updatedAt: '2024-02-15T10:30:00Z',
    readTime: 12,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
    likes: 245,
    comments: 18,
    shares: 32,
    isLiked: false
  },
  {
    id: '2',
    title: 'Visualización de Datos con Python: Matplotlib vs Seaborn vs Plotly',
    excerpt: 'Comparativa detallada de las principales librerías de visualización en Python con ejemplos prácticos.',
    content: 'La visualización de datos es crucial para comunicar insights...',
    author: {
      name: 'Carlos Rodríguez',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      role: 'Data Scientist Senior'
    },
    category: 'Comparativa',
    tags: ['Python', 'Visualización', 'Matplotlib', 'Seaborn', 'Plotly'],
    publishedAt: '2024-02-14T14:20:00Z',
    updatedAt: '2024-02-14T14:20:00Z',
    readTime: 8,
    image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&h=400&fit=crop',
    likes: 189,
    comments: 24,
    shares: 17,
    isLiked: true
  },
  {
    id: '3',
    title: 'Machine Learning Explicativo: Interpretabilidad de Modelos con SHAP',
    excerpt: 'Descubre cómo hacer tus modelos de ML más interpretables usando SHAP values y otras técnicas.',
    content: 'La interpretabilidad en machine learning es cada vez más importante...',
    author: {
      name: 'Ana Martínez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      role: 'ML Engineer'
    },
    category: 'Machine Learning',
    tags: ['Machine Learning', 'SHAP', 'Interpretabilidad', 'XAI'],
    publishedAt: '2024-02-13T09:15:00Z',
    updatedAt: '2024-02-13T09:15:00Z',
    readTime: 15,
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop',
    likes: 312,
    comments: 41,
    shares: 58,
    isLiked: false
  },
  {
    id: '4',
    title: 'Estadística Bayesiana: Conceptos Fundamentales y Aplicaciones Prácticas',
    excerpt: 'Explora el mundo de la estadística bayesiana con ejemplos reales y implementación en PyMC3.',
    content: 'La estadística bayesiana ofrece un paradigma poderoso...',
    author: {
      name: 'Dr. Luis Hernández',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      role: 'Profesor de Estadística'
    },
    category: 'Teoría',
    tags: ['Estadística Bayesiana', 'PyMC3', 'Probabilidad', 'Inferencia'],
    publishedAt: '2024-02-12T16:45:00Z',
    updatedAt: '2024-02-12T16:45:00Z',
    readTime: 20,
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&h=400&fit=crop',
    likes: 156,
    comments: 12,
    shares: 23,
    isLiked: false
  },
  {
    id: '5',
    title: 'Series Temporales: Predicción con ARIMA y Prophet en Python',
    excerpt: 'Guía completa para el análisis y predicción de series temporales usando modelos ARIMA y Prophet.',
    content: 'Las series temporales son ubicuas en el mundo de los datos...',
    author: {
      name: 'Sofia Chen',
      avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=100&h=100&fit=crop&crop=face',
      role: 'Quantitative Analyst'
    },
    category: 'Análisis Temporal',
    tags: ['Series Temporales', 'ARIMA', 'Prophet', 'Predicción'],
    publishedAt: '2024-02-11T11:30:00Z',
    updatedAt: '2024-02-11T11:30:00Z',
    readTime: 18,
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=400&fit=crop',
    likes: 278,
    comments: 35,
    shares: 44,
    isLiked: true
  }
];

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Estadística Aplicada con R',
    description: 'Curso completo de estadística descriptiva e inferencial usando R Studio. Ideal para investigadores y analistas.',
    instructor: {
      name: 'Dr. María González',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      credentials: 'PhD Estadística, 15 años experiencia'
    },
    level: 'Intermediate',
    duration: '8 semanas',
    lessonsCount: 32,
    price: 299,
    rating: 4.8,
    studentsCount: 1250,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
    tags: ['R', 'Estadística', 'Análisis de Datos'],
    curriculum: [
      { id: '1', title: 'Introducción a R y RStudio', duration: '45min', type: 'video' },
      { id: '2', title: 'Estadística Descriptiva', duration: '60min', type: 'video' },
      { id: '3', title: 'Visualización de Datos', duration: '50min', type: 'video' },
    ],
    isEnrolled: false
  },
  {
    id: '2',
    title: 'Machine Learning con Python',
    description: 'Aprende los algoritmos fundamentales de ML con Python, scikit-learn y pandas.',
    instructor: {
      name: 'Carlos Rodríguez',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      credentials: 'MS Computer Science, Google AI'
    },
    level: 'Advanced',
    duration: '12 semanas',
    lessonsCount: 48,
    price: 399,
    rating: 4.9,
    studentsCount: 2100,
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop',
    tags: ['Python', 'Machine Learning', 'Scikit-learn'],
    curriculum: [
      { id: '1', title: 'Fundamentos de ML', duration: '55min', type: 'video' },
      { id: '2', title: 'Regresión Lineal y Logística', duration: '65min', type: 'video' },
    ],
    isEnrolled: true,
    completionRate: 68
  }
];

export const mockNews: News[] = [
  {
    id: '1',
    title: 'OpenAI anuncia nuevas capacidades de análisis estadístico en ChatGPT',
    summary: 'La nueva versión incluye herramientas avanzadas para análisis estadístico y visualización de datos.',
    content: 'OpenAI ha anunciado importantes mejoras...',
    source: 'TechCrunch',
    publishedAt: '2024-02-15T08:00:00Z',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
    tags: ['OpenAI', 'ChatGPT', 'AI', 'Análisis'],
    readTime: 3
  },
  {
    id: '2',
    title: 'Nuevo estudio revela sesgos en datasets de entrenamiento de IA',
    summary: 'Investigación de Stanford encuentra sesgos sistemáticos que afectan la precisión de modelos predictivos.',
    content: 'Un equipo de investigadores de Stanford...',
    source: 'Nature',
    publishedAt: '2024-02-14T12:30:00Z',
    category: 'Research',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=250&fit=crop',
    tags: ['Sesgo', 'Datasets', 'IA', 'Investigación'],
    readTime: 5
  }
];

export const mockPublications: Publication[] = [
  {
    id: '1',
    title: 'A Comprehensive Review of Statistical Methods in Genomic Data Analysis',
    authors: ['Smith, J.', 'García, M.', 'Johnson, R.'],
    abstract: 'This paper provides a comprehensive review of statistical methods used in genomic data analysis...',
    journal: 'Nature Genetics',
    year: 2024,
    doi: '10.1038/ng.2024.001',
    category: 'Journal',
    keywords: ['Genomics', 'Statistics', 'Bioinformatics', 'GWAS'],
    citationCount: 45,
    downloadCount: 1250
  },
  {
    id: '2',
    title: 'Bayesian Approaches to Time Series Forecasting in Economics',
    authors: ['Chen, L.', 'Rodríguez, C.'],
    abstract: 'We present novel Bayesian methods for economic time series forecasting...',
    conference: 'International Conference on Econometrics',
    year: 2023,
    category: 'Conference',
    keywords: ['Bayesian', 'Time Series', 'Economics', 'Forecasting'],
    citationCount: 23,
    downloadCount: 890
  }
];

export const mockTools: Tool[] = [
  {
    id: '1',
    name: 'R',
    description: 'Lenguaje y entorno de programación para análisis estadístico y gráficos.',
    category: 'Software',
    language: ['R'],
    website: 'https://www.r-project.org/',
    documentation: 'https://www.r-project.org/other-docs.html',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/R_logo.svg/200px-R_logo.svg.png',
    rating: 4.7,
    usersCount: 2000000,
    isOpenSource: true,
    license: 'GPL-2',
    features: ['Análisis estadístico', 'Visualización', 'Machine Learning', 'Paquetes especializados'],
    pros: ['Gran comunidad', 'Extenso ecosistema de paquetes', 'Excelente para estadística'],
    cons: ['Curva de aprendizaje pronunciada', 'Puede ser lento con grandes datasets'],
    alternatives: ['Python', 'SAS', 'SPSS']
  },
  {
    id: '2',
    name: 'Python',
    description: 'Lenguaje de programación versátil con excelentes librerías para ciencia de datos.',
    category: 'Software',
    language: ['Python'],
    website: 'https://www.python.org/',
    documentation: 'https://docs.python.org/',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/200px-Python-logo-notext.svg.png',
    rating: 4.8,
    usersCount: 10000000,
    isOpenSource: true,
    license: 'PSF',
    features: ['Análisis de datos', 'Machine Learning', 'Web scraping', 'Automatización'],
    pros: ['Sintaxis clara', 'Versatilidad', 'Gran ecosistema'],
    cons: ['Puede ser lento para algunas operaciones', 'Gestión de dependencias'],
    alternatives: ['R', 'Julia', 'Scala']
  }
];

export const mockCategories: Category[] = [
  { id: '1', name: 'Tutorial', description: 'Guías paso a paso', slug: 'tutorial', color: 'blue', icon: '📚', postsCount: 25 },
  { id: '2', name: 'Machine Learning', description: 'Algoritmos y modelos ML', slug: 'machine-learning', color: 'indigo', icon: '🤖', postsCount: 18 },
  { id: '3', name: 'Estadística', description: 'Métodos estadísticos', slug: 'estadistica', color: 'slate', icon: '📊', postsCount: 32 },
  { id: '4', name: 'Visualización', description: 'Gráficos y dashboards', slug: 'visualizacion', color: 'blue', icon: '📈', postsCount: 15 },
  { id: '5', name: 'Python', description: 'Programación en Python', slug: 'python', color: 'gray', icon: '🐍', postsCount: 22 },
  { id: '6', name: 'R', description: 'Análisis con R', slug: 'r', color: 'slate', icon: '📊', postsCount: 19 }
];