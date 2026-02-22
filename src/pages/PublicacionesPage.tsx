import React, { useState, useEffect } from 'react';
import { BookOpen, Download, ExternalLink, Quote } from 'lucide-react';
import { mockPublications } from '../data/mockData';
import type { Publication } from '../types';

const PublicacionesPage: React.FC = () => {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPublications(mockPublications);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const categoryColors = {
    'Journal': 'bg-blue-100 text-blue-800',
    'Conference': 'bg-primary-100 text-primary-800',
    'Preprint': 'bg-secondary-100 text-secondary-800',
    'Report': 'bg-gray-100 text-gray-800'
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando publicaciones...</p>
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
              Publicaciones Académicas
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explora investigaciones y publicaciones académicas en estadística y análisis de datos
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-8">
            {publications.map((publication) => (
              <article key={publication.id} className="card bg-white p-8">
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[publication.category]}`}>
                        {publication.category}
                      </span>
                      <span className="text-sm text-gray-500">{publication.year}</span>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-primary-600 transition-colors">
                      {publication.title}
                    </h2>

                    <div className="text-gray-700 mb-3">
                      <strong>Autores:</strong> {publication.authors.join(', ')}
                    </div>

                    {publication.journal && (
                      <div className="text-gray-700 mb-3">
                        <strong>Revista:</strong> {publication.journal}
                      </div>
                    )}

                    {publication.conference && (
                      <div className="text-gray-700 mb-3">
                        <strong>Conferencia:</strong> {publication.conference}
                      </div>
                    )}

                    <div className="bg-gray-50 p-4 rounded-lg mb-4">
                      <h3 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Quote className="w-4 h-4 mr-2" />
                        Abstract
                      </h3>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {publication.abstract}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {publication.keywords.map((keyword) => (
                        <span key={keyword} className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-xs">
                          {keyword}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center space-x-6 text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <Quote className="w-4 h-4" />
                        <span>{publication.citationCount} citaciones</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Download className="w-4 h-4" />
                        <span>{publication.downloadCount} descargas</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-3 lg:w-48">
                    {publication.doi && (
                      <a
                        href={`https://doi.org/${publication.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm flex items-center space-x-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Ver DOI</span>
                      </a>
                    )}
                    
                    {publication.url && (
                      <a
                        href={publication.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-sm flex items-center space-x-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Ver Online</span>
                      </a>
                    )}
                    
                    {publication.pdfUrl && (
                      <a
                        href={publication.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm flex items-center space-x-2"
                      >
                        <Download className="w-4 h-4" />
                        <span>Descargar PDF</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {publications.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No hay publicaciones disponibles
              </h3>
              <p className="text-gray-500">
                Las publicaciones se actualizarán pronto
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default PublicacionesPage;