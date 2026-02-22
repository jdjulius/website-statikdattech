import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Share2, Clock, Calendar } from 'lucide-react';
import type { Post } from '../../types';

interface PostCardProps {
  post: Post;
  showFullContent?: boolean;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    // TODO: Implement like functionality
    console.log('Like post:', post.id);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    // TODO: Implement share functionality
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.origin + `/posts/${post.id}`
      });
    } else {
      // Fallback to copying link
      navigator.clipboard.writeText(window.location.origin + `/posts/${post.id}`);
    }
  };

  return (
    <article className="card card-hover bg-white">
      {/* Post Image */}
      <div className="relative overflow-hidden h-48">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium">
            {post.category}
          </span>
        </div>
      </div>

      {/* Post Content */}
      <div className="p-6">
        {/* Author Info */}
        <div className="flex items-center mb-4">
          <img 
            src={post.author.avatar} 
            alt={post.author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="ml-3">
            <p className="font-medium text-gray-900">{post.author.name}</p>
            <p className="text-sm text-gray-500">{post.author.role}</p>
          </div>
        </div>

        {/* Title */}
        <Link to={`/posts/${post.id}`} className="group">
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
            {post.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="text-gray-600 mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.slice(0, 3).map((tag) => (
            <span 
              key={tag}
              className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
            >
              {tag}
            </span>
          ))}
          {post.tags.length > 3 && (
            <span className="text-gray-400 text-xs">
              +{post.tags.length - 3} más
            </span>
          )}
        </div>

        {/* Meta Information */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(post.publishedAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} min lectura</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-1 transition-colors ${
                post.isLiked 
                  ? 'text-red-500 hover:text-red-600' 
                  : 'text-gray-500 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
              <span className="text-sm">{post.likes}</span>
            </button>

            <Link 
              to={`/posts/${post.id}#comments`}
              className="flex items-center space-x-1 text-gray-500 hover:text-primary-600 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">{post.comments}</span>
            </Link>

            <button
              onClick={handleShare}
              className="flex items-center space-x-1 text-gray-500 hover:text-primary-600 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span className="text-sm">{post.shares}</span>
            </button>
          </div>

          <Link 
            to={`/posts/${post.id}`}
            className="btn btn-outline btn-sm"
          >
            Leer más
          </Link>
        </div>
      </div>
    </article>
  );
};

export default PostCard;