import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, Heart, MessageCircle, Share2, ArrowLeft, Tag } from 'lucide-react';
import { mockPosts } from '../data/mockData';
import type { Post } from '../types';

const PostDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const foundPost = mockPosts.find(p => p.id === id);
      setPost(foundPost || null);
    }
    setLoading(false);
  }, [id]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando post...</p>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container-custom py-16">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Post no encontrado</h1>
            <p className="text-gray-600 mb-8">El post que buscas no existe o ha sido eliminado.</p>
            <Link to="/posts" className="btn btn-primary">
              Volver a Posts
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back button */}
      <div className="container-custom py-4">
        <Link 
          to="/posts" 
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Posts</span>
        </Link>
      </div>

      <article className="container-custom pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Post Header */}
          <header className="mb-8">
            <div className="bg-white rounded-xl shadow-sm p-8">
              <div className="mb-4">
                <span className="bg-primary-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                  {post.category}
                </span>
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                {post.title}
              </h1>

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                {/* Author Info */}
                <div className="flex items-center space-x-4">
                  <img 
                    src={post.author.avatar} 
                    alt={post.author.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{post.author.name}</p>
                    <p className="text-gray-600">{post.author.role}</p>
                  </div>
                </div>

                {/* Meta Info */}
                <div className="flex items-center space-x-6 text-gray-500">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(post.publishedAt)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime} min lectura</span>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Post Image */}
          <div className="mb-8">
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-96 object-cover rounded-xl shadow-sm"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm p-8">
                {/* Content */}
                <div className="prose prose-lg max-w-none">
                  <p className="text-xl text-gray-700 mb-6 font-medium">
                    {post.excerpt}
                  </p>
                  
                  <div className="text-gray-700 leading-relaxed space-y-4">
                    <p>
                      {post.content}
                    </p>
                    
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                    
                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Conceptos Clave</h2>
                    
                    <p>
                      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                    
                    <ul className="list-disc list-inside space-y-2">
                      <li>Análisis estadístico descriptivo</li>
                      <li>Inferencia estadística</li>
                      <li>Visualización de datos</li>
                      <li>Interpretación de resultados</li>
                    </ul>
                    
                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Conclusión</h2>
                    
                    <p>
                      Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div className="border-t border-gray-200 pt-6 mt-8">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm flex items-center space-x-1"
                      >
                        <Tag className="w-3 h-3" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="border-t border-gray-200 pt-6 mt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                      <button className={`flex items-center space-x-2 transition-colors ${
                        post.isLiked 
                          ? 'text-red-500 hover:text-red-600' 
                          : 'text-gray-500 hover:text-red-500'
                      }`}>
                        <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                        <span>{post.likes}</span>
                      </button>

                      <button className="flex items-center space-x-2 text-gray-500 hover:text-primary-600 transition-colors">
                        <MessageCircle className="w-5 h-5" />
                        <span>{post.comments}</span>
                      </button>

                      <button className="flex items-center space-x-2 text-gray-500 hover:text-primary-600 transition-colors">
                        <Share2 className="w-5 h-5" />
                        <span>Compartir</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Author Card */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Sobre el Autor</h3>
                <div className="flex items-center space-x-3 mb-4">
                  <img 
                    src={post.author.avatar} 
                    alt={post.author.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{post.author.name}</p>
                    <p className="text-gray-600 text-sm">{post.author.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm">
                  Experto en estadística con más de 10 años de experiencia en análisis de datos y machine learning.
                </p>
              </div>

              {/* Related Posts */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Posts Relacionados</h3>
                <div className="space-y-4">
                  {mockPosts.slice(0, 3).filter(p => p.id !== post.id).map((relatedPost) => (
                    <Link 
                      key={relatedPost.id}
                      to={`/posts/${relatedPost.id}`}
                      className="block hover:bg-gray-50 p-2 rounded-lg transition-colors"
                    >
                      <h4 className="font-medium text-gray-900 text-sm line-clamp-2 mb-1">
                        {relatedPost.title}
                      </h4>
                      <p className="text-gray-500 text-xs">
                        {formatDate(relatedPost.publishedAt)}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default PostDetailPage;