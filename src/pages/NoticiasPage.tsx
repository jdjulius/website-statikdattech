import React, { useState, useEffect } from 'react';
import { Calendar, Clock, ExternalLink, Tag } from 'lucide-react';
import { mockNews } from '../data/mockData';
import type { News } from '../types';

const NoticiasPage: React.FC = () => {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setNews(mockNews);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const categoryColors = {
    'Industry': 'bg-blue-100 text-blue-800',
    'Research': 'bg-primary-100 text-primary-800',
    'Technology': 'bg-secondary-100 text-secondary-800',
    'Events': 'bg-gray-100 text-gray-800'
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando noticias...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-white border-b border-gray-200 py-12">
        <div className="container-custom">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Noticias de Estadística
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Mantente al día con las últimas noticias del mundo de la estadística y ciencia de datos
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {news.map((article) => (
              <article key={article.id} className="card card-hover bg-white">
                <div className="relative overflow-hidden h-48">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[article.category]}`}>
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-primary-600 transition-colors">
                    {article.title}
                  </h2>

                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.summary}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(article.publishedAt)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{article.readTime} min lectura</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <ExternalLink className="w-4 h-4" />
                      <span>{article.source}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {article.tags.map((tag) => (
                      <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs flex items-center space-x-1">
                        <Tag className="w-3 h-3" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  <button className="btn btn-primary w-full">
                    Leer noticia completa
                  </button>
                </div>
              </article>
            ))}
          </div>

          {news.length === 0 && (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No hay noticias disponibles
              </h3>
              <p className="text-gray-500">
                Vuelve pronto para ver las últimas actualizaciones
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default NoticiasPage;