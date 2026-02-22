// Google Analytics utilities for tracking user interactions

// Initialize Google Analytics
export const initGA = (measurementId?: string) => {
  const gaId = measurementId || (import.meta as any).env?.VITE_GA_MEASUREMENT_ID;
  
  if (!gaId) {
    console.warn('Google Analytics ID not found');
    return;
  }

  // Load gtag script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  document.head.appendChild(script);

  // Initialize gtag
  window.dataLayer = window.dataLayer || [];
  window.gtag = function() {
    window.dataLayer.push(arguments);
  };

  window.gtag('js', new Date());
  window.gtag('config', gaId);
};

// Track page views
export const trackPageView = (path: string, title?: string) => {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title || document.title,
    });
  }
};

// Track custom events
export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, parameters);
  }
};

// Specific tracking functions for blog interactions
export const trackPostView = (postId: string, postTitle: string) => {
  trackEvent('view_post', {
    content_type: 'blog_post',
    content_id: postId,
    content_title: postTitle,
  });
};

export const trackPostLike = (postId: string) => {
  trackEvent('like_post', {
    content_type: 'blog_post',
    content_id: postId,
  });
};

export const trackPostShare = (postId: string, method: string) => {
  trackEvent('share_post', {
    content_type: 'blog_post',
    content_id: postId,
    method: method,
  });
};

export const trackCourseView = (courseId: string, courseTitle: string) => {
  trackEvent('view_course', {
    content_type: 'course',
    content_id: courseId,
    content_title: courseTitle,
  });
};

export const trackCourseEnrollment = (courseId: string, coursePrice: number) => {
  trackEvent('course_enrollment', {
    content_type: 'course',
    content_id: courseId,
    value: coursePrice,
    currency: 'USD',
  });
};

export const trackFormSubmission = (formType: string) => {
  trackEvent('form_submit', {
    form_type: formType,
  });
};

export const trackSearch = (searchTerm: string, resultsCount: number) => {
  trackEvent('search', {
    search_term: searchTerm,
    results_count: resultsCount,
  });
};

export const trackDownload = (fileName: string, fileType: string) => {
  trackEvent('download', {
    file_name: fileName,
    file_type: fileType,
  });
};

// Track external link clicks
export const trackExternalLink = (url: string, linkText?: string) => {
  trackEvent('click_external_link', {
    link_url: url,
    link_text: linkText,
  });
};

// Track newsletter signup
export const trackNewsletterSignup = () => {
  trackEvent('newsletter_signup', {
    method: 'website_form',
  });
};

// Performance tracking
export const trackPerformance = () => {
  if (typeof window.gtag === 'function') {
    window.addEventListener('load', () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      
      if (navigation) {
        window.gtag('event', 'timing_complete', {
          name: 'page_load_time',
          value: Math.round(navigation.loadEventEnd - navigation.fetchStart),
        });
      }
    });
  }
};

// Declare global gtag types for TypeScript
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}