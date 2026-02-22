import React, { useState, useEffect } from 'react';
import { ExternalLink, Star, Users, Code, Award, Heart, X } from 'lucide-react';
import { mockTools } from '../data/mockData';
import type { Tool } from '../types';

const HerramientasPage: React.FC = () => {
  const [tools, setTools] = useState<Tool[]>([]);
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTools(mockTools);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const categoryColors = {
    'Software': 'bg-blue-100 text-blue-800',
    'Library': 'bg-green-100 text-green-800',
    'Framework': 'bg-purple-100 text-purple-800',
    'Platform': 'bg-orange-100 text-orange-800',
    'Service': 'bg-red-100 text-red-800'
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando herramientas...</p>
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
              Herramientas de Estadística
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Descubre las mejores herramientas y software para análisis estadístico y ciencia de datos
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {tools.map((tool) => (
              <div key={tool.id} className="card card-hover bg-white cursor-pointer" onClick={() => setSelectedTool(tool)}>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={tool.logo} 
                        alt={tool.name}
                        className="w-12 h-12 object-contain"
                      />
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{tool.name}</h3>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[tool.category]}`}>
                            {tool.category}
                          </span>
                          {tool.isOpenSource && (
                            <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                              <Heart className="w-3 h-3" />
                              <span>Open Source</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-3">{tool.description}</p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${
                              i < Math.floor(tool.rating) 
                                ? 'text-yellow-400 fill-current' 
                                : 'text-gray-300'
                            }`} 
                          />
                        ))}
                      </div>
                      <span className="text-sm font-medium">{tool.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-500">
                      <Users className="w-4 h-4" />
                      <span>{tool.usersCount.toLocaleString()} usuarios</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {tool.language.slice(0, 3).map((lang) => (
                      <span key={lang} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs flex items-center space-x-1">
                        <Code className="w-3 h-3" />
                        <span>{lang}</span>
                      </span>
                    ))}
                    {tool.language.length > 3 && (
                      <span className="text-gray-400 text-xs px-2 py-1">
                        +{tool.language.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <a
                      href={tool.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm flex-1 flex items-center justify-center space-x-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Sitio Web</span>
                    </a>
                    <a
                      href={tool.documentation}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm flex items-center space-x-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Code className="w-4 h-4" />
                      <span>Docs</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {tools.length === 0 && (
            <div className="text-center py-16">
              <Code className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No hay herramientas disponibles
              </h3>
              <p className="text-gray-500">
                Las herramientas se actualizarán pronto
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Tool Detail Modal */}
      {selectedTool && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-4xl max-h-[90vh] overflow-y-auto w-full">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img 
                  src={selectedTool.logo} 
                  alt={selectedTool.name}
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedTool.name}</h2>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[selectedTool.category]}`}>
                    {selectedTool.category}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedTool(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Descripción</h3>
                <p className="text-gray-700">{selectedTool.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Características</h3>
                  <ul className="space-y-1">
                    {selectedTool.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <Award className="w-4 h-4 text-primary-500" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Ventajas</h3>
                  <ul className="space-y-1">
                    {selectedTool.pros.map((pro, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                        <span className="text-sm text-gray-700">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Desventajas</h3>
                  <ul className="space-y-1">
                    {selectedTool.cons.map((con, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-sm text-gray-700">{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Alternativas</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedTool.alternatives.map((alt, index) => (
                      <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm">
                        {alt}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 pt-4 border-t border-gray-200">
                <a
                  href={selectedTool.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary flex items-center space-x-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Visitar Sitio Web</span>
                </a>
                <a
                  href={selectedTool.documentation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline flex items-center space-x-2"
                >
                  <Code className="w-4 h-4" />
                  <span>Ver Documentación</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HerramientasPage;