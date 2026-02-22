import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      // Show tooltip after a delay
      setTimeout(() => setShowTooltip(true), 2000);
    }, 3000); // Show button after 3 seconds

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showTooltip) {
      const timer = setTimeout(() => {
        setShowTooltip(false);
      }, 5000); // Hide tooltip after 5 seconds

      return () => clearTimeout(timer);
    }
  }, [showTooltip]);

  const whatsappNumber = '5215512345678'; // Replace with your actual WhatsApp number
  const defaultMessage = 'Hola! Me interesa saber más sobre sus cursos y servicios de estadística.';

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, '_blank');
  };

  if (!isVisible) return null;

  return (
    <>
      {/* WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleWhatsAppClick}
          className="relative bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-bounce-gentle group"
          aria-label="Contactar por WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
          
          {/* Pulse effect */}
          <div className="absolute inset-0 bg-primary-600 rounded-full animate-ping opacity-20"></div>
          
          {/* Tooltip */}
          {showTooltip && (
            <div className="absolute bottom-full right-0 mb-4 w-64">
              <div className="bg-secondary-800 text-white p-3 rounded-lg shadow-lg relative border border-gray-700">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowTooltip(false);
                  }}
                  className="absolute top-1 right-1 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
                <p className="text-sm pr-4">
                  ¿Tienes alguna pregunta sobre estadística o nuestros cursos? 
                  <span className="block font-medium mt-1">¡Escríbenos por WhatsApp!</span>
                </p>
                {/* Arrow */}
                <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-secondary-800"></div>
              </div>
            </div>
          )}
        </button>
      </div>

      {/* Background overlay when tooltip is shown (mobile) */}
      {showTooltip && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-20 z-40 md:hidden"
          onClick={() => setShowTooltip(false)}
        />
      )}
    </>
  );
};

export default WhatsAppButton;